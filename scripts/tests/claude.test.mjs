/**
 * Claude connector: the shaky-rule logic shared with the app, the sign-in handoff and an
 * end-to-end run of the bundled connector against a fake Firebase.
 * Run: npm test
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const { applyClaudeMistakes, isShaky, shakyRuleIds, parseClaudeDoc, SHAKY_ITEMS } = await import(
  '../../app/practice/claude.ts'
);
const { review, ruleMastery, dayNumber, inMistakeDeck, STAGE_DONE } = await import(
  '../../app/practice/srs.ts'
);
const { mergeStates, emptyState, practicePatch, creditClaudePractice } = await import(
  '../../app/practice/store.ts'
);
const { encodeFields, decodeFields } = await import('../../mcp/src/cloud.js');

const DAY = 86_400_000;
const NOW = Date.UTC(2026, 5, 20, 12);
const RULE_ITEMS = Array.from({ length: 8 }, (_, i) => `i${i}`);
const itemsOf = (r) => (r === 'b1_01' ? RULE_ITEMS : undefined);

/** A rule the learner has mastered: every item in box 4, due in the future. */
function masteredState() {
  const items = {};
  for (const id of RULE_ITEMS)
    items[id] = { b: 4, d: dayNumber(NOW) + 10, n: 4, c: 4, l: 0, f: 0, fd: 0, s: NOW - 20 * DAY };
  return { ...emptyState(), items };
}

const mistake = (id, daysAgo, at = NOW) => ({
  id,
  r: 'b1_01',
  w: 'I live here since 2010',
  c: 'I have lived here since 2010',
  t: NOW - daysAgo * DAY,
  at,
});

test('one mistake sends one item of the rule back to the mistake deck', () => {
  const s = masteredState();
  const next = applyClaudeMistakes(s, [mistake('a', 0)], itemsOf, NOW);
  const lapsed = RULE_ITEMS.filter((id) => inMistakeDeck(next.items[id]));
  assert.equal(lapsed.length, 1);
  assert.equal(next.items[lapsed[0]].d, dayNumber(NOW));
  assert.deepEqual(shakyRuleIds(next), []);
  assert.equal(next.claudeAt, NOW);
  // still mastered: one slip is not "bad understanding"
  assert.ok(ruleMastery(RULE_ITEMS, next.items, dayNumber(NOW)).stage >= STAGE_DONE);
});

test('repeated mistakes on different days make a mastered rule shaky', () => {
  const s = masteredState();
  const log = [mistake('a', 5), mistake('b', 2), mistake('c', 0)];
  const next = applyClaudeMistakes(s, log, itemsOf, NOW);
  assert.deepEqual(shakyRuleIds(next), ['b1_01']);
  assert.equal(next.shaky.b1_01.items.length, SHAKY_ITEMS);
  assert.ok(ruleMastery(RULE_ITEMS, next.items, dayNumber(NOW)).stage < STAGE_DONE);
});

test('three mistakes on the same day are not enough', () => {
  const log = [mistake('a', 0), mistake('b', 0), mistake('c', 0)];
  const next = applyClaudeMistakes(masteredState(), log, itemsOf, NOW);
  assert.deepEqual(shakyRuleIds(next), []);
});

test('already applied mistakes are not applied twice', () => {
  const log = [mistake('a', 5), mistake('b', 2), mistake('c', 0)];
  const once = applyClaudeMistakes(masteredState(), log, itemsOf, NOW);
  assert.equal(applyClaudeMistakes({ ...masteredState(), ...once }, log, itemsOf, NOW), null);
});

test('a shaky rule recovers after correct answers on three different days', () => {
  const log = [mistake('a', 5), mistake('b', 2), mistake('c', 0)];
  const next = applyClaudeMistakes(masteredState(), log, itemsOf, NOW);
  const items = { ...next.items };
  for (let day = 1; day <= 3; day++)
    for (const id of next.shaky.b1_01.items) items[id] = review(items[id], true, NOW + day * 9 * DAY);
  assert.equal(isShaky(next.shaky.b1_01, items), false);
  // a new mistake after recovery starts counting from scratch
  const later = { ...mistake('d', -30), at: NOW + 30 * DAY };
  const again = applyClaudeMistakes(
    { ...next, items },
    [...log, later],
    itemsOf,
    NOW + 30 * DAY,
  );
  assert.deepEqual(shakyRuleIds(again), []);
});

