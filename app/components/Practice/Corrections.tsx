import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthSync } from '../../context/AuthSyncContext';
import { IconTrash } from '../../icons';
import { type ClaudeMistake, isMistake, shakyRuleIds } from '../../practice/claude';
import {
  clearClaudeLog,
  deleteClaudeMistake,
  getClaudeLog,
  pullClaudeLog,
  subscribeClaudeLog,
} from '../../practice/claudeLog';
import { correctionGroups, diffWords, questionFor } from '../../practice/corrections';
import {
  canSpeak,
  hasLocalEnglishVoice,
  onVoicesChanged,
  speak,
  stopSpeaking,
} from '../../practice/speech';
import { dayNumber } from '../../practice/srs';
import { type PracticeState, recordAnswer, recordSessionEnd } from '../../practice/store';
import { usePractice } from './PracticeProvider';
import './Corrections.css';

interface Props {
  preferredRule: string | null;
  state: PracticeState;
  ruleTitle: (id: string) => string;
  onSignIn: () => void;
  onOpenRule: (id: string) => void;
}

const example: ClaudeMistake[] = [
  {
    id: 'sample1',
    example: true,
    r: 'a1_06',
    t: 0,
    at: 0,
    group: 'sample',
    label: 'A particular design',
    w: 'Please use layout we agreed on.',
    c: 'Please use the layout we agreed on.',
    n: 'Both of us know which layout you mean. Use “the” for that shared reference.',
    quiz: {
      prompt: 'You sent me one draft yesterday. Could you send me ___ same draft again?',
      options: ['a', 'the', 'no article'],
      answer: 1,
      hint: 'Think about which draft the speaker wants.',
      explanation: '“The same draft” refers to a specific draft both people can identify.',
    },
  },
  {
    id: 'sample2',
    example: true,
    r: 'a1_07',
    t: 0,
    at: 0,
    group: 'sample',
    label: 'A subject in general',
    w: 'It helps me study the English grammar.',
    c: 'It helps me study English grammar.',
    n: 'When you name an academic subject in general, leave out the article.',
    quiz: {
      prompt: 'I enjoy studying ___ music, especially ___ music of the 1920s.',
      options: ['the / the', 'no article / the', 'the / no article'],
      answer: 1,
      hint: 'The second gap refers to a particular period.',
      explanation:
        'Music is the subject. “The music of the 1920s” names a particular body of music.',
    },
  },
  {
    id: 'sample3',
    example: true,
    r: 'w_polite',
    k: 'style',
    t: 0,
    at: 0,
    group: 'sample',
    label: 'A softer request',
    w: 'Send me the link when it’s ready.',
    c: 'Could you send me the link when it’s ready?',
    n: 'Both versions work. A question makes the request sound a little less direct.',
    quiz: {
      passage:
        'I appreciate you’re busy. If you could send me the file before the meeting, that would be a great help.',
      prompt: 'What does the speaker want the listener to do?',
      options: [
        'Send the file before the meeting.',
        'Wait until the meeting is over.',
        'Postpone the meeting.',
      ],
      answer: 0,
      hint: 'Listen for the deadline after “if you could”.',
      explanation:
        '“If you could” softens the request. The speaker still needs the file before the meeting.',
    },
  },
];

