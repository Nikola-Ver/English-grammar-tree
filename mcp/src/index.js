/**
 * English Grammar Tree — local coaching connector (MCP server over stdio).
 *
 * Runs on the learner's computer, keeps a copy of their progress in a local file and syncs
 * from the app on first use each day. Manual entries stay queued. In opt-in example mode,
 * log_corrections publishes only the new illustrative review.
 *
 * Bundled with the app's own practice code (scripts/build-mcp.mjs), so rule ids, exercises,
 * mastery and the "shaky" logic are exactly the app's.
 */
import { createHash } from 'node:crypto';
import readline from 'node:readline';
import enGrammar from '../../app/i18n/rules/en/grammar.json';
import {
  applyClaudeMistakes,
  cleanText,
  isMistake,
  isShaky,
  meetsShakyThreshold,
  parseClaudeDoc,
  ruleEvidence,
} from '../../app/practice/claude.ts';
import { getPracticeIndex } from '../../app/practice/items.ts';
import { dayNumber, inMistakeDeck, ruleMastery } from '../../app/practice/srs.ts';
import { emptyState, levelFromXp, normalizeState, streakView } from '../../app/practice/store.ts';
import { correctionGroups, parseQuestion } from '../../app/practice/corrections.ts';
import { topTraps } from '../../app/practice/trapStats.ts';
import { trapForRule } from '../../app/practice/traps.ts';
import { createCloud } from './cloud.js';
import { clearLocal, HOME, loadAuth, loadData, saveAuth, saveData } from './local.js';
import { startLogin } from './login.js';

const VERSION = '0.4.0';
const AUTO_EXAMPLES = process.env.EGT_AUTO_CORRECTIONS === 'examples';
const LANG = process.env.EGT_LANG === 'ru' ? 'ru' : 'en';
/** EGT_NO_TEXT=1: upload only which rule was broken, never what was written. */
const NO_TEXT = !!process.env.EGT_NO_TEXT;
const MAX_LOG = 400;
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const TOPIC_TITLES = {
  w_false_friends: 'False friends (words that look like Russian ones)',
  w_collocations: 'Word partners (collocations: make/do, take a photo)',
  w_phrasal: 'Phrasal verbs',
  w_verb_prep: 'Verbs with prepositions (depend on, wait for)',
  w_polite: 'Sounding polite (too-direct requests)',
};

const INSTRUCTIONS = AUTO_EXAMPLES
  ? `English Grammar Tree is the learner’s connected app. During normal coaching, automatically call log_corrections once for up to four clear new corrections to the learner’s own English. Respect pauses. Only send newly invented, non-sensitive illustrations of the observed patterns, each with example=true, a short explanation and a fresh quiz. Never quote, paraphrase or store chat content, personal details, other people's drafts or code. Use list_rules to find suitable rule IDs. Distinguish optional style from mistakes. The tool publishes this review immediately. Never call sync for this, as it would send unrelated pending work. Report failures. Keep the learner's preferred feedback UI and local english_coach tracking. Use other tools only on request.`
  : `English Grammar Tree is the user's English-learning app (grammar rules A1–C2, spaced repetition). The user connected it so that you act as their English coach in the background of every conversation, while still doing whatever they actually asked.

How to work:
1. In a conversation where the user writes in English, call get_progress once near the start (it is fast and local). Call list_rules once when you first need rule ids.
2. Always answer the user's real request first. Then, if their own message contained genuine English mistakes (grammar, word choice, collocations, articles, prepositions, tense — not typos, casual lowercase or missing full stops), add a short "English note": the corrected version and a one-line reason. At most 3 corrections per message; prefer rules marked shaky or weak.
3. Use log_corrections only for material the learner wants saved. Respect any preference against storing chat text. To practise a pattern without quoting the learner, write a fresh illustration and set example=true. Only use the learner's exact wording with permission. Group related edits in reading order with short explanations and fresh exercises. Optional quiz.passage supports listening and implied meaning. Use kind "style" for optional improvements. Never log the same edit twice. Use get_corrections to revisit earlier work.
4. When log_mistakes or get_progress reports a rule as SHAKY (the user keeps breaking it in real writing even if the app shows it as done), say so plainly and offer a two-minute drill. Also remind them the app will make them retrain it.
5. Practice in chat is real practice. Whenever the user wants to train (or accepts a drill), call get_drills, ask the exercises one at a time without showing the answer, judge each reply, and report every result with log_drill_result including its item_id. Correct answers raise the rule in the app (leaves grow on their tree), wrong ones send the exercise back for review, and a finished round counts as a training session towards their daily goal and streak. Never report an answer the user did not give.
6. If you can see that the user does not really command a rule, even one the app shows as mastered (for example they get it right only by copying, avoid it, or explain it wrongly), mark it with flag_shaky and tell them why. Use it sparingly: for a single slip use log_mistakes instead.
7. get_progress with refresh=true downloads current data without publishing pending entries. Only call sync when the learner wants to upload. Use mark_known only when the learner explicitly asks and you can explain the evidence.
8. If the tools say the account is not connected, tell the user and offer to run connect.
Never lecture; keep notes brief, and stop correcting if the user asks you to.`;

