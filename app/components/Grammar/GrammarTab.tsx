import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthSync } from '../../context/AuthSyncContext';
import { activityByRule, experiments } from '../../data/experiments';
import { DATA } from '../../data/grammar';
import { lessons } from '../../data/lessons';
import type { DoneMap } from '../../hooks/useProgress';
import {
  getRuleContentBundle,
  localizeGrammarLevels,
  normalizeUiLang,
} from '../../i18n/localizeRules';
import { IconShare } from '../../icons';
import { copyToClipboard } from '../../utils/clipboard';
import { buildRuleUrl } from '../../utils/deepLink';
import {
  buildCategoryTestPrompt,
  buildGlobalTestPrompt,
  buildRulePrompt,
} from '../../utils/prompts';
import { usePractice } from '../Practice/PracticeProvider';
import { BuildSentence } from './BuildSentence';
import { Apply, DeepDive, LessonPage, NuanceCheck, Pitfalls } from './Lessons';
import { Copy, Glyph } from './StudioTools';
import {
  type Activity,
  clearMilestones,
  score as countSteps,
  nextStep,
  readProgress,
  type Step,
  steps,
} from './studioProgress';
import './Studio.css';

const Experiment = lazy(() => import('./experiments/Experiment'));

interface Props {
  done: DoneMap;
  onToggleRule: (id: string) => void;
  onReset: () => void;
  targetRuleId?: string | null;
}
type Page = 'lesson' | 'explore' | 'deep' | 'pitfalls' | 'practice';
type Filter = 'all' | 'experiments' | 'saved' | 'started' | 'complete' | 'review' | 'known';