function Comparison({ entry }: { entry: ClaudeMistake }) {
  const { t } = useTranslation();
  const spans = useMemo(() => diffWords(entry.w, entry.c), [entry.w, entry.c]);
  return (
    <div className="cr-diff">
      {(['old', 'new'] as const).map((side) => (
        <div className={`cr-line cr-${side}`} key={side}>
          <b aria-hidden="true">{side === 'old' ? '−' : '+'}</b>
          <div>
            <small>
              {t(
                side === 'old'
                  ? entry.example
                    ? 'review.illustration'
                    : 'review.original'
                  : entry.k === 'style'
                    ? 'review.optional'
                    : 'review.revision',
              )}
            </small>
            <div lang="en">
              {spans.map((s) =>
                s.kind === 'same' ? (
                  s.text
                ) : s.kind !== side ? null : side === 'old' ? (
                  <del key={s.offset}>{s.text}</del>
                ) : (
                  <ins key={s.offset}>{s.text}</ins>
                ),
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const tabs = ['edits', 'rewrite', 'practice'] as const;

function Review({
  entries,
  demo,
  state,
  preferredRule,
  ruleTitle,
  onOpenRule,
  remove,
  onPractise,
}: Props & {
  onPractise: () => void;
  entries: ClaudeMistake[];
  demo: boolean;
  remove: (id: string) => void;
}) {
  const { t } = useTranslation();
  const { start, mastery } = usePractice();
  const [tab, setTab] = useState<(typeof tabs)[number]>('edits');
  const [position, setPosition] = useState(() =>
    demo
      ? 0
      : Math.max(
          0,
          entries.findIndex((entry) => entry.r === preferredRule),
        ),
  );
  const localVoice = useSyncExternalStore(onVoicesChanged, hasLocalEnglishVoice);
  const audio = demo ? canSpeak() : localVoice;
  useEffect(() => stopSpeaking, []);
  const [compare, setCompare] = useState(false);
  const [attempts, setAttempts] = useState<number[][]>(() => entries.map(() => []));
  const [report, setReport] = useState(false);
  const [earned, setEarned] = useState(0);
  const questions = entries.map((e) => questionFor(e, t('review.recall')));
  const available = questions.flatMap((q, i) => (q ? [i] : []));
  const done = (i: number) => attempts[i].some((k) => k === questions[i]?.answer);
  const completed = available.filter(done).length;
  const first = available.filter((i) => attempts[i][0] === questions[i]?.answer).length;
  const current = entries[position];
  const q = questions[position];
  const history = attempts[position];
  const name = (m: ClaudeMistake) => m.label || ruleTitle(m.r);
  const switchTab = (next: typeof tab) => {
    stopSpeaking();
    if (next === 'practice' && !demo) onPractise();
    setTab(next);
    if (next === 'practice' && !q && available.length) setPosition(available[0]);
  };
  const practiceRule = mastery?.get(current.r)?.total ? (
    <button
      className="pr-btn small"
      type="button"
      onClick={() => start({ type: 'rule', ruleId: current.r })}
    >
      {t('review.train')}
    </button>
  ) : null;
  const select = (k: number) => {
    if (!q || done(position) || history.includes(k)) return;
    const correct = k === q.answer;
    const gained =
      !demo && !history.length ? recordAnswer(null, correct, { correctionId: current.id }) : 0;
    setEarned(earned + gained);
    setAttempts(attempts.map((list, i) => (i === position ? [...list, k] : list)));
    if (correct && completed + 1 === available.length && earned + gained > 0) {
      recordSessionEnd(
        'corrections',
        Math.round((100 * (first + Number(history.length === 0))) / available.length),
      );
    }
  };
  const next = () => {
    stopSpeaking();
    if (completed === available.length) {
      setReport(true);
      return;
    }
    const rest = available.filter((i) => !done(i));
    setPosition(rest.find((i) => i > position) ?? rest[0]);
  };
  const retry = () => {
    const allRight = first === available.length;
    const again = available.filter((i) => allRight || attempts[i][0] !== questions[i]?.answer);
    setAttempts(attempts.map((a, i) => (again.includes(i) ? [] : a)));
    setPosition(again[0]);
    setReport(false);
    setEarned(0);
  };
  const text = entries
    .map((m) => m.c)
    .filter(Boolean)
    .join(' ');
  return (
    <>
      <fieldset className="cr-tabs" aria-label={t('review.title')}>
        {tabs.map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={tab === key}
            disabled={key === 'rewrite' && !text}
            onClick={() => switchTab(key)}
          >
            {t(`review.${key}`)}
          </button>
        ))}
      </fieldset>
      {tab === 'edits' && (
        <>
          <div className="cr-row">
            {entries.length > 1 ? (
              <select
                aria-label={t('review.edits')}
                className="cr-select"
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
              >
                {entries.map((m, i) => (
                  <option value={i} key={m.id}>
                    {i + 1} · {name(m)}
                  </option>
                ))}
              </select>
            ) : (
              <strong>{name(current)}</strong>
            )}
            {!demo && (
              <button
                type="button"
                className="pr-btn ghost cr-icon"
                aria-label={t('practice.claude.remove')}
                onClick={() => remove(current.id)}
              >
                <IconTrash size={15} />
              </button>
            )}
          </div>
          <div aria-live="polite" className="cr-stack">
            {current.w && current.c ? (
              <Comparison entry={current} />
            ) : (
              <p className="cr-muted">{t('review.private')}</p>
            )}
            <div className="cr-note">
              <strong>{current.k === 'style' ? t('review.optional') : ruleTitle(current.r)}</strong>
              {current.n && <p>{current.n}</p>}
              {state.corrections[current.id] && (
                <small>
                  {t(state.corrections[current.id].correct ? 'review.first' : 'review.revisit')}
                </small>
              )}
            </div>
          </div>
          <div className="cr-row cr-controls">
            {entries.length > 1 && (
              <div className="cr-pager">
                <button
                  type="button"
                  className="pr-btn"
                  disabled={position === 0}
                  aria-label={t('review.previous')}
                  onClick={() => setPosition(position - 1)}
                >
                  ←
                </button>
                <span>
                  {position + 1} / {entries.length}
                </span>
                <button
                  type="button"
                  className="pr-btn"
                  disabled={position === entries.length - 1}
                  aria-label={t('review.next')}
                  onClick={() => setPosition(position + 1)}
                >
                  →
                </button>
              </div>
            )}
            {current.r && !current.r.startsWith('w_') && (
              <button type="button" className="pr-btn ghost" onClick={() => onOpenRule(current.r)}>
                {t('practice.openRule')}
              </button>
            )}
            {q ? (
              <button
                type="button"
                className="pr-btn cr-primary"
                onClick={() => {
                  setReport(false);
                  switchTab('practice');
                }}
              >
                {t('review.try')} →
              </button>
            ) : (
              practiceRule
            )}
          </div>
        </>
      )}
      {tab === 'rewrite' && (
        <>
          <div className="cr-row">
            <label className="cr-check">
              <input
                type="checkbox"
                checked={compare}
                onChange={(e) => setCompare(e.target.checked)}
              />
              {t('review.compare')}
            </label>
            {audio && (
              <button
                type="button"
                className="pr-btn small"
                onClick={() => speak(text, 0.92, !demo)}
              >
                {t('review.listen')}
              </button>
            )}
          </div>
          {compare ? (
            entries.filter((m) => m.c).map((m) => <Comparison key={m.id} entry={m} />)
          ) : (
            <p className="cr-full" lang="en">
              {text}
            </p>
          )}
        </>
      )}
      {tab === 'practice' &&
        (!q ? (
          <div className="cr-row">
            <span>{t('review.private')}</span>
            {practiceRule}
          </div>
        ) : (
          <>
            <div className="cr-progress">
              <div className="cr-row">
                <span>{t('review.completed', { n: completed, total: available.length })}</span>
                <span>
                  {t('review.score', { n: first })}
                  {earned > 0 ? ` · +${earned} XP` : ''}
                </span>
              </div>
              <progress
                value={completed}
                max={available.length}
                aria-label={t('review.practice')}
              />
            </div>
            {report ? (
              <div className="cr-stack">
                <h3>{t(first === available.length ? 'review.perfect' : 'review.finished')}</h3>
                {available
                  .filter((i) => attempts[i][0] !== questions[i]?.answer)
                  .map((i) => (
                    <button
                      type="button"
                      className="pr-btn"
                      key={entries[i].id}
                      onClick={() => {
                        setPosition(i);
                        setReport(false);
                        switchTab('edits');
                      }}
                    >
                      {name(entries[i])} →
                    </button>
                  ))}
                <button type="button" className="pr-btn cr-primary" onClick={retry}>
                  {t(first === available.length ? 'review.again' : 'review.retry')}
                </button>
              </div>
            ) : (
              <>
                <div className="cr-stack" aria-live="polite">
                  <small>
                    {position + 1} · {name(current)}
                  </small>
                  {q.passage &&
                    (audio ? (
                      <div className="cr-stack" key={current.id}>
                        <button
                          type="button"
                          className="pr-btn small"
                          onClick={() => speak(q.passage ?? '', 0.92, !demo)}
                        >
                          {t('review.listen')}
                        </button>
                        <details>
                          <summary>{t('review.transcript')}</summary>
                          <p lang="en">{q.passage}</p>
                        </details>
                      </div>
                    ) : (
                      <p lang="en">{q.passage}</p>
                    ))}
                  <h3 className="cr-question">{q.prompt}</h3>
                </div>
                <div className="cr-options">
                  {q.options.map((option, k) => {
                    const tried = history.includes(k);
                    return (
                      <button
                        key={option}
                        type="button"
                        className={tried ? (k === q.answer ? 'right' : 'miss') : ''}
                        disabled={tried || done(position)}
                        onClick={() => select(k)}
                      >
                        <b>{tried ? (k === q.answer ? '✓' : '×') : String.fromCharCode(65 + k)}</b>
                        {option}
                      </button>
                    );
                  })}
                </div>
                <div role="status" className="cr-feedback">
                  {history.length > 0 && (
                    <>
                      <strong>
                        {t(
                          done(position)
                            ? history.length === 1
                              ? 'review.first'
                              : 'review.correct'
                            : 'review.hint',
                        )}
                      </strong>
                      <p>{done(position) ? q.explanation || current.n : q.hint || current.n}</p>
                    </>
                  )}
                </div>
                <div className="cr-row">
                  <button type="button" className="pr-btn ghost" onClick={() => switchTab('edits')}>
                    {t('review.reviewEdit')}
                  </button>
                  {done(position) && (
                    <button type="button" className="pr-btn cr-primary" onClick={next}>
                      {t(completed === available.length ? 'review.results' : 'review.next')} →
                    </button>
                  )}
                </div>
              </>
            )}
          </>
        ))}
    </>
  );
}

export function Corrections(props: Props) {
  const { t, i18n } = useTranslation();
  const { user } = useAuthSync();
  const { start } = usePractice();
  const log = useSyncExternalStore(subscribeClaudeLog, getClaudeLog, getClaudeLog);
  const groups = useMemo(() => correctionGroups(log), [log]);
  const [selected, setSelected] = useState('');
  const [status, setStatus] = useState('');
  const demo = !groups.length;
  const group = groups.find((g) => g.id === selected) ??
    groups.find((g) => g.entries.some((entry) => entry.r === props.preferredRule)) ??
    groups[0] ?? { id: 'sample', entries: example };
  const shaky = shakyRuleIds(props.state);
  const date = new Intl.DateTimeFormat(i18n.language, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
  const perform = async (action: () => Promise<unknown>) => {
    if (status === 'busy') return;
    setStatus('busy');
    try {
      setStatus((await action()) === false ? 'error' : 'updated');
    } catch {
      setStatus('error');
    }
  };
  function remove(id?: string) {
    if (!window.confirm(t(id ? 'review.remove' : 'practice.claude.clearConfirm'))) return;
    void perform(() => (id ? deleteClaudeMistake(id) : clearClaudeLog()));
  }
  return (
    <div className="cr-stack">
      <section className="pr-card cr-review">
        <div className="cr-row">
          <h2>{t('review.title')}</h2>
          {user ? (
            <button
              className="pr-btn small"
              disabled={status === 'busy'}
              type="button"
              onClick={() => void perform(() => pullClaudeLog(user.uid))}
            >
              ↻ {t('review.refresh')}
            </button>
          ) : (
            <button type="button" className="pr-btn small" onClick={props.onSignIn}>
              {t('practice.claude.signIn')}
            </button>
          )}
        </div>
        {status && <small role="status">{t(`review.${status}`)}</small>}
        {demo ? (
          <div className="cr-example">
            <b>{t('review.sample')}</b> {t('review.connect')}
          </div>
        ) : (
          <select
            className="cr-select"
            aria-label={t('review.history')}
            value={group.id}
            onChange={(e) => setSelected(e.target.value)}
          >
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {date.format(g.t)} ·{' '}
                {g.entries[0].w.slice(0, 75) || props.ruleTitle(g.entries[0].r)}
                {g.entries.length > 1 ? ` (+${g.entries.length - 1})` : ''}
              </option>
            ))}
          </select>
        )}
        <Review
          key={group.entries.map((e) => e.id).join('-') + (props.preferredRule ?? '')}
          {...props}
          entries={group.entries}
          demo={demo}
          onPractise={() => setSelected(group.id)}
          remove={remove}
        />
      </section>
      {shaky.length > 0 && (
        <section className="pr-card">
          <h3>{t('review.weak')}</h3>
          <p className="pr-claude-hint">{t('practice.claude.shakyHint')}</p>
          {shaky.map((id) => {
            const count = log.filter(
              (m) => m.r === id && isMistake(m) && dayNumber() - dayNumber(m.t) < 30,
            ).length;
            const reason = [...log].reverse().find((m) => m.k === 'flag' && m.r === id)?.n;
            return (
              <div key={id} className="pr-weak-row">
                <div className="pr-weak-title">
                  {props.ruleTitle(id)}
                  <small className="pr-claude-reason">
                    {reason || t('review.recent', { n: count })}
                  </small>
                </div>
                <button
                  type="button"
                  className="pr-btn small"
                  onClick={() => start({ type: 'rule', ruleId: id })}
                >
                  {t('practice.practise')}
                </button>
              </div>
            );
          })}
        </section>
      )}
      {!demo && (
        <div className="cr-row">
          <small>{t('review.credit')}</small>
          <button type="button" className="pr-btn small ghost" onClick={() => remove()}>
            {t('practice.claude.clear')}
          </button>
        </div>
      )}
    </div>
  );
}