test('unknown rules are skipped but still advance the high-water mark', () => {
  const next = applyClaudeMistakes(masteredState(), [{ ...mistake('a', 0), r: 'nope' }], itemsOf, NOW);
  assert.equal(next.claudeAt, NOW);
  assert.deepEqual(next.items, masteredState().items);
});

test('shaky state merges across devices and is part of the sync patch', () => {
  const base = masteredState();
  const log = [mistake('a', 5), mistake('b', 2), mistake('c', 0)];
  const flagged = { ...base, ...applyClaudeMistakes(base, log, itemsOf, NOW), updatedAt: NOW };
  const merged = mergeStates(base, flagged);
  assert.deepEqual(shakyRuleIds(merged), ['b1_01']);
  assert.equal(merged.claudeAt, NOW);
  assert.deepEqual(mergeStates(merged, flagged), merged);
  const patch = practicePatch(flagged, base);
  assert.ok(patch.shaky.b1_01 && patch.claudeAt === NOW && Object.keys(patch.items).length === SHAKY_ITEMS);
});

test('Firestore values survive an encode/decode round trip', () => {
  const doc = { v: 1, m: { c1: { r: 'a1_05', w: 'x', t: 1750000000000, at: 0 } }, list: [1, 'a', true], f: 0.5 };
  assert.deepEqual(decodeFields(encodeFields(doc)), doc);
  assert.equal(parseClaudeDoc(doc)[0].id, 'c1');
});

test('live reviews follow the signed-in account and ignore stale snapshots', async () => {
  const { build } = await import('esbuild');
  const result = await build({
    entryPoints: ['app/practice/claudeLog.ts'],
    platform: 'node',
    bundle: true,
    format: 'cjs',
    write: false,
    external: ['firebase/firestore', '../firebase'],
  });
  const callbacks = [];
  const closed = [];
  const storage = new Map([
    ['claude_log_v1', JSON.stringify([mistake('legacy', 1)])],
    ['corrections_v2', JSON.stringify({ uid: 'first', list: [mistake('old', 2)] })],
  ]);
  const firestore = {
    doc: (_, collection, uid) => uid,
    onSnapshot(uid, receive) {
      callbacks.push(receive);
      return () => closed.push(uid);
    },
  };
  const local = {
    getItem: (key) => storage.get(key),
    setItem: (key, value) => storage.set(key, value),
    removeItem: (key) => storage.delete(key),
  };
  const mod = {};
  const deps = (id) => id === 'firebase/firestore' ? firestore : {};
  const { runInNewContext } = await import('node:vm');
  runInNewContext(result.outputFiles[0].text, { require: deps, module: mod, localStorage: local });
  const { watchClaudeLog, stopClaudeLog, getClaudeLog, subscribeClaudeLog } = mod.exports;
  assert.equal(storage.size, 0, 'old browser caches are cleared before sign-in');
  assert.equal(getClaudeLog().length, 0);
  const receive = (i, id) => callbacks[i]({
    exists: () => true,
    data: () => ({ m: { [id]: mistake(id, 1) } }),
    metadata: {},
  });
  let updates = 0;
  const unsubscribe = subscribeClaudeLog(() => updates++);
  watchClaudeLog('first');
  watchClaudeLog('first');
  assert.equal(callbacks.length, 1);
  receive(0, 'review1');
  assert.equal(getClaudeLog()[0].id, 'review1');
  assert.equal(storage.size, 0, 'review text stays out of persistent storage');
  const before = updates;
  receive(0, 'review2');
  assert.equal(updates, before + 1);
  assert.equal(getClaudeLog()[0].id, 'review2');
  watchClaudeLog('second');
  assert.equal(getClaudeLog().length, 0);
  receive(0, 'old');
  assert.equal(getClaudeLog().length, 0);
  receive(1, 'other');
  assert.equal(getClaudeLog()[0].id, 'other');
  stopClaudeLog();
  receive(1, 'late');
  assert.equal(getClaudeLog().length, 0);
  assert.equal(storage.size, 0);
  assert.deepEqual(closed, ['first', 'second']);
  unsubscribe();
});