export function GrammarTab({ done, onToggleRule, onReset, targetRuleId }: Props) {
  const { t, i18n } = useTranslation();
  const { mastery, start } = usePractice();
  const { user } = useAuthSync();
  const lang = normalizeUiLang(i18n.language);
  const levels = useMemo(
    () => localizeGrammarLevels(DATA, getRuleContentBundle(i18n), t, lang),
    [i18n, t, lang],
  );
  const all = useMemo(
    () =>
      levels.flatMap((level) =>
        level.categories.flatMap((category) =>
          category.rules.map((rule) => ({ level, category, rule })),
        ),
      ),
    [levels],
  );
  const storageKey = `grammar_studio_v1:${user?.uid ?? 'guest'}`;
  const [saved] = useState(() => readProgress(storageKey));
  const [progress, setProgress] = useState(saved.items);
  const [current, select] = useState(
    () => targetRuleId ?? saved.last ?? all.find((x) => !done[x.rule.id])?.rule.id,
  );
  const index = Math.max(
    0,
    all.findIndex((entry) => entry.rule.id === current),
  );
  const { rule, level, category } = all[index];
  const { id } = rule;
  const item = progress[id] ?? {};
  const m = mastery?.get(id);
  const [page, setPage] = useState<Page>(
    targetRuleId && location.hash.includes('~') ? 'deep' : 'lesson',
  );
  const [side, setSide] = useState(0);
  const [step, setStep] = useState<Step>(() => nextStep(item));
  const [ru, setRu] = useState(false);
  const [explored, setExplored] = useState(false);
  const experiment = activityByRule[id];
  const toggleHint = () => setRu((prev) => !prev);
  const [overview, setOverview] = useState(false);
  const [levelId, setLevelId] = useState('');
  const [query, search] = useState('');
  const [filter, filterBy] = useState<Filter>('all');
  const [copied, setCopied] = useState(false);
  const [reset, confirmReset] = useState(false);
  const header = useRef<HTMLDivElement>(null);
  const [revision, restart] = useState(0);
  const testNeeded = !!m && m.total >= 3 && m.stage < 3 && !done[id];
  const label = (key: string) => t(`studio.${key}`);
  const score = (key: string) => countSteps(progress[key]);
  const due = (key: string) => {
    const entry = mastery?.get(key);
    return !!entry && (entry.dueCount > 0 || !!entry.shaky);
  };
  const known = all.filter((x) => done[x.rule.id]);
  const complete = all.filter((x) => score(x.rule.id) === steps.length).length;
  const reviews = all.filter((x) => due(x.rule.id)).length;
  const filters: Filter[] = [
    'all',
    'experiments',
    'saved',
    'started',
    'complete',
    'review',
    'known',
  ];
  const visible = !overview
    ? []
    : all.filter(({ rule: r, level: l, category: c }) => {
        const scene = activityByRule[r.id];
        if (levelId && levelId !== l.id) return false;
        if (
          query.trim() &&
          ![
            r.id,
            l.name,
            c.name,
            r.text,
            r.note,
            scene && experiments[scene][0],
            lessons[r.id].memory,
            ...lessons[r.id].variants.map((v) => v.parts.join(' ')),
          ]
            .join(' ')
            .toLowerCase()
            .includes(query.trim().toLowerCase())
        )
          return false;
        switch (filter) {
          case 'experiments':
            return !!activityByRule[r.id];
          case 'saved':
            return progress[r.id]?.saved;
          case 'started':
            return score(r.id) > 0 && score(r.id) < steps.length;
          case 'complete':
            return score(r.id) === steps.length;
          case 'review':
            return due(r.id);
          case 'known':
            return done[r.id];
          default:
            return true;
        }
      });
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ last: id, items: progress }));
    } catch {
      /* In-memory fallback. */
    }
  }, [storageKey, id, progress]);
  useEffect(() => {
    if (!reset) return;
    const timer = setTimeout(() => confirmReset(false), 5000);
    return () => clearTimeout(timer);
  }, [reset]);
  function update(patch: Activity) {
    setProgress((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
  }
  function scroll() {
    if (header.current && header.current.getBoundingClientRect().top < 0)
      header.current.scrollIntoView({ block: 'start' });
  }
  function openRule(key: string, scene = false) {
    if (key !== id) {
      select(key);
      setSide(0);
      setPage('lesson');
      setStep(nextStep(progress[key]));
      setExplored(false);
      setCopied(false);
    }
    if (scene && activityByRule[key]) {
      setExplored(true);
      setPage('explore');
    }
    if (location.hash.startsWith('#rule-') && key !== id)
      history.replaceState(null, '', buildRuleUrl(key, undefined, lang));
    setOverview(false);
    confirmReset(false);
    scroll();
  }
  function browse(mode?: Filter) {
    setOverview(true);
    if (mode) {
      filterBy(mode);
      setLevelId('');
      search('');
    }
    scroll();
  }
  function navigate(to: Page) {
    if (to === 'practice') setStep(nextStep(item));
    if (to === 'explore') setExplored(true);
    setPage(to);
    scroll();
  }
  function practise(action: Step) {
    setStep(action);
    setPage('practice');
    scroll();
  }
  function resetProgress() {
    if (!reset) {
      confirmReset(true);
      return;
    }
    onReset();
    setProgress(clearMilestones);
    setStep('apply');
    confirmReset(false);
    restart((n) => n + 1);
  }
  function stage(key: string) {
    const entry = mastery?.get(key);
    if (!entry) return null;
    const s = entry.stage;
    if (!s && !done[key] && !entry.shaky && score(key)) {
      return (
        <span className="gs-stage">
          {score(key) === steps.length ? '✓ ' : '◐ '}
          {label(score(key) === steps.length ? 'complete' : 'started')} · {label('untested')}
        </span>
      );
    }
    return (
      <span className="gs-stage" title={entry.shaky ? t('practice.claude.shakyHint') : undefined}>
        {t(`practice.stage.icon${s}`)}{' '}
        {done[key] && s < 3 ? t('practice.stage.nameClaimed') : t(`practice.stage.name${s}`)}
        {entry.shaky
          ? ` · ${t('practice.stage.shaky')}`
          : entry.wilting
            ? ` · ${t('practice.stage.wilting')}`
            : ''}
      </span>
    );
  }
  const tabs: Page[] = experiment
    ? ['lesson', 'explore', 'deep', 'pitfalls', 'practice']
    : ['lesson', 'deep', 'pitfalls', 'practice'];
  const remaining = steps.find((k) => k !== step && !item[k]);
  const next = remaining && item[step] ? () => practise(remaining) : undefined;
  const milestones = (practice: boolean) => (
    <fieldset className="gs-milestones" aria-label={label('progress')}>
      {steps.map((key, i) => (
        <button
          key={key}
          data-passed={!!item[key]}
          aria-current={practice && step === key ? 'step' : undefined}
          onClick={() => practise(key)}
        >
          <b>{item[key] ? '✓' : i + 1}</b>
          <span>
            {label(`${key}Level`)}
            <small>{label(`${key}Task`)}</small>
          </span>
        </button>
      ))}
    </fieldset>
  );
  const progressButton = (
    <button className="gs-progress" onClick={() => browse('all')}>
      <span>
        {label('progress')}{' '}
        <b>
          {complete} / {all.length}
        </b>
      </span>
      <progress aria-hidden="true" max={all.length} value={complete} />
    </button>
  );
  const actions = (
    <div className="gs-group">
      {m && m.total > 0 && (
        <button className="gs-action" onClick={() => start({ type: 'rule', ruleId: id })}>
          {t('rule.practice')}
        </button>
      )}
      <button
        className="gs-soft"
        disabled={!m}
        onClick={() => (testNeeded ? start({ type: 'testout', ruleId: id }) : onToggleRule(id))}
      >
        {done[id] ? '✓ ' : ''}
        {label(done[id] ? 'unmark' : testNeeded ? 'test' : 'mark')}
      </button>
    </div>
  );
  return (
    <div id="pane-grammar" className="tab-pane active" ref={header}>
      <div className="gs">
        <div className="gs-row gs-top">
          {overview ? (
            <button className="gs-soft" onClick={() => openRule(id)}>
              <Glyph name="prev" />
              {label('back')}
            </button>
          ) : (
            <button className="gs-soft" onClick={() => browse()}>
              <Glyph name="grid" />
              {label('library')}
            </button>
          )}
          <div className="gs-group">
            {reviews > 0 && (
              <button className="gs-due" onClick={() => browse('review')}>
                {label('review')} · {reviews}
              </button>
            )}
            {overview ? (
              <b>
                {label('complete')} · {complete} / {all.length}
              </b>
            ) : (
              progressButton
            )}
          </div>
        </div>
        {overview && (
          <div className="gs-pad">
            <div className="gs-row">
              <h2>{label('progress')}</h2>
              <strong>
                {label('known')} · {known.length}/{all.length}
              </strong>
            </div>
            <p className="gs-muted">{label('how')}</p>
            <div className="gs-totals">
              {steps.map((key) => {
                const n = all.filter((x) => progress[x.rule.id]?.[key]).length;
                return (
                  <div key={key}>
                    <div className="gs-row">
                      <strong>{label(`${key}Level`)}</strong>
                      <b>
                        {n}/{all.length}
                      </b>
                    </div>
                    <progress aria-label={label(`${key}Level`)} value={n} max={all.length} />
                  </div>
                );
              })}
            </div>
            <div className="gs-levels">
              {levels.map((l) => {
                const entries = all.filter((x) => x.level === l);
                const n = entries.filter((x) => score(x.rule.id) === steps.length).length;
                return (
                  <button
                    key={l.id}
                    aria-pressed={l.id === levelId}
                    onClick={() => setLevelId(levelId === l.id ? '' : l.id)}
                  >
                    <b>{l.id}</b>
                    <progress aria-hidden="true" value={n} max={entries.length} />
                    <small>
                      {n}/{entries.length}
                    </small>
                  </button>
                );
              })}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => search(e.target.value)}
              aria-label={t('grammar.search')}
              placeholder={t('grammar.searchPlaceholder')}
            />
            <div className="gs-group">
              {filters.map((key) => (
                <button
                  key={key}
                  className="gs-soft"
                  aria-pressed={filter === key}
                  onClick={() => filterBy(key)}
                >
                  {label(key)}
                  {key === 'experiments' && ` · ${Object.keys(activityByRule).length}`}
                </button>
              ))}
            </div>
            <div>
              {visible.map((row, i) => {
                const key = row.rule.id;
                const activity = activityByRule[key];
                return (
                  <div key={key}>
                    {row.category !== visible[i - 1]?.category && (
                      <div className="gs-row gs-category">
                        <h4>
                          {row.level.id} · {row.category.name}
                        </h4>
                        <Copy
                          text={buildCategoryTestPrompt(lang, row.level, row.category)}
                          label={t('rule.testCategory')}
                        />
                      </div>
                    )}
                    <button
                      className="gs-entry"
                      onClick={() => openRule(key, filter === 'experiments')}
                      aria-current={key === id ? 'true' : undefined}
                    >
                      <div>
                        <strong>
                          {progress[key]?.saved && <Glyph name="save" />} {row.rule.text}
                        </strong>
                        {activity && (
                          <span className="gs-scene-label">
                            <Glyph name="play" />
                            {experiments[activity][0]}
                          </span>
                        )}
                        {stage(key)}
                      </div>
                      <b>{score(key) === steps.length ? '✓' : `${score(key)}/${steps.length}`}</b>
                      <Glyph name="right" />
                    </button>
                  </div>
                );
              })}
              {!visible.length && <p role="status">{t('grammar.noResults')}</p>}
            </div>
            <div className="gs-row">
              {known.length > 0 && (
                <Copy text={buildGlobalTestPrompt(lang, known)} label={t('grammar.testLearned')} />
              )}
              <button className="gs-soft" onClick={resetProgress}>
                {reset ? t('grammar.resetConfirmHint') : t('grammar.resetProgress')}
              </button>
              {reset && (
                <div className="gs-warning" role="alert">
                  {label('reset')}{' '}
                  <button className="gs-soft" onClick={() => confirmReset(false)}>
                    {t('account.cancel')}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
        <div hidden={overview} key={`${id}-${revision}`} id={`ri-${id}`}>
          <div className="gs-heading">
            <div className="gs-group">
              <b className="gs-level">{level.id}</b>
              <span>{category.name}</span>
              <small>
                {index + 1} / {all.length}
              </small>
            </div>
            <div className="gs-group">
              <button
                className="gs-round"
                aria-pressed={!!item.saved}
                aria-label={label('bookmark')}
                title={label('bookmark')}
                onClick={() => update({ saved: !item.saved })}
              >
                <Glyph name="save" />
              </button>
              <button
                className="gs-round"
                aria-label={t('rule.copyLinkTitle')}
                title={t('rule.copyLinkTitle')}
                onClick={async () => {
                  await copyToClipboard(buildRuleUrl(id, undefined, lang));
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
              >
                {copied ? <Glyph name="ok" /> : <IconShare size={15} />}
              </button>
              <button
                className="gs-round"
                aria-label={label('previous')}
                disabled={!index}
                onClick={() => openRule(all[index - 1].rule.id)}
              >
                <Glyph name="left" />
              </button>
              <button
                className="gs-round"
                aria-label={label('next')}
                disabled={index === all.length - 1}
                onClick={() => openRule(all[index + 1].rule.id)}
              >
                <Glyph name="right" />
              </button>
            </div>
            <h2>{rule.text}</h2>
          </div>
          <div className="gs-row gs-tabs" data-explore={!!experiment}>
            <div>
              {tabs.map((key) => (
                <button key={key} aria-pressed={key === page} onClick={() => navigate(key)}>
                  {label(key)}
                  {key === 'practice' && (
                    <small>
                      {score(id)}/{steps.length}
                    </small>
                  )}
                </button>
              ))}
            </div>
            {stage(id)}
          </div>
          {page === 'lesson' && (
            <LessonPage
              id={id}
              side={side}
              setSide={setSide}
              build={() => practise('build')}
              experiment={
                experiment && (
                  <button className="gs-open-scene" onClick={() => navigate('explore')}>
                    <Glyph name="play" />
                    <span lang="en">{experiments[experiment][0]}</span>
                    <Glyph name="next" />
                  </button>
                )
              }
            />
          )}
          {experiment && explored && (
            <div hidden={page !== 'explore'}>
              <Suspense fallback={<div className="gs-pad">{t('common.loading')}</div>}>
                <Experiment
                  id={id}
                  kind={experiment}
                  ru={ru}
                  toggle={toggleHint}
                  tryExample={() => practise('nuance')}
                />
              </Suspense>
            </div>
          )}
          {page === 'deep' && (
            <>
              <DeepDive rule={rule} side={side} />
              {category.rules.length > 1 && (
                <div className="gs-links">
                  <h4>{category.name}</h4>
                  <div className="gs-group">
                    {category.rules
                      .filter((r) => r.id !== id)
                      .map((r) => (
                        <button className="gs-soft" key={r.id} onClick={() => openRule(r.id)}>
                          {r.text}
                          <Glyph name="right" />
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </>
          )}
          {page === 'pitfalls' && <Pitfalls rule={rule} practise={() => practise('apply')} />}
          <div hidden={page !== 'practice'} className="gs-pad gs-work">
            {milestones(true)}
            <div className="gs-row">
              <h3>{label(`${step}Task`)}</h3>
              {step === 'build' && <b>{lessons[id].variants[side].title}</b>}
              {step === 'nuance' && experiment && (
                <button className="gs-soft" onClick={() => navigate('explore')}>
                  <Glyph name="prev" />
                  {label('backScene')}
                </button>
              )}
            </div>
            <div hidden={step !== 'build'} className="gs-exercise">
              <BuildSentence
                key={side}
                variant={lessons[id].variants[side]}
                onPass={() => update({ build: true })}
                onNext={next}
                nextLabel={remaining && label(remaining)}
              />
            </div>
            <div hidden={step !== 'apply'}>
              <Apply id={id} onPass={() => update({ apply: true })} />
            </div>
            <div hidden={step !== 'nuance'}>
              <NuanceCheck
                id={id}
                ru={ru}
                toggle={toggleHint}
                onPass={() => update({ nuance: true })}
              />
            </div>
            {step !== 'build' && next && remaining && (
              <div className="gs-group">
                <button className="gs-action" onClick={next}>
                  {label(remaining)}
                  <Glyph name="next" />
                </button>
              </div>
            )}
            {score(id) === steps.length && (
              <div role="status" className="gs-success">
                {label('completed')}
              </div>
            )}
          </div>
          {page !== 'practice' && <div className="gs-rail">{milestones(false)}</div>}
          <div className="gs-row gs-foot">
            <button className="gs-soft" onClick={() => browse()}>
              <Glyph name="grid" />
              {label('library')}
            </button>
            <button
              className="gs-soft"
              onClick={() =>
                index === all.length - 1 ? browse() : openRule(all[index + 1].rule.id)
              }
            >
              {label(index === all.length - 1 ? 'progress' : 'next')}
              <Glyph name="next" />
            </button>
          </div>
          <div className="gs-row gs-tools">
            {actions}
            <div className="gs-group">
              <Copy label={t('rule.test')} text={buildRulePrompt(lang, rule, level, category)} />
              <Copy
                label={t('rule.testCategory')}
                text={buildCategoryTestPrompt(lang, level, category)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
