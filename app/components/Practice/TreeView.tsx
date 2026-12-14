import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { DoneMap } from '../../hooks/useProgress';
import type { PracticeIndex } from '../../practice/items';
import type { RuleMastery } from '../../practice/srs';
import { branchView, buildTreeLayout } from '../../practice/treeLayout';
import { createTreeScene, loadTreeAssets, type RuleLook, type TreeScene } from './treeScene';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const lightHours = { auto: null, day: 12, sunset: 19, night: 0, sunrise: 7 };
type Light = keyof typeof lightHours;
function preferredLight(): Light {
  try {
    const light = localStorage.getItem('tree-light');
    if (light && Object.keys(lightHours).includes(light)) return light as Light;
  } catch {
    /* Storage unavailable */
  }
  return 'auto';
}

interface Props {
  index: PracticeIndex;
  mastery: Map<string, RuleMastery>;
  done: DoneMap;
  bosses: Record<string, { best: number; passedAt?: number }>;
  selected: string | null;
  onSelect: (ruleId: string | null) => void;
  ruleTitle: (id: string) => string;
}

/**
 * The learner's grammar tree: an oak with a limb per CEFR level. Every rule owns a few
 * twigs, bare until the rule is practised, then in leaf, in blossom and finally bearing an apple.
 */
