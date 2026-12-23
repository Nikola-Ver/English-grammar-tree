import { type PointerEvent, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Variant } from '../../data/lessons';
import { shuffle } from '../../practice/rng';
import { Formula, Glyph, Hear } from './StudioTools';
import { insertion, matches, moveTile } from './tiles';

type Drag = { id: number; x: number; y: number; to: number | null };
type Props = { variant: Variant; onPass: () => void; onNext?: () => void; nextLabel?: string };

function mixed(words: string[]) {
  const ids = shuffle(words.map((_, i) => i));
  if (matches(ids, words)) return [...ids.slice(1), ids[0]];
  return ids;
}

export function BuildSentence(props: Props) {
  const { t } = useTranslation();
  const [phrases, setPhrases] = useState(false);
  const { variant } = props;
  return (
    <>
      <div className="gs-row">
        <div className="gs-switch">
          {['words', 'phrases'].map((key, i) => (
            <button key={key} aria-pressed={phrases === !!i} onClick={() => setPhrases(!!i)}>
              {t(`studio.${key}`)}
            </button>
          ))}
        </div>
        <Hear sentence={variant.parts.join(' ')} />
      </div>
      <Board {...props} key={String(phrases)} phrases={phrases} />
    </>
  );
}

function Board({ variant, onNext, nextLabel, onPass, phrases }: Props & { phrases: boolean }) {
  const { t } = useTranslation();
  const tiles = variant.parts.flatMap((part, group) =>
    (phrases ? [part] : part.split(' ')).map((word) => ({ word, group })),
  );
  const words = tiles.map((x) => x.word);
  const [order, setOrder] = useState(() => mixed(words));
  const [history, setHistory] = useState<number[][]>([[]]);
  const [hint, setHint] = useState(false);
  const [checked, setChecked] = useState(false);
  const [drag, setDrag] = useState<Drag | null>(null);
  const origin = useRef<{ x: number; y: number; id: number; pointer: number } | null>(null);
  const ignoreClick = useRef(false);
  const board = useRef<HTMLFieldSetElement>(null);
  const bank = useRef<HTMLFieldSetElement>(null);
  const line = history[history.length - 1];
  const right = matches(line, words);
  const firstError = line.findIndex((k, i) => words[k] !== words[i]);

  function edit(next: number[]) {
    if (next.join() === line.join()) return;
    setHistory((h) => [...h.slice(-49), next]);
    setChecked(false);
  }
  function target(x: number, y: number, id: number) {
    for (const zone of [board.current, bank.current]) {
      if (!zone) continue;
      const r = zone.getBoundingClientRect();
      if (x < r.left - 4 || x > r.right + 4 || y < r.top - 5 || y > r.bottom + 5) continue;
      if (zone === bank.current) return -1;
      const boxes = Array.from(zone.querySelectorAll('button'))
        .filter((b) => Number(b.dataset.tile) !== id)
        .map((b) => b.getBoundingClientRect());
      return insertion(boxes, x, y);
    }
    return null;
  }
  function cancel() {
    origin.current = null;
    setDrag(null);
  }
  function move(e: PointerEvent) {
    const start = origin.current;
    if (!start || start.pointer !== e.pointerId) return;
    const x = e.clientX,
      y = e.clientY;
    if (!ignoreClick.current && Math.hypot(x - start.x, y - start.y) < 5) return;
    ignoreClick.current = true;
    setDrag({ id: start.id, x, y, to: target(x, y, start.id) });
  }
  function drop(e: PointerEvent) {
    const start = origin.current;
    if (!start || start.pointer !== e.pointerId) return;
    if (ignoreClick.current) {
      const to = target(e.clientX, e.clientY, start.id);
      if (to != null) edit(moveTile(line, start.id, to));
    }
    cancel();
  }
  function tile(id: number, i: number, inLine: boolean) {
    const item = tiles[id];
    const remaining = line.filter((k) => k !== drag?.id);
    const marker =
      drag && inLine && drag.id !== id && drag.to != null && drag.to >= 0
        ? remaining[drag.to] === id
          ? 'before'
          : drag.to === remaining.length && remaining[remaining.length - 1] === id
            ? 'after'
            : ''
        : '';
    return (
      <button
        className="gs-tile"
        key={id}
        data-tile={id}
        data-tone={item.group % 5}
        data-marker={marker}
        data-lifted={drag?.id === id}
        aria-label={`${item.word} · ${inLine ? i + 1 : t('studio.add')}`}
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary) return;
          ignoreClick.current = false;
          origin.current = { x: e.clientX, y: e.clientY, id, pointer: e.pointerId };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={move}
        onPointerUp={drop}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
        onClick={(e) => {
          if (e.detail && ignoreClick.current) return;
          edit(moveTile(line, id, inLine ? -1 : line.length));
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            cancel();
            return;
          }
          if (!inLine) return;
          const to: Record<string, number> = {
            ArrowLeft: i - 1,
            ArrowRight: i + 1,
            Home: 0,
            End: line.length - 1,
          };
          if (e.key in to) {
            e.preventDefault();
            edit(moveTile(line, id, Math.max(0, to[e.key])));
          }
        }}
      >
        <i aria-hidden="true" />
        {item.word}
      </button>
    );
  }
  return (
    <>
      <p className="gs-muted">{t('studio.drag')}</p>
      {hint && <Formula variant={variant} />}
      <fieldset
        className="gs-zone"
        ref={board}
        data-ready={drag?.to != null && drag.to >= 0}
        aria-label={t('studio.sentence')}
        aria-live="polite"
      >
        {line.length ? line.map((id, i) => tile(id, i, true)) : <span>{t('studio.drop')}</span>}
      </fieldset>
      <fieldset
        className="gs-zone gs-bank"
        ref={bank}
        aria-label={t('studio.bank')}
        data-ready={drag?.to === -1}
      >
        {order.filter((id) => !line.includes(id)).map((id, i) => tile(id, i, false))}
        {line.length === words.length && <span>{t('studio.allPlaced')}</span>}
      </fieldset>
      {drag && (
        <span className="gs-ghost" style={{ left: drag.x, top: drag.y }}>
          {words[drag.id]}
        </span>
      )}
      <div className="gs-row">
        <div className="gs-group">
          <button className="gs-soft" aria-pressed={hint} onClick={() => setHint(!hint)}>
            <Glyph name="hint" />
            {t('studio.formula')}
          </button>
          <button
            className="gs-soft"
            disabled={history.length <= 1}
            onClick={() => {
              setHistory((h) => h.slice(0, -1));
              setChecked(false);
            }}
          >
            <Glyph name="back" />
            {t('studio.undo')}
          </button>
          <button className="gs-soft" disabled={!line.length} onClick={() => edit([])}>
            {t('studio.clear')}
          </button>
          <button
            className="gs-soft"
            disabled={line.length >= words.length - 1}
            onClick={() => setOrder(mixed(words))}
          >
            {t('studio.shuffle')}
          </button>
        </div>
        {checked && right ? (
          <button className="gs-action" hidden={!onNext} onClick={onNext}>
            {nextLabel}
            <Glyph name="next" />
          </button>
        ) : (
          <button
            className="gs-action"
            disabled={line.length !== words.length}
            onClick={() => {
              setChecked(true);
              if (right) onPass();
            }}
          >
            {t('studio.check')}
          </button>
        )}
      </div>
      {checked && (
        <div role="status" className={right ? 'gs-success' : 'gs-warning'}>
          {right ? (
            <>
              <strong>{t('studio.correct')}</strong> {variant.why}
            </>
          ) : (
            t('studio.tryPosition', {
              number: firstError + 1,
              role: variant.roles[tiles[firstError].group],
            })
          )}
        </div>
      )}
    </>
  );
}
