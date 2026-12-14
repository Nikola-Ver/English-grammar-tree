import type { ClaudeMistake } from './claude.ts';

export interface PracticeQuestion {
  prompt: string;
  passage?: string;
  options: string[];
  /** Zero-based index. */
  answer: number;
  hint?: string;
  explanation?: string;
}

export function parseQuestion(value: unknown): PracticeQuestion | undefined {
  if (!value || typeof value !== 'object') return;
  const { prompt, passage, options, answer, hint, explanation } = value as PracticeQuestion;
  const text = (s: unknown, limit: number) =>
    typeof s === 'string' && s.trim().length > 0 && s.length <= limit;
  if (
    !text(prompt, 300) ||
    (passage !== undefined && !text(passage, 500)) ||
    !Array.isArray(options) ||
    options.length < 2 ||
    options.length > 5 ||
    !options.every((o) => text(o, 180)) ||
    new Set(options.map((o) => o.trim())).size !== options.length ||
    !Number.isInteger(answer) ||
    answer < 0 ||
    answer >= options.length ||
    (hint !== undefined && !text(hint, 200)) ||
    (explanation !== undefined && !text(explanation, 300))
  )
    return;
  return {
    prompt,
    ...(passage ? { passage } : {}),
    options,
    answer,
    ...(hint ? { hint } : {}),
    ...(explanation ? { explanation } : {}),
  };
}

export function isCorrection(entry: ClaudeMistake) {
  return !entry.k || entry.k === 'style';
}

/** Keep the exact punctuation, spelling and spacing on each side, including separate edits. */
export function diffWords(before: string, after: string) {
  const tokens = (s: string) =>
    s.match(/[\p{L}\p{N}\p{M}]+(?:['’][\p{L}\p{N}\p{M}]+)*|\s+|./gu) ?? [];
  const a = tokens(before);
  const b = tokens(after);
  // Inputs are bounded to 300 characters by the connector. Prefer matching words to spaces.
  const score = (token: string) => (/^\s+$/.test(token) ? 1 : 4);
  const matrix = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      matrix[i][j] =
        a[i] === b[j]
          ? matrix[i + 1][j + 1] + score(a[i])
          : Math.max(matrix[i + 1][j], matrix[i][j + 1]);
    }
  }
  const spans: { kind: 'same' | 'old' | 'new'; text: string; offset: number }[] = [];
  let i = 0,
    j = 0;
  while (i < a.length || j < b.length) {
    const kind =
      a[i] === b[j]
        ? 'same'
        : j === b.length || (i < a.length && matrix[i + 1][j] >= matrix[i][j + 1])
          ? 'old'
          : 'new';
    const offset = i + j;
    const text = kind === 'new' ? b[j++] : a[i++];
    if (kind === 'same') j++;
    const last = spans[spans.length - 1];
    if (last && last.kind === kind) last.text += text;
    else spans.push({ kind, text, offset });
  }
  return spans;
}

/** Older clients sent only the two sentences. Test recall of the revision without inventing
 * another sentence or asserting that a stylistic alternative is grammatically incorrect. */
export function questionFor(entry: ClaudeMistake, prompt: string): PracticeQuestion | undefined {
  if (entry.quiz) return entry.quiz;
  if (!entry.w || !entry.c || entry.w === entry.c) return;
  let hash = 0;
  for (const char of entry.id) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  const answer = hash & 1;
  return {
    prompt,
    options: answer ? [entry.w, entry.c] : [entry.c, entry.w],
    answer,
    explanation: entry.n,
  };
}

/** One structured MCP call is one message. Unrelated legacy entries stay separate. */
export function correctionGroups(log: ClaudeMistake[]) {
  const groups = new Map<string, ClaudeMistake[]>();
  for (const entry of log) {
    if (!isCorrection(entry)) continue;
    const id = entry.group || entry.id;
    const group = groups.get(id);
    if (group) group.push(entry);
    else groups.set(id, [entry]);
  }
  return [...groups]
    .map(([id, entries]) => ({
      id,
      entries: entries.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
      t: entries[0].t,
    }))
    .sort((a, b) => b.t - a.t);
}