export function TreeView({ index, mastery, done, bosses, selected, onSelect, ruleTitle }: Props) {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<TreeScene | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [light, setLight] = useState(preferredLight);
  const [focus, setFocus] = useState(-1);
  const [hover, setHover] = useState(-1);

  // rules in tree order: level by level, in curriculum order along each limb
  const ruleIds = useMemo(
    () =>
      LEVELS.map((lvl) => index.grammarOrder.filter((id) => index.rules.get(id)?.levelId === lvl)),
    [index],
  );
  const flat = useMemo(() => ruleIds.flat(), [ruleIds]);
  const layout = useMemo(() => buildTreeLayout(ruleIds.map((ids) => ids.length)), [ruleIds]);

  const view = useMemo(() => branchView(layout.byLimb[focus] ?? []), [layout, focus]);
  function pointAt(rule: number) {
    setHover(rule);
    sceneRef.current?.setHover(rule);
  }
  function zoomTo(l: number) {
    pointAt(-1);
    setFocus(l);
    const ids = ruleIds[l] ?? [];
    onSelect(
      ids.find((id) => mastery.get(id)?.shaky) ??
        ids.find((id) => mastery.get(id)?.wilting) ??
        ids[0] ??
        null,
    );
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let scene: TreeScene | null = null;
    let cancelled = false;
    let onScreen = true;
    const sync = () => scene?.setRunning(onScreen && !document.hidden);
    const observer = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
      sync();
    });
    observer.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    loadTreeAssets()
      .then((assets) => {
        if (cancelled) return;
        scene = createTreeScene(canvas, assets, layout, {
          reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        });
        sceneRef.current = scene;
        setReady(true);
        sync();
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      scene?.destroy();
      sceneRef.current = null;
      setReady(false);
    };
  }, [layout]);

  const labels = useMemo(
    () =>
      flat.map((id) => {
        const m = mastery.get(id);
        const stage = m?.stage ?? 0;
        const claimed = stage < 2 && !!done[id];
        const note = m?.shaky
          ? ` · ${t('practice.stage.shaky')}`
          : m?.wilting
            ? ` · ${t('practice.stage.wilting')}`
            : '';
        return `${ruleTitle(id)} — ${t(`practice.stage.name${claimed ? 'Claimed' : stage}`)}${note}`;
      }),
    [flat, mastery, done, ruleTitle, t],
  );

  useEffect(() => {
    if (!ready) return;
    const looks: RuleLook[] = flat.map((id) => {
      const m = mastery.get(id);
      const stage = m?.stage ?? 0;
      // a rule ticked as known without practice shows its first leaves
      return {
        stage: stage < 1 && done[id] ? 1 : stage,
        wilting: !!m?.wilting,
        shaky: !!m?.shaky,
      };
    });
    sceneRef.current?.setState(looks);
  }, [ready, flat, mastery, done]);

  useEffect(() => {
    if (!ready) return;
    sceneRef.current?.setLight(lightHours[light]);
    sceneRef.current?.setFocus(focus);
  }, [ready, light, focus]);

  useEffect(() => {
    if (ready) sceneRef.current?.setSelected(selected ? flat.indexOf(selected) : -1);
  }, [ready, selected, flat]);

  const ruleAt = (e: { clientX: number; clientY: number }) =>
    sceneRef.current?.ruleAt(e.clientX, e.clientY) ?? -1;

  return (
    <div className="pr-tree-wrap">
      <div className="pr-landscape">
        <canvas
          ref={canvasRef}
          className="pr-tree"
          style={{ transform: `translate(${view.x}%,${view.y}%) scale(${view.zoom})` }}
          role="img"
          aria-label={t('practice.tree.aria')}
          onPointerMove={(e) => {
            const rule = e.pointerType === 'touch' ? -1 : ruleAt(e);
            pointAt(rule);
            e.currentTarget.style.cursor = rule >= 0 ? 'pointer' : 'default';
          }}
          onPointerLeave={() => pointAt(-1)}
          onClick={(e) => {
            const rule = ruleAt(e);
            if (rule >= 0 && flat[rule]) onSelect(flat[rule]);
          }}
        />
        {ready &&
          focus < 0 &&
          LEVELS.map((name, l) => {
            const ids = ruleIds[l];
            const count = ids.filter(
              (id) => (mastery.get(id)?.stage ?? 0) >= 3 && !mastery.get(id)?.shaky,
            ).length;
            const alert = ids.some((id) => mastery.get(id)?.shaky);
            const crowned = !!bosses[name]?.passedAt;
            return (
              <button
                type="button"
                className={`pr-branch limb-${l}`}
                key={name}
                aria-label={`${name} · ${t('practice.tree.meta', { mastered: count, total: ids.length })}${alert ? ` · ${t('practice.stage.shaky')}` : ''}`}
                style={
                  {
                    '--branch': count === ids.length ? '#ffda79' : `var(--${name.toLowerCase()})`,
                    '--growth': `${(100 * count) / ids.length}%`,
                  } as CSSProperties
                }
                onClick={() => zoomTo(l)}
              >
                <strong>{name}</strong>
                <span>
                  {count}/{ids.length}
                </span>
                {crowned ? <i>👑</i> : alert ? <i className="pr-alert">!</i> : null}
              </button>
            );
          })}
        {ready && focus >= 0 && (
          <button className="pr-overview" type="button" onClick={() => zoomTo(-1)}>
            ← {t('review.overview')}
          </button>
        )}
        {hover >= 0 && <div className="pr-tree-tooltip">{ruleTitle(flat[hover])}</div>}
        {!ready && (
          <div className="pr-tree-loading pr-tree-cover">
            {failed ? t('practice.tree.failed') : t('common.loading')}
          </div>
        )}
      </div>
      <div className="pr-tree-tools">
        <select
          aria-label={t('review.branch')}
          value={focus}
          onChange={(e) => zoomTo(Number(e.target.value))}
        >
          <option value={-1}>{t('review.overview')}</option>
          {LEVELS.map((level, l) => (
            <option value={l} key={level}>
              {level} · {ruleIds[l].length}
            </option>
          ))}
        </select>
        {focus >= 0 && (
          <select
            className="pr-tree-rules"
            aria-label={t('practice.openRule')}
            value={selected ?? ''}
            onChange={(e) => onSelect(e.target.value || null)}
          >
            <option value="">{t('practice.openRule')}</option>
            {ruleIds[focus].map((id) => (
              <option key={id} value={id}>
                {ruleTitle(id)}
              </option>
            ))}
          </select>
        )}
        <select
          aria-label={t('review.light')}
          value={light}
          onChange={(e) => {
            const value = e.target.value as Light;
            setLight(value);
            try {
              localStorage.setItem('tree-light', value);
            } catch {
              /* Storage unavailable */
            }
          }}
        >
          {Object.keys(lightHours).map((key) => (
            <option key={key} value={key}>
              {t(`review.${key}`)}
            </option>
          ))}
        </select>
      </div>
      {/* the same rules as buttons, for keyboards and screen readers */}
      <ul className="pr-tree-list">
        {flat.map((id, i) =>
          focus < 0 || ruleIds[focus].includes(id) ? (
            <li key={id}>
              <button
                type="button"
                onClick={() => onSelect(id)}
                onFocus={() => pointAt(i)}
                onBlur={() => pointAt(-1)}
              >
                {labels[i]}
              </button>
            </li>
          ) : null,
        )}
      </ul>
    </div>
  );
}