// ---------------------------------------------------------------------------
// Catalogue (built from the app's own content)
// ---------------------------------------------------------------------------

const index = getPracticeIndex(LANG, { grammar: enGrammar, murphy: {} });

function strip(html) {
  return String(html ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const RULES = [...index.grammarOrder, ...index.wordsOrder].map((id) => {
  const meta = index.rules.get(id);
  const g = enGrammar[id];
  const title = TOPIC_TITLES[id] ?? strip(g?.text) ?? id;
  return {
    id,
    level: meta.track === 'words' ? 'words' : meta.levelId,
    title,
    example: strip(g?.note),
    trap: trapForRule(id, title) ?? null,
  };
});
const RULE = new Map(RULES.map((r) => [r.id, r]));

// ---------------------------------------------------------------------------
// Local state + sync
// ---------------------------------------------------------------------------

let auth = loadAuth();
let data = loadData(auth?.uid ?? null);
let pendingLogin = null;

function allMistakes() {
  const all = [...data.log, ...data.pending];
  return NO_TEXT ? all.map(withoutText) : all;
}

// Also protect a queue created before the connector switched to rule-only mode.
function withoutText({ w, c, n, label, quiz, ...entry }) {
  return { ...entry, w: '', c: '' };
}

/**
 * The downloaded progress with everything logged here already applied, exactly as the app will
 * apply it at the next sync, so Claude sees the result of a drill straight away.
 */
function viewState() {
  if (!data.state && !data.log.length && !data.pending.length) return null;
  const state = data.state ?? emptyState();
  const now = Math.max(Date.now(), state.claudeAt + 1);
  const waiting = data.pending.map((m) => ({ ...m, at: now }));
  const next = applyClaudeMistakes(
    state,
    [...data.log, ...waiting],
    (r) => index.byRule.get(r),
    now,
  );
  return next ? { ...state, items: next.items, shaky: next.shaky } : state;
}

/** Exercises handed out by get_drills in this session: item id → { rule, round }. */
const issued = new Map();
let rounds = 0;
const roundStats = new Map();

/** New automatic reviews bypass the manual queue entirely. Retry conflicting writers
 * against the latest snapshot so two Codex chats cannot share a high-water mark. */
async function sync(upload = false, batch = null, retries = 2) {
  if (!auth) throw new Error('Not connected. Run the connect tool first.');
  const cloud = createCloud(auth, saveAuth);
  const [stateDoc, snapshot] = await Promise.all([cloud.getDoc('state'), cloud.snapshot('claude')]);
  const claudeDoc = snapshot.data;
  const remote = parseClaudeDoc(claudeDoc);
  const now = Math.max(Date.now(), (stateDoc?.claudeAt ?? 0) + 1, (claudeDoc?.updatedAt ?? 0) + 1);
  // A previous write may have succeeded before its response reached this process.
  const present = new Set(remote.map((m) => m.id));
  const pending = data.pending.filter((m) => !present.has(m.id));
  const toSend = batch ? batch.filter((m) => !present.has(m.id)) : upload ? pending : [];
  const uploading = toSend.map((m) => ({ ...(NO_TEXT ? withoutText(m) : m), at: now }));
  const dropped = [];
  if (uploading.length) {
    // Leave room under Firestore's 1 MiB document limit for field names and metadata.
    const bytes = (m) => Buffer.byteLength(JSON.stringify(m)) + 96;
    let size = [...remote, ...uploading].reduce((n, m) => n + bytes(m), 0);
    if (uploading.length > MAX_LOG || uploading.reduce((n, m) => n + bytes(m), 0) > 900000)
      throw new Error('Pending reviews exceed the log limit. No entries were uploaded.');
    while (remote.length + uploading.length > MAX_LOG || size > 900000) {
      const old = remote.shift();
      dropped.push(old);
      size -= bytes(old);
    }
  }
  if (uploading.length || dropped.length) {
    const m = {};
    for (const { id, r, ...rest } of uploading) {
      m[id] = rest.k === 'style' || rest.k === 'known' ? { rule: r, ...rest } : { r, ...rest };
    }
    const paths = [...dropped, ...uploading].map((x) => `m.${x.id}`);
    // One update, so the app never sees a partial batch with the same upload timestamp.
    try {
      await cloud.patchDoc(
        'claude',
        { v: 1, updatedAt: now, m },
        ['v', 'updatedAt', ...paths],
        snapshot.precondition,
      );
    } catch (error) {
      if (retries > 0 && (error.status === 409 || error.reason === 'FAILED_PRECONDITION'))
        return sync(upload, batch, retries - 1);
      throw error;
    }
  }
  data = {
    ...data,
    uid: auth.uid,
    state: stateDoc ? normalizeState(stateDoc) : null,
    log: [...remote, ...uploading],
    pending: upload ? [] : pending,
    syncedAt: now,
    syncDay: dayNumber(now),
  };
  // A second client could be working on its queue. Leave the local file untouched
  // when sending a single review and never read old entries back into the response.
  if (!batch) saveData(data);
  return { uploaded: uploading.length };
}

/** Once a day, on first use. Never throws: the connector keeps working from the local copy. */
async function dailySync(refresh = false) {
  if (!auth || (!refresh && data.syncDay === dayNumber())) return null;
  try {
    await sync();
    return null;
  } catch (e) {
    return `Sync failed (${e.message}); using the local copy.`;
  }
}

// ---------------------------------------------------------------------------
// Views
// ---------------------------------------------------------------------------

function ruleView(id, state, all, now) {
  const items = state?.items ?? {};
  const m = ruleMastery(index.byRule.get(id), items, dayNumber(now));
  const entry = state?.shaky?.[id];
  const ev = ruleEvidence(all, id, entry?.t ?? 0, now);
  const shaky = isShaky(entry, items) || meetsShakyThreshold(ev);
  const mine = all.filter((x) => x.r === id && isMistake(x));
  const since30 = now - 30 * 86_400_000;
  return {
    id,
    level: RULE.get(id)?.level,
    title: RULE.get(id)?.title ?? id,
    stage: ['not started', 'started', 'learning', 'mastered', 'long-term'][m.stage],
    accuracy_in_app: m.accuracy === null ? null : Math.round(m.accuracy * 100),
    shaky,
    real_mistakes_30d: mine.filter((x) => x.t >= since30).length,
    recent_examples: mine
      .slice(-2)
      .filter((x) => x.w)
      .map((x) => `${x.example ? 'Illustration: ' : ''}${x.w} → ${x.c}`),
    in_claude_drills: data.drills[id] ?? null,
    _score:
      (shaky ? 100 : 0) +
      mine.filter((x) => x.t >= since30).length * 5 +
      (m.wilting ? 3 : 0) +
      (m.accuracy !== null && m.seen >= 3 ? (1 - m.accuracy) * 10 : 0),
  };
}

function progress() {
  const now = Date.now();
  const state = viewState();
  const all = allMistakes();
  const views = RULES.map((r) => ruleView(r.id, state, all, now));
  const weak = views
    .filter((v) => v._score > 1)
    .sort((a, b) => b._score - a._score)
    .slice(0, 12)
    .map(({ _score, ...v }) => v);
  const levels = {};
  for (const lvl of LEVELS) {
    const ids = index.grammarOrder.filter((id) => index.rules.get(id).levelId === lvl);
    const mastered = views.filter(
      (v) => v.level === lvl && (v.stage === 'mastered' || v.stage === 'long-term') && !v.shaky,
    ).length;
    levels[lvl] = `${mastered}/${ids.length} rules mastered`;
  }
  const out = {
    connected: !!auth,
    last_sync: data.syncedAt ? new Date(data.syncedAt).toISOString() : 'never',
    entries_waiting_for_sync: data.pending.length,
    levels,
    shaky_rules: views.filter((v) => v.shaky).map((v) => `${v.id} — ${v.title}`),
    weakest_rules: weak,
  };
  if (state) {
    const s = streakView(state, dayNumber(now));
    out.placement_level = state.settings.placement ?? 'not taken';
    out.xp = state.xp;
    out.app_level = levelFromXp(state.xp).level;
    out.streak_days = s.current;
    out.practised_in_app_today = s.doneToday;
    out.items_in_mistake_deck = Object.values(state.items).filter(inMistakeDeck).length;
    out.top_traps = topTraps(index, state.items, 3).map((t) => ({
      trap: t.trap,
      accuracy: Math.round((t.correct / t.answers) * 100),
    }));
  } else {
    out.note = auth
      ? 'No practice data in the app yet.'
      : 'Not connected: progress is unknown. Offer to run connect.';
  }
  return out;
}

function shuffle(a) {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const TILE_TASKS = {
  question: 'Turn it into a question',
  negative: 'Make it negative',
  passive: 'Rewrite it in the passive',
  reported: 'Report what was said',
  wish: 'Express it with "I wish" / "If only"',
  inversion: 'Rewrite using inversion, starting with',
  cleft: 'Add emphasis with a cleft sentence',
  relative: 'Join the sentences with a relative clause',
  adjOrder: 'Put the adjectives in the right order',
  conditional: 'Rewrite as a conditional',
  tense: 'Rewrite it in',
  formal: 'Rewrite it in a formal register',
};

/** One exercise in a form Claude can ask in chat, or null when the item has none. */
function drillFrom(item, ruleId) {
  const base = { item_id: item.id, rule_id: ruleId };
  const picks = shuffle(item.variants);
  for (const v of picks) {
    const why = strip(v.why) || undefined;
    if (v.kind === 'choice' && !v.display && v.instr !== 'whichTense')
      return {
        ...base,
        task: 'Choose the right option',
        prompt: [v.context, v.prompt].filter(Boolean).join(' — '),
        options: shuffle(v.options),
        answer: v.options[0],
        why,
      };
    if (v.kind === 'quick')
      return {
        ...base,
        task: 'Choose the right option',
        prompt: v.prompt,
        options: v.options.map((o) => (o === '—' ? '(no article)' : o)),
        answer: v.options[v.answer] === '—' ? '(no article)' : v.options[v.answer],
        why,
      };
    if (v.kind === 'translate')
      return { ...base, task: 'Translate into English', prompt: v.source, answer: v.answer, why };
    if (v.kind === 'type' && !v.say && v.prompt)
      return { ...base, task: 'Type the answer', prompt: v.prompt, answer: v.answer, why };
    if (v.kind === 'tiles' && TILE_TASKS[v.task] && v.source)
      return {
        ...base,
        task: `${TILE_TASKS[v.task]}${v.param ? ` ${v.param}` : ''}`,
        prompt: v.source,
        answer: v.answer,
        why,
      };
    if (v.kind === 'truefalse' && !v.correct && v.fix)
      return {
        ...base,
        task: 'Find and fix the mistake',
        prompt: v.sentence,
        answer: v.fix,
        why,
      };
  }
  return null;
}

function drills(ruleId, count) {
  const items = viewState()?.items ?? {};
  let ruleIds;
  if (ruleId) ruleIds = [ruleId];
  else {
    const p = progress();
    ruleIds = [
      ...new Set([
        ...p.shaky_rules.map((s) => s.split(' — ')[0]),
        ...p.weakest_rules.map((r) => r.id),
      ]),
    ].slice(0, 3);
  }
  const out = [];
  const per = Math.max(1, Math.ceil(count / Math.max(1, ruleIds.length)));
  for (const r of ruleIds) {
    const ids = shuffle(index.byRule.get(r) ?? []).sort(
      (a, b) => Number(inMistakeDeck(items[b])) - Number(inMistakeDeck(items[a])),
    );
    let n = 0;
    for (const id of ids) {
      if (n >= per || out.length >= count) break;
      const d = drillFrom(index.items.get(id), r);
      if (d) {
        out.push(d);
        n++;
      }
    }
  }
  return out;
}

function newId() {
  return `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

function addMistake(ruleId, wrong, correct, note, src, itemId) {
  data.pending.push({
    id: newId(),
    r: ruleId,
    w: NO_TEXT ? '' : cleanText(wrong),
    c: NO_TEXT ? '' : cleanText(correct),
    ...(note && !NO_TEXT ? { n: cleanText(note) } : {}),
    t: Date.now(),
    at: 0,
    ...(src === 'drill' ? { src: 'drill' } : {}),
    ...(itemId ? { i: itemId } : {}),
  });
}

/** A non-mistake entry: a correct drill answer, a shaky flag or a finished round. */
function addEvent(event) {
  data.pending.push({ id: newId(), r: '', w: '', c: '', t: Date.now(), at: 0, ...event });
}

function ruleStatus(ruleId) {
  const { _score, ...v } = ruleView(ruleId, viewState(), allMistakes(), Date.now());
  return v;
}

// ---------------------------------------------------------------------------
// Tools
// ---------------------------------------------------------------------------

const passage = { type: 'string', minLength: 1, maxLength: 300 };
const ruleId = { type: 'string', description: 'Use an exact id from list_rules.' };
const reviewSchema = {
  type: 'object',
  required: ['edits'],
  properties: {
    edits: {
      type: 'array',
      minItems: 1,
      maxItems: 10,
      items: {
        type: 'object',
        required: ['rule_id', 'wrong', 'correct', 'note', ...(AUTO_EXAMPLES ? ['example'] : [])],
        properties: {
          rule_id: ruleId,
          wrong: passage,
          correct: passage,
          note: passage,
          example: {
            type: 'boolean',
            ...(AUTO_EXAMPLES ? { const: true } : {}),
            description:
              'True for a new illustration of an observed error instead of the learner’s own words.',
          },
          label: { type: 'string', maxLength: 80 },
          kind: { type: 'string', enum: ['mistake', 'style'] },
          quiz: {
            type: 'object',
            required: ['prompt', 'options', 'answer'],
            properties: {
              prompt: passage,
              passage: {
                type: 'string',
                minLength: 1,
                maxLength: 500,
                description: 'Optional listening or reading passage.',
              },
              options: {
                type: 'array',
                minItems: 2,
                maxItems: 5,
                items: { type: 'string', maxLength: 180 },
              },
              answer: {
                type: 'integer',
                minimum: 0,
                description: 'Zero-based index of the correct option.',
              },
              hint: { type: 'string', maxLength: 200 },
              explanation: passage,
            },
          },
        },
      },
    },
  },
};

function prepareReview(edits) {
  if (!Array.isArray(edits) || edits.length < 1 || edits.length > 10)
    throw new Error('Provide 1 to 10 edits from a single message.');
  const t = Date.now();
  // Stable per account/day for a retried request or a lost Firestore reply.
  const group = AUTO_EXAMPLES
    ? 'a' +
      createHash('sha256')
        .update(
          JSON.stringify([
            auth?.uid,
            dayNumber(t),
            edits.map((e) => [e?.rule_id, e?.kind ?? 'mistake', e?.wrong, e?.correct]),
          ]),
        )
        .digest('hex')
        .slice(0, 24)
    : newId();
  return edits.map((e, order) => {
    const invalid = (reason) => {
      throw new Error(`Edit ${order + 1}: ${reason}`);
    };
    if (!RULE.has(e?.rule_id)) invalid('Unknown rule. Use list_rules.');
    if (AUTO_EXAMPLES && e.example !== true)
      invalid(
        'Automatic reviews require example=true and new, invented sentences. Never send chat text.',
      );
    if (!['mistake', 'style', undefined].includes(e.kind)) invalid('Unknown kind.');
    if (e.example !== undefined && typeof e.example !== 'boolean')
      invalid('Expected a boolean example flag.');
    if (e.label !== undefined && (typeof e.label !== 'string' || e.label.length > 80))
      invalid('Use a label up to 80 characters.');
    if (
      [e.wrong, e.correct, e.note].some(
        (s) => typeof s !== 'string' || !s.trim() || s.length > 300,
      ) ||
      e.wrong === e.correct
    )
      invalid('Use distinct passages and a note, each 1–300 characters.');
    const quiz = parseQuestion(e.quiz);
    if (e.quiz !== undefined && !quiz)
      invalid('Invalid quiz. Check the options and zero-based answer.');
    return {
      id: AUTO_EXAMPLES ? group + 'e' + order : newId(),
      r: e.rule_id,
      t,
      at: 0,
      group,
      order,
      w: NO_TEXT ? '' : e.wrong,
      c: NO_TEXT ? '' : e.correct,
      ...(e.example ? { example: true } : {}),
      ...(e.kind === 'style' ? { k: 'style' } : {}),
      ...(!NO_TEXT ? { n: cleanText(e.note) } : {}),
      ...(!NO_TEXT && e.label ? { label: cleanText(e.label).slice(0, 80) } : {}),
      ...(!NO_TEXT && quiz ? { quiz } : {}),
    };
  });
}

const TOOLS = [
  {
    name: 'get_progress',
    description:
      "The user's English Grammar Tree progress, level, streak, mastery, shaky and weak rules, recent examples and traps. Refreshes on the first call each day without uploading pending entries.",
    inputSchema: {
      type: 'object',
      properties: {
        refresh: {
          type: 'boolean',
          description: 'Download fresh progress without uploading anything.',
        },
      },
    },
    run: async ({ refresh }) => {
      const warn = await dailySync(refresh);
      return { ...(warn ? { warning: warn } : {}), ...progress() };
    },
  },
  {
    name: 'list_rules',
    description:
      'The rule catalogue (id, level, title, example, trap) used to attribute mistakes. Optional filters: level (A1…C2 or "words") and a text query.',
    inputSchema: {
      type: 'object',
      properties: {
        level: { type: 'string', enum: [...LEVELS, 'words'] },
        query: { type: 'string', description: 'words to look for in the title or example' },
      },
    },
    run: async ({ level, query }) => {
      const words = String(query ?? '')
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
      return RULES.filter(
        (r) =>
          (!level || r.level === level) &&
          words.every((w) => `${r.title} ${r.example} ${r.trap ?? ''}`.toLowerCase().includes(w)),
      ).map((r) => `${r.id} | ${r.level} | ${r.title}${r.example ? ` — ${r.example}` : ''}`);
    },
  },
  {
    name: 'log_corrections',
    description: AUTO_EXAMPLES
      ? 'Automatically publish this new illustrative review to the learner’s own app. Require example=true. Only use fresh, unrelated example sentences for observed English patterns. Never send chat wording or sensitive data. Use kind=style for optional improvements. No separate sync.'
      : 'Stage one personal review locally. Supply complete non-overlapping passages in reading order, each with a revision, explanation and preferably a new multiple-choice exercise. Optional style suggestions do not penalise mastery. Use sync to publish.',
    inputSchema: reviewSchema,
    run: async ({ edits }) => {
      const entries = prepareReview(edits);
      if (AUTO_EXAMPLES) {
        const { uploaded } = await sync(false, entries);
        return {
          review_id: entries[0].group,
          uploaded_entries: uploaded,
          duplicate: !uploaded,
          text_saved: !NO_TEXT,
          waiting_for_sync: data.pending.length,
        };
      }
      const warning = await dailySync();
      data.pending.push(...entries);
      saveData(data);
      return {
        ...(warning ? { warning } : {}),
        review_id: entries[0].group,
        saved: entries.length,
        text_saved: !NO_TEXT,
        waiting_for_sync: data.pending.length,
        rules: [...new Set(entries.filter(isMistake).map((m) => m.r))].map(ruleStatus),
      };
    },
  },
  {
    name: 'get_corrections',
    description:
      'Read the latest personal reviews, practice results and recurring mistakes. No uploads.',
    inputSchema: {
      type: 'object',
      properties: {
        rule_id: ruleId,
        limit: { type: 'integer', minimum: 1, maximum: 30 },
        refresh: { type: 'boolean' },
      },
    },
    run: async ({ rule_id, limit, refresh }) => {
      const warning = await dailySync(refresh);
      const all = allMistakes().filter((m) => !rule_id || m.r === rule_id);
      const reviews = correctionGroups(all).slice(
        0,
        Math.min(30, Math.max(1, Number(limit) || 10)),
      );
      const recent = all.filter((m) => isMistake(m) && m.t >= Date.now() - 30 * 86400000);
      const counts = new Map();
      for (const m of recent) counts.set(m.r, (counts.get(m.r) || 0) + 1);
      return {
        ...(warning ? { warning } : {}),
        connected: !!auth,
        waiting_for_sync: data.pending.length,
        recurring_30d: [...counts]
          .filter(([, n]) => n >= 2)
          .sort((a, b) => b[1] - a[1])
          .map(([id, count]) => ({ rule_id: id, title: RULE.get(id)?.title, count })),
        reviews: reviews.map(({ id, t, entries }) => ({
          id,
          date: new Date(t).toISOString(),
          edits: entries.map((m) => ({
            rule_id: m.r,
            kind: m.k || 'mistake',
            label: m.label,
            example: !!m.example,
            wrong: m.w,
            correct: m.c,
            note: m.n,
            quiz: m.quiz,
            pending: !m.at,
            practice: data.state?.corrections?.[m.id] ?? null,
          })),
        })),
      };
    },
  },
  {
    name: 'mark_known',
    description:
      'Only on explicit request with evidence. Seed one demonstrated rule for a seven-day review without awarding XP or clearing existing mistakes. Publish with sync.',
    inputSchema: {
      type: 'object',
      properties: { rule_id: ruleId, reason: passage },
      required: ['rule_id', 'reason'],
    },
    run: async ({ rule_id, reason }) => {
      if (
        !RULE.has(rule_id) ||
        !index.byRule.get(rule_id)?.length ||
        typeof reason !== 'string' ||
        !reason.trim()
      )
        throw new Error('A practice rule and evidence are required.');
      const warning = await dailySync();
      if (ruleStatus(rule_id).shaky)
        throw new Error('This rule still needs review. Complete its practice first.');
      addEvent({ k: 'known', r: rule_id, ...(NO_TEXT ? {} : { n: cleanText(reason) }) });
      saveData(data);
      return {
        ...(warning ? { warning } : {}),
        rule: ruleStatus(rule_id),
        waiting_for_sync: data.pending.length,
      };
    },
  },
  {
    name: 'log_mistakes',
    description:
      "Record English mistakes the user made in their own messages, each attributed to one rule. Stored locally and uploaded to the app at the next sync, where repeated mistakes mark the rule as shaky and force retraining. Returns each rule's status so you can tell the user when a rule has become shaky.",
    inputSchema: {
      type: 'object',
      properties: {
        mistakes: {
          type: 'array',
          minItems: 1,
          maxItems: 10,
          items: {
            type: 'object',
            properties: {
              rule_id: { type: 'string', description: 'id from list_rules' },
              wrong: {
                type: 'string',
                description: 'what the user wrote (the sentence or clause)',
              },
              correct: { type: 'string', description: 'the corrected version' },
              note: { type: 'string', description: 'one short line on why' },
            },
            required: ['rule_id', 'wrong', 'correct'],
          },
        },
      },
      required: ['mistakes'],
    },
    run: async ({ mistakes }) => {
      if (AUTO_EXAMPLES)
        throw new Error('Use log_corrections with fresh illustrations in automatic mode.');
      const warn = await dailySync();
      const logged = new Set();
      const unknown = [];
      for (const m of Array.isArray(mistakes) ? mistakes.slice(0, 10) : []) {
        if (!RULE.has(m?.rule_id)) {
          unknown.push(String(m?.rule_id));
          continue;
        }
        addMistake(m.rule_id, m.wrong, m.correct, m.note, 'chat');
        logged.add(m.rule_id);
      }
      saveData(data);
      return {
        ...(warn ? { warning: warn } : {}),
        logged: [...logged].map(ruleStatus),
        ...(unknown.length ? { unknown_rule_ids: unknown, hint: 'Use ids from list_rules.' } : {}),
        waiting_for_sync: data.pending.length,
      };
    },
  },
  {
    name: 'get_drills',
    description:
      "Exercises from the app for one rule, or (without rule_id) for the user's shaky and weakest rules. Each has the expected answer: ask them one at a time and do not reveal the answer before the user replies.",
    inputSchema: {
      type: 'object',
      properties: {
        rule_id: { type: 'string' },
        count: { type: 'integer', minimum: 1, maximum: 10, default: 5 },
      },
    },
    run: async ({ rule_id, count }) => {
      await dailySync();
      if (rule_id && !RULE.has(rule_id))
        return { error: 'Unknown rule_id. Use ids from list_rules.' };
      const list = drills(rule_id, Math.min(10, Math.max(1, Number(count) || 5)));
      if (!list.length) return { note: 'No ready-made exercises for this rule; write your own.' };
      const round = ++rounds;
      roundStats.set(round, { total: list.length, answered: 0, correct: 0 });
      for (const d of list) issued.set(d.item_id, { rule: d.rule_id, round });
      return {
        how: 'Ask one at a time, hide the answer, then call log_drill_result with the item_id for each reply.',
        exercises: list,
      };
    },
  },
  {
    name: 'log_drill_result',
    description:
      "Report how the user answered one exercise from get_drills. With its item_id the answer counts as real practice in the app: a correct answer moves the exercise forward (the rule's leaves grow), a wrong one sends it back for review and is logged as a mistake. When every exercise of a round is answered, the round counts as a training session towards the daily goal and streak.",
    inputSchema: {
      type: 'object',
      properties: {
        rule_id: { type: 'string' },
        item_id: { type: 'string', description: 'item_id of the exercise from get_drills' },
        correct: { type: 'boolean' },
        user_answer: { type: 'string' },
        expected: { type: 'string' },
      },
      required: ['rule_id', 'correct'],
    },
    run: async ({ rule_id, item_id, correct, user_answer, expected }) => {
      if (!RULE.has(rule_id)) return { error: 'Unknown rule_id. Use ids from list_rules.' };
      const d = data.drills[rule_id] ?? { n: 0, c: 0, t: 0 };
      data.drills[rule_id] = { n: d.n + 1, c: d.c + (correct ? 1 : 0), t: Date.now() };
      // only exercises handed out in this session, answered once, count as practice in the app
      const given = item_id ? issued.get(item_id) : null;
      const counted = !!given && given.rule === rule_id;
      let sessionDone = false;
      if (counted) {
        issued.delete(item_id);
        if (correct) addEvent({ k: 'ok', r: rule_id, i: item_id });
        const stats = roundStats.get(given.round);
        if (stats) {
          stats.answered += 1;
          if (correct) stats.correct += 1;
          if (stats.answered >= stats.total) {
            addEvent({ k: 'session', q: stats.total, ok: stats.correct });
            roundStats.delete(given.round);
            sessionDone = true;
          }
        }
      }
      if (!correct)
        addMistake(rule_id, user_answer, expected, undefined, 'drill', counted ? item_id : null);
      saveData(data);
      return {
        ...ruleStatus(rule_id),
        counted_in_app: counted,
        ...(counted
          ? {}
          : {
              note: 'Not counted as app practice: pass the item_id of an exercise from get_drills, once.',
            }),
        ...(sessionDone
          ? {
              session_complete:
                'This round counts as a training session in the app after the next sync.',
            }
          : {}),
        waiting_for_sync: data.pending.length,
      };
    },
  },
  {
    name: 'flag_shaky',
    description:
      'Mark rules as shaky because the user clearly does not command them, even if the app shows them as learned. The app then yellows the rule on the tree, takes its level out of full bloom and makes the user retrain it until they answer its exercises correctly on three different days. Use for a real, repeated weakness you can explain; for a single slip use log_mistakes.',
    inputSchema: {
      type: 'object',
      properties: {
        rule_ids: { type: 'array', minItems: 1, maxItems: 5, items: { type: 'string' } },
        reason: { type: 'string', description: 'one short line the user will see in the app' },
      },
      required: ['rule_ids', 'reason'],
    },
    run: async ({ rule_ids, reason }) => {
      const warn = await dailySync();
      const flagged = [];
      const unknown = [];
      for (const id of Array.isArray(rule_ids) ? rule_ids.slice(0, 5) : []) {
        if (!RULE.has(id)) {
          unknown.push(String(id));
          continue;
        }
        addEvent({ k: 'flag', r: id, ...(NO_TEXT ? {} : { n: cleanText(reason) }) });
        flagged.push(id);
      }
      saveData(data);
      return {
        ...(warn ? { warning: warn } : {}),
        flagged: flagged.map(ruleStatus),
        ...(unknown.length ? { unknown_rule_ids: unknown, hint: 'Use ids from list_rules.' } : {}),
        waiting_for_sync: data.pending.length,
      };
    },
  },
  {
    name: 'sync',
    description:
      'Publish pending corrections and practice to the app and refresh progress. Only on request. For read-only refresh use get_progress with refresh=true.',
    inputSchema: { type: 'object', properties: {} },
    run: async () => {
      const r = await sync(true);
      return { synced: true, uploaded_entries: r.uploaded, ...progress() };
    },
  },
  {
    name: 'connect',
    description:
      "Sign in to the user's English Grammar Tree account: opens the app in their browser, where they click Allow. Needed once per computer. Pass disconnect=true to sign out and delete the local copy.",
    inputSchema: {
      type: 'object',
      properties: { disconnect: { type: 'boolean' } },
    },
    run: async ({ disconnect }) => {
      if (disconnect) {
        pendingLogin?.cancel();
        pendingLogin = null;
        issued.clear();
        roundStats.clear();
        clearLocal();
        auth = null;
        data = loadData(null);
        return { connected: false, note: `Signed out; local files in ${HOME} deleted.` };
      }
      // Reuse a result when the learner authorises after the first tool call times out.
      const login = pendingLogin ?? startLogin();
      const url = await login.url;
      pendingLogin = login;
      const result = await Promise.race([
        login.done,
        new Promise((resolve) => setTimeout(() => resolve('waiting'), 45_000)),
      ]);
      if (result === 'waiting')
        return {
          connected: false,
          note: 'Waiting for the user to click Allow in the browser. If the page did not open, give them this link. Then call connect again.',
          url,
        };
      pendingLogin = null;
      if (!result) return { connected: false, note: 'Timed out. Call connect again.' };
      issued.clear();
      roundStats.clear();
      auth = result;
      saveAuth(auth);
      data = loadData(auth.uid);
      try {
        await sync();
      } catch (e) {
        return { connected: true, warning: `Signed in, but the first sync failed: ${e.message}` };
      }
      return { connected: true, ...progress() };
    },
  },
];

// ---------------------------------------------------------------------------
// MCP over stdio (JSON-RPC 2.0, one message per line)
// ---------------------------------------------------------------------------

const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

async function handle(msg) {
  const { id, method, params } = msg;
  if (id === undefined || id === null) return; // notification
  const ok = (result) => send({ jsonrpc: '2.0', id, result });
  try {
    if (method === 'initialize') {
      const asked = params?.protocolVersion;
      ok({
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: {} },
        serverInfo: { name: 'english-grammar-tree', version: VERSION },
        instructions: INSTRUCTIONS,
      });
    } else if (method === 'ping') {
      ok({});
    } else if (method === 'tools/list') {
      ok({ tools: TOOLS.map(({ run, ...t }) => t) });
    } else if (method === 'tools/call') {
      const tool = TOOLS.find((t) => t.name === params?.name);
      if (!tool) {
        send({
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: `Unknown tool: ${params?.name}` },
        });
        return;
      }
      try {
        const result = await tool.run(params.arguments ?? {});
        ok({ content: [{ type: 'text', text: JSON.stringify(result, null, 1) }] });
      } catch (e) {
        ok({ content: [{ type: 'text', text: `Error: ${e.message}` }], isError: true });
      }
    } else {
      send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (e) {
    send({ jsonrpc: '2.0', id, error: { code: -32603, message: String(e?.message ?? e) } });
  }
}

let queue = Promise.resolve();
const rl = readline.createInterface({ input: process.stdin });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    return;
  }
  // one at a time: tools share the local file
  queue = queue.then(() => handle(msg));
});
rl.on('close', () => queue.then(() => process.exit(0)));