test('sign-in handoff: only the right state is accepted', async () => {
  process.env.EGT_NO_BROWSER = '1';
  const { startLogin } = await import('../../mcp/src/login.js');
  const login = startLogin();
  const url = await login.url;
  const [, port, state] = url.match(/#connect=(\d+)\.([a-f0-9]+)$/);
  const post = (body) =>
    fetch(`http://127.0.0.1:${port}/token`, { method: 'POST', body: JSON.stringify(body) });
  const creds = { uid: 'u1', rt: 'refresh', key: 'k', pid: 'p' };
  assert.equal((await post({ ...creds, state: 'wrong' })).status, 400);
  assert.match(await (await fetch(`http://127.0.0.1:${port}/done`)).text(), /Connecting/);
  assert.equal((await post({ ...creds, state })).status, 204);
  assert.deepEqual(await login.done, creds);
  const second = startLogin();
  await second.url;
  second.cancel();
  assert.equal(await second.done, null);
});

test('connector end to end against a fake Firebase', async () => {
  const { build } = await import('esbuild');
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'egt-'));
  const out = path.join(home, 'index.mjs');
  await build({
    entryPoints: ['mcp/src/index.js'],
    outfile: out,
    bundle: true,
    platform: 'node',
    format: 'esm',
    logLevel: 'silent',
  });
  fs.writeFileSync(path.join(home, 'auth.json'), JSON.stringify({ uid: 'u1', rt: 'r', key: 'k', pid: 'p' }));

  const now = Date.now();
  const remoteLog = {
    v: 1,
    m: {
      old1: { r: 'a1_05', w: 'I am student', c: 'I am a student', t: now - 3 * DAY, at: now - 3 * DAY },
      old2: { r: 'a1_05', w: 'She is doctor', c: 'She is a doctor', t: now - 2 * DAY, at: now - 2 * DAY },
    },
  };
  const state = { ...emptyState(), xp: 420, settings: { goal: 50, sound: true, placement: 'B1', updatedAt: 1 } };
  const patches = [];
  let version = '2026-01-02T03:04:05.001Z';
  let conflict = false;
  const fake = http.createServer((req, res) => {
    let body = '';
    req.on('data', (c) => {
      body += c;
    });
    req.on('end', () => {
      const json = (v, code = 200) => res.writeHead(code, { 'content-type': 'application/json' }).end(JSON.stringify(v));
      if (req.url.startsWith('/token')) return json({ id_token: 'ID', expires_in: '3600', refresh_token: 'r' });
      assert.equal(req.headers.authorization, 'Bearer ID');
      assert.ok(req.url.includes('/projects/p/databases/(default)/documents/users/u1/practice/'));
      if (req.method === 'PATCH') {
        assert.equal(new URL(req.url, 'http://localhost').searchParams.get('currentDocument.updateTime'), version);
        if (conflict) {
          conflict = false;
          version = '2026-01-02T03:04:05.002Z';
          remoteLog.updatedAt = Date.now() + 1000;
          return json({error:{status:'FAILED_PRECONDITION'}},400);
        }
        patches.push({ url: decodeURIComponent(req.url), doc: decodeFields(JSON.parse(body).fields) });
        return json({});
      }
      if (req.url.endsWith('/state')) return json({ fields: encodeFields(state) });
      if (req.url.endsWith('/claude')) return json({fields: encodeFields(remoteLog),updateTime:version});
      json({ error: { message: 'not found' } }, 404);
    });
  });
  await new Promise((r) => fake.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${fake.address().port}`;

  const child = spawn(process.execPath, [out], {
    env: { ...process.env, EGT_HOME: home, EGT_TOKEN_URL: `${base}/token`, EGT_FIRESTORE_URL: base },
    stdio: ['pipe', 'pipe', 'inherit'],
  });
  const waiting = new Map();
  let buf = '';
  child.stdout.on('data', (c) => {
    buf += c;
    for (let i = buf.indexOf('\n'); i >= 0; i = buf.indexOf('\n')) {
      const msg = JSON.parse(buf.slice(0, i));
      buf = buf.slice(i + 1);
      waiting.get(msg.id)?.(msg);
    }
  });
  let seq = 0;
  const rpc = (method, params) =>
    new Promise((resolve) => {
      const id = ++seq;
      waiting.set(id, resolve);
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
    });
  const call = async (name, args = {}) => {
    const r = await rpc('tools/call', { name, arguments: args });
    assert.ok(!r.result.isError, r.result.content[0].text);
    return JSON.parse(r.result.content[0].text);
  };

  try {
    const init = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {} });
    assert.equal(init.result.protocolVersion, '2025-06-18');
    assert.match(init.result.instructions, /English coach/);
    const tools = (await rpc('tools/list')).result.tools.map((t) => t.name);
    assert.deepEqual(tools, [
      'get_progress',
      'list_rules',
      'log_corrections',
      'get_corrections',
      'mark_known',
      'log_mistakes',
      'get_drills',
      'log_drill_result',
      'flag_shaky',
      'sync',
      'connect',
    ]);

    // first call of the day syncs
    const p = await call('get_progress');
    assert.equal(p.connected, true);
    assert.equal(p.xp, 420);
    assert.equal(p.placement_level, 'B1');
    assert.deepEqual(p.shaky_rules, []);
    assert.equal(p.weakest_rules[0].id, 'a1_05');

    const rules = await call('list_rules', { level: 'A1', query: 'article' });
    assert.ok(rules.some((r) => r.startsWith('a1_05 |')), rules.join('\n'));

    // the third mistake, on a third day, makes the rule shaky — before any sync
    const logged = await call('log_mistakes', {
      mistakes: [
        { rule_id: 'a1_05', wrong: 'He bought car', correct: 'He bought a car', note: 'singular countable noun' },
        { rule_id: 'zz_99', wrong: 'x', correct: 'y' },
      ],
    });
    assert.equal(logged.logged[0].shaky, true);
    assert.deepEqual(logged.unknown_rule_ids, ['zz_99']);
    assert.equal(logged.waiting_for_sync, 1);
    assert.equal(patches.length, 0, 'nothing is uploaded between syncs');
    const refreshed = await call('get_progress', { refresh: true });
    assert.equal(refreshed.entries_waiting_for_sync, 1);
    assert.equal(patches.length, 0, 'a forced read also preserves pending entries locally');

    const round = await call('get_drills', { count: 3 });
    const drills = round.exercises;
    assert.ok(drills.length >= 1 && drills.every((d) => d.rule_id === 'a1_05' && d.answer && d.prompt));
    // without the item id an answer is only noted locally
    const loose = await call('log_drill_result', { rule_id: 'a1_05', correct: true });
    assert.equal(loose.counted_in_app, false);
    assert.equal(loose.waiting_for_sync, 1);
    // with it, every answer is real practice and the finished round is a session
    let last;
    for (const d of drills) {
      last = await call('log_drill_result', { rule_id: d.rule_id, item_id: d.item_id, correct: true });
      assert.equal(last.counted_in_app, true);
    }
    assert.ok(last.session_complete);
    assert.equal(last.waiting_for_sync, 1 + drills.length + 1);
    const again = await call('log_drill_result', { rule_id: 'a1_05', item_id: drills[0].item_id, correct: true });
    assert.equal(again.counted_in_app, false, 'an exercise counts once');

    const flagged = await call('flag_shaky', { rule_ids: ['a2_01', 'zz_99'], reason: 'avoids it' });
    assert.equal(flagged.flagged[0].shaky, true);
    assert.deepEqual(flagged.unknown_rule_ids, ['zz_99']);

    const synced = await call('sync');
    assert.equal(synced.uploaded_entries, drills.length + 3);
    assert.equal(synced.entries_waiting_for_sync, 0);
    assert.ok(synced.shaky_rules.some((r) => r.startsWith('a2_01')));
    assert.equal(patches.length, 1);
    const uploaded = parseClaudeDoc(patches[0].doc);
    assert.equal(uploaded.filter((e) => e.k === 'ok').length, drills.length);
    assert.equal(uploaded.filter((e) => e.k === 'session')[0].q, drills.length);
    assert.equal(uploaded.filter((e) => e.k === 'flag')[0].n, 'avoids it');
    const [id, entry] = Object.entries(patches[0].doc.m).find(([, e]) => e.w);
    assert.match(id, /^c[a-z0-9]+$/);
    assert.ok(patches[0].url.includes(`updateMask.fieldPaths=m.${id}`));
    assert.equal(entry.w, 'He bought car');
    assert.ok(entry.at > 0);
    // the app reads this document with the same parser
    assert.ok(uploaded.every((e) => e.k === 'session' || e.r));
    // local copy survives a restart
    const saved = JSON.parse(fs.readFileSync(path.join(home, 'data.json'), 'utf8'));
    assert.equal(saved.log.length, 2 + drills.length + 3);
    assert.equal(fs.statSync(path.join(home, 'data.json')).mode & 0o077, 0);

    Object.assign(remoteLog.m, patches[0].doc.m);
    const quiz = {
      passage: 'We are discussing school subjects.',
      prompt: 'I study ___ history.',
      options: ['the', 'no article'],
      answer: 1,
      hint: 'The subject in general.',
    };
    const edits = [
      {
        rule_id: 'a1_07',
        wrong: 'I study  the music.',
        correct: 'I study music.',
        note: 'Use no article here.',
        example: true,
        quiz,
      },
      {
        rule_id: 'w_polite',
        kind: 'style',
        wrong: 'Help me.',
        correct: 'Could you help me?',
        note: 'A softer request.',
      },
    ];
    const bad = await rpc('tools/call', {
      name: 'log_corrections',
      arguments: { edits: [edits[0], { ...edits[1], quiz: { ...quiz, answer: 9 } }] },
    });
    assert.equal(bad.result.isError, true);
    assert.equal(
      (await call('get_corrections')).waiting_for_sync,
      0,
      'validate a whole review before persisting it',
    );
    const review = await call('log_corrections', { edits });
    assert.equal(review.saved, 2);
    assert.equal(review.rules.length, 1, 'style advice is not a mistake');
    const listing = await call('get_corrections', { refresh: true });
    assert.equal(patches.length, 1);
    assert.equal(listing.reviews[0].id, review.review_id);
    assert.deepEqual(
      listing.reviews[0].edits.map((e) => e.kind),
      ['mistake', 'style'],
    );
    assert.deepEqual(listing.reviews[0].edits[0].quiz, quiz);
    assert.equal(listing.recurring_30d[0].count, 3);
    const known = await call('mark_known', {
      rule_id: 'a1_02',
      reason: 'Explained and demonstrated negation.',
    });
    assert.equal(known.rule.stage, 'mastered');
    assert.equal(known.rule.accuracy_in_app, null);
    assert.equal((await call('sync')).uploaded_entries, 3);
    const parsed = parseClaudeDoc(patches[1].doc);
    assert.equal(parsed.find((e) => e.k === 'style').r, 'w_polite');
    assert.equal(parsed.find((e) => e.k === 'known').r, 'a1_02');
    assert.deepEqual(parsed.find((e) => e.r === 'a1_07').quiz, quiz);
    assert.equal(parsed.find((e) => e.r === 'a1_07').w, edits[0].wrong);
    assert.equal(parsed.find((e) => e.r === 'a1_07').example, true);
    Object.assign(remoteLog.m, patches[1].doc.m);
    state.corrections[parsed.find((e) => e.r === 'a1_07').id] = {
      day: dayNumber(now),
      correct: true,
    };
    const readback = await call('get_corrections', { refresh: true, rule_id: 'a1_07' });
    assert.equal(readback.reviews[0].edits[0].practice.correct, true);
    assert.equal(readback.reviews[0].edits[0].pending, false);
    assert.equal(patches.length, 2);

    // Restart in rule-only mode with a queue that was created in text mode.
    await call('log_corrections', { edits });
    const privateChild = spawn(process.execPath, [out], {
      env: {
        ...process.env,
        EGT_HOME: home,
        EGT_TOKEN_URL: base + '/token',
        EGT_FIRESTORE_URL: base,
        EGT_NO_TEXT: '1',
      },
      stdio: ['pipe', 'pipe', 'inherit'],
    });
    const output = [];
    privateChild.stdout.on('data', (chunk) => output.push(chunk));
    const exit = new Promise((resolve, reject) => {
      privateChild.on('close', resolve);
      privateChild.on('error', reject);
    });
    privateChild.stdin.end(
      JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'sync' } }) +
        '\n',
    );
    assert.equal(await exit, 0);
    assert.doesNotMatch(Buffer.concat(output).toString(), /music|student/);
    assert.equal(patches.length, 3);
    const scrubbed = Object.values(patches[2].doc.m);
    assert.equal(scrubbed.length, 2);
    assert.ok(scrubbed.every((e) => !e.w && !e.c && !e.quiz && !e.label && !e.n));

    // Two Codex calls, one interrupted by a simultaneous edit to the same log.
    // Neither may upload an unrelated entry, even after restarting the process.
    await call('log_mistakes', {
      mistakes: [{ rule_id: 'a1_06', wrong: 'private draft', correct: 'private revision' }],
    });
    const queued = fs.readFileSync(path.join(home, 'data.json'), 'utf8');
    const auto = async (edits) => {
      const child = spawn(process.execPath, [out], {
        env: {
          ...process.env,
          EGT_HOME: home,
          EGT_TOKEN_URL: base + '/token',
          EGT_FIRESTORE_URL: base,
          EGT_AUTO_CORRECTIONS: 'examples',
        },
        stdio: ['pipe', 'pipe', 'inherit'],
      });
      const output = [];
      child.stdout.on('data', (chunk) => output.push(chunk));
      const end = new Promise((resolve, reject) => {
        child.on('close', resolve);
        child.on('error', reject);
      });
      child.stdin.end(
        JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: { name: 'log_corrections', arguments: { edits } },
        }) + '\n',
      );
      assert.equal(await end, 0);
      return JSON.parse(Buffer.concat(output).toString()).result;
    };
    assert.equal((await auto(edits)).isError, true, 'unlabelled wording is rejected');
    assert.equal(patches.length, 3);
    conflict = true;
    const examples = edits.map((e) => ({ ...e, example: true }));
    const automatic = JSON.parse((await auto(examples)).content[0].text);
    assert.equal(automatic.uploaded_entries, 2);
    assert.equal(conflict, false);
    assert.equal(patches.length, 4);
    assert.doesNotMatch(JSON.stringify(patches[3].doc), /private draft|private revision/);
    const fresh = parseClaudeDoc(patches[3].doc);
    assert.ok(
      fresh.every(
        (e) => e.example && e.group === automatic.review_id && e.at > remoteLog.updatedAt,
      ),
    );
    Object.assign(remoteLog.m, patches[3].doc.m);
    const retry = JSON.parse((await auto(examples)).content[0].text);
    assert.equal(retry.duplicate, true);
    assert.equal(retry.uploaded_entries, 0);
    assert.equal(patches.length, 4, 'a repeated review does not upload again');
    assert.equal(fs.readFileSync(path.join(home, 'data.json'), 'utf8'), queued);
  } finally {
    child.kill();
    fake.close();
    fs.rmSync(home, { recursive: true, force: true });
  }
});

test('correct answers in a Claude drill move the exercise forward like answers in the app', () => {
  const t0 = Date.UTC(2026, 0, 10, 12);
  const ok = (i, t, at) => ({ id: `o${at}`, r: 'r1', w: '', c: '', t, at, k: 'ok', i });
  const state = { items: {}, shaky: {}, claudeAt: 0 };
  const a = applyClaudeMistakes(state, [ok('i1', t0, 1), ok('zz', t0, 2)], () => ['i1', 'i2'], t0);
  assert.deepEqual(a.items.i1, review(undefined, true, t0));
  assert.equal(a.items.zz, undefined, 'an exercise of another rule is ignored');
  assert.deepEqual(a.answers, [{ t: t0, correct: true }]);
  assert.equal(a.claudeAt, 2);
  // applied once
  assert.equal(applyClaudeMistakes(a, [ok('i1', t0, 1), ok('zz', t0, 2)], () => ['i1', 'i2'], t0), null);
  // correct answers are not evidence of a shaky rule
  assert.deepEqual(shakyRuleIds(a), []);
});

test('a wrong drill answer lapses the exercise that was answered', () => {
  const t0 = Date.UTC(2026, 0, 10, 12);
  const items = { i1: review(undefined, true, t0), i2: review(undefined, true, t0) };
  const wrong = { id: 'w1', r: 'r1', w: 'x', c: 'y', t: t0, at: 5, src: 'drill', i: 'i2' };
  const a = applyClaudeMistakes({ items, shaky: {}, claudeAt: 0 }, [wrong], () => ['i1', 'i2'], t0);
  assert.ok(inMistakeDeck(a.items.i2));
  assert.ok(!inMistakeDeck(a.items.i1));
  assert.deepEqual(a.answers, [{ t: t0, correct: false }]);
});

test('a rule flagged by Claude turns shaky at once and recovers through practice', () => {
  const t0 = Date.UTC(2026, 0, 10, 12);
  const ids = ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8'];
  const items = Object.fromEntries(ids.map((id) => [id, review(undefined, true, t0)]));
  const flag = { id: 'f1', r: 'r1', w: '', c: '', n: 'guesses', t: t0, at: 9, k: 'flag' };
  const a = applyClaudeMistakes({ items, shaky: {}, claudeAt: 0 }, [flag], () => ids, t0);
  assert.deepEqual(shakyRuleIds(a), ['r1']);
  assert.equal(a.shaky.r1.items.length, SHAKY_ITEMS);
  assert.deepEqual(a.answers, []);
  // three correct answers on three different days clear it
  let s = a;
  for (let d = 1; d <= 3; d++) {
    const its = { ...s.items };
    for (const id of s.shaky.r1.items) its[id] = review(its[id], true, t0 + d * 86_400_000);
    s = { ...s, items: its };
  }
  assert.deepEqual(shakyRuleIds(s), []);
});

test('Claude practice counts towards XP, the daily goal, the streak and sessions', () => {
  const t0 = Date.UTC(2026, 0, 10, 12);
  const base = emptyState();
  const answers = Array.from({ length: 3 }, () => ({ t: t0, correct: true }));
  answers.push({ t: t0, correct: false });
  const session = { id: 's1', r: '', w: '', c: '', t: t0, at: 3, k: 'session', q: 4, ok: 3 };
  const applied = applyClaudeMistakes({ items: {}, shaky: {}, claudeAt: 0 }, [session], () => [], t0);
  assert.deepEqual(applied.sessions, [t0]);
  const s = { ...base, settings: { ...base.settings, goal: 30 } };
  const out = creditClaudePractice(s, answers, applied.sessions);
  const day = Object.values(out.days)[0];
  assert.deepEqual([day.xp, day.n, day.c, day.s], [32, 4, 3, 1]);
  assert.equal(out.xp, base.xp + 32);
  assert.equal(out.streak.cur, 1);
  assert.equal(out.streak.last, dayNumber(t0));
  assert.equal(out.games.claude.plays, 1);
  // below the goal the streak does not move
  const few = creditClaudePractice(s, answers.slice(0, 2), []);
  assert.equal(few.streak.cur, base.streak.cur);
});

test('personal edits preserve punctuation, multiple changes, case, and unchanged text', async () => {
  const { diffWords, parseQuestion, questionFor, correctionGroups } = await import(
    '../../app/practice/corrections.ts'
  );
  for (const [w, c] of [
    ['i saw, a old house.', 'I saw an old house.'],
    ['Use the UI.', 'Use UI.'],
    ['Hi.', 'Hi!'],
    ['A  line\n<hello>', 'a line 😀 <world>'],
    ['', 'Hello!'],
    ['Delete me', ''],
    ['We agree.', 'We agree.'],
  ]) {
    const changes = diffWords(w, c);
    const side = (skip) =>
      changes
        .filter((s) => s.kind !== skip)
        .map((s) => s.text)
        .join('');
    assert.equal(side('new'), w);
    assert.equal(side('old'), c);
  }
  assert.deepEqual(
    diffWords('use the app', 'use an app')
      .filter((s) => s.kind !== 'same')
      .map((s) => s.text),
    ['the', 'an'],
  );
  assert.equal(
    parseQuestion({ prompt: 'Choose', options: ['same', ' same '], answer: 1 }),
    undefined,
  );
  assert.equal(parseQuestion({ prompt: 'Choose', options: ['x', 'y'], answer: -1 }), undefined);
  const old = mistake('old', 2);
  const fallback = questionFor(old, 'Choose');
  assert.equal(fallback.options[fallback.answer], old.c);
  assert.equal(questionFor({ ...old, w: '', c: '' }, 'Choose'), undefined);
  const batch = [
    { ...old, id: 'second', group: 'g', order: 1, k: 'style' },
    { ...old, id: 'first', group: 'g', order: 0 },
  ];
  const grouped = correctionGroups([
    ...batch,
    old,
    { ...old, k: 'session' },
    { ...old, k: 'flag' },
  ]);
  assert.deepEqual(
    grouped.map((g) => g.entries.map((e) => e.id)),
    [['first', 'second'], ['old']],
  );
});

test('style and known events never manufacture XP or clear existing mistakes', () => {
  const base = emptyState();
  const wrong = review(undefined, false, NOW - 1000);
  base.items.i0 = wrong;
  const newer = review(undefined, true, NOW + 10);
  base.items.i1 = newer;
  const style = { ...mistake('s', 0), k: 'style' };
  const known = { ...mistake('k', 0), k: 'known' };
  assert.deepEqual(applyClaudeMistakes(base, [style], itemsOf, NOW).items, base.items);
  const result = applyClaudeMistakes(base, [known], itemsOf, NOW);
  assert.deepEqual(result.items.i0, wrong);
  assert.deepEqual(result.items.i1, newer);
  assert.equal(result.items.i2.b, 3);
  assert.equal(result.items.i2.n, 0);
  assert.deepEqual(result.answers, []);
  assert.deepEqual(result.sessions, []);
});

test('personal practice only credits the first attempt per day and syncs its outcome', async () => {
  const { getState, recordAnswer, flushLocal } = await import('../../app/practice/store.ts');
  const before = getState();
  const previous = globalThis.window;
  globalThis.window = { dispatchEvent() {} };
  try {
    assert.equal(recordAnswer(null, false, { correctionId: 'myEdit' }), 2);
    assert.equal(recordAnswer(null, true, { correctionId: 'myEdit' }), 0);
    const after = getState();
    assert.equal(after.xp, before.xp + 2);
    assert.deepEqual(after.items, before.items);
    assert.equal(after.corrections.myEdit.correct, false);
    assert.deepEqual(practicePatch(after, before).corrections, after.corrections);
    const changed = { day: dayNumber(), correct: true };
    const sibling = { ...after, corrections: { ...after.corrections, another: changed } };
    assert.deepEqual(practicePatch(sibling, after).corrections, { another: changed });
    assert.deepEqual(mergeStates(after, before).corrections, after.corrections);
  } finally {
    flushLocal();
    globalThis.window = previous;
  }
});

test('personal playback requires an on-device English voice and prefers a British one', async () => {
  const { hasLocalEnglishVoice, speak } = await import('../../app/practice/speech.ts');
  const voices = [{ lang: 'en-GB', name: 'Cloud', localService: false }];
  const previous = globalThis.window;
  const utterance = globalThis.SpeechSynthesisUtterance;
  const spoken = [];
  globalThis.SpeechSynthesisUtterance = class {};
  globalThis.window = {
    SpeechSynthesisUtterance: globalThis.SpeechSynthesisUtterance,
    speechSynthesis: { getVoices: () => voices, speak: (u) => spoken.push(u), cancel() {} },
  };
  try {
    assert.equal(hasLocalEnglishVoice(), false);
    speak('Example.', 0.92, true);
    assert.equal(spoken.length, 0);
    voices.push({ lang: 'en-US', name: 'Samantha', localService: true });
    voices.push({ lang: 'en-GB', name: 'British', localService: true });
    assert.equal(hasLocalEnglishVoice(), true);
    speak('Example.', 0.92, true);
    assert.equal(spoken[0].voice, voices[2]);
  } finally {
    globalThis.window = previous;
    globalThis.SpeechSynthesisUtterance = utterance;
  }
});
