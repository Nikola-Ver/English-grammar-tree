export function moveTile(line: number[], id: number, to: number) {
  const next = line.filter((k) => k !== id);
  if (to >= 0) next.splice(to, 0, id);
  return next;
}

export function matches(line: number[], words: string[]) {
  return line.length === words.length && line.every((k, i) => words[k] === words[i]);
}

type Box = Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>;

// Work in insertion slots in the remaining line, excluding the lifted tile.
// Nearest row first so wrapped sentences and drops after a short row work.
export function insertion(boxes: Box[], x: number, y: number) {
  let nearest = Infinity;
  let slot = 0;
  for (const [i, b] of boxes.entries()) {
    const dy = Math.abs(y - (b.top + b.bottom) / 2);
    if (dy < nearest - 1) {
      nearest = dy;
      slot = i;
    }
    if (dy <= nearest + 1 && x > (b.left + b.right) / 2) slot = i + 1;
  }
  return slot;
}
