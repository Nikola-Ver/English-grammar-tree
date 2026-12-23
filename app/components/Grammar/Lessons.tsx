import { type ReactNode, useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import type { Rule } from '../../data/grammar';
import { lessons, type QuickCheck, scenes, type Trap, type Variant } from '../../data/lessons';
import { nuance } from '../../data/nuance';
import { getClaudeLog, subscribeClaudeLog } from '../../practice/claudeLog';
import { shuffle } from '../../practice/rng';
import { stripHtml, tokenize } from '../../practice/text';
import type { ChoiceEx } from '../../practice/types';
import { usePractice } from '../Practice/PracticeProvider';
import { RuContrastBox, useContrast } from './RuContrastBox';
import { RuleExpansion } from './RuleExpansion';
import { Formula, Glyph, Hear } from './StudioTools';

const tips: Record<string, string> = {
  'verb phrase':
    'Read these words as a unit. The first verb normally carries the tense, while the rest completes the meaning.',
  'main verb':
    'This verb names the action or state. Look just before it for a helper that marks time or possibility.',
  auxiliary:
    'This helping verb can move in front of the subject in a question or carry a negative. The main verb supplies the event.',
  receiver:
    'In a passive sentence the subject receives the action. To find the agent, ask who did it.',
  'past participle phrase':
    'Start with the third verb form, such as gone or seen. The rest of the group completes the action.',
  article:
    'Check whether the listener can identify the noun. A and an introduce one item. The points to an identifiable one.',
  'past verb':
    'This form locates the event in a finished past context. In a simple question or negative, did can carry the past tense instead.',
  'present perfect':
    'Have or has connects the past participle to a situation or period reaching the present.',
  'have or has':
    'Match this helper to the subject. Use has with he, she or it, and have with I, you, we or they.',
  have: 'After a modal such as must, might or could, use have even with a singular subject. The following participle points back in time.',
  complement:
    'This completes the meaning of the verb. Changing its form can change the meaning of the entire sentence.',
  condition:
    'This gives the circumstances in which the result is possible. Check whether the speaker treats them as real or imagined.',
  'if clause': 'This part sets out a condition. The other clause tells us the consequence.',
  'if + past':
    'The past form after if can make a situation sound hypothetical even when we are imagining the present.',
  'if + past perfect':
    'Had and a past participle place the imagined alternative before now. Ask what really happened.',
  'time clause': 'This part locates another event in time. Identify which event comes first.',
  'will + verb':
    'Will is followed by the plain verb. It can express a prediction, a decision or a promise.',
  duration: 'This answers “How long?” Compare a period of two hours with a starting point at six.',
  deadline: 'Look back from this time to ask what will already have happened.',
  'relative clause':
    'This clause describes a noun. Does it identify which one you mean, or only add information?',
  'question word':
    'This word tells the listener what information is missing. Compare where for place and when for time.',
  'reporting verb':
    'This introduces someone’s words. Check whether it also needs the person who heard them.',
  'to + verb':
    'To plus a plain verb makes an infinitive. It can name a purpose or complete the meaning of another word.',
  'base verb phrase':
    'Start with the dictionary form of the verb. The words that follow give the rest of the action.',
  'than phrase':
    'Than introduces the second side of the comparison. Look back for the comparative form.',
  'that + clause': 'That introduces a complete clause, with a subject and verb of its own.',
  'dependent clause':
    'This group contains a subject and verb but depends on another clause for its full meaning.',
  report:
    'These words frame the message that follows. Check the viewpoint and the time of the report.',
  'first clause':
    'This gives the opening idea. Look at the second clause to see how the two are linked.',
  clause:
    'Look for a subject and a verb in this group. The connecting word shows its relationship to the other clause.',
  owner: 'This tells us who something belongs to. Mine, yours and theirs can stand alone.',
  number:
    'A number tells you how many. When counting individual things after two or more, choose the plural form.',
  wish: 'Wish introduces a difference between reality and the situation the speaker imagines.',
  'verb-ing phrase':
    'The ing form presents an activity. The words around it show who is doing it and when.',
  state:
    'This describes the condition of the subject. With be, the description can stay unchanged when the subject changes.',

  subject:
    'Who or what is the sentence about? Change the subject and check whether the verb needs to change too.',
  object:
    'This names the person or thing affected by the verb. Try replacing it with “it” or “them”.',
  verb: 'The verb tells you what happens or what is true. Look for its subject and its time.',
  'base verb':
    'This is the plain dictionary form. The previous word often carries the tense or agrees with the subject.',
  'past participle':
    'This is the third form in a set such as go, went, gone. Some participles look the same as the simple past.',
  'verb-ing':
    'This form names an activity. After be, it can also show that an action is in progress.',
  time: 'This answers “When?” Check whether the time is finished, still open or in the future.',
  place: 'This answers “Where?” It locates the action or state in the scene.',
  noun: 'This part names a person, place, thing or idea. Check whether it is singular, plural or uncountable.',
  'noun phrase':
    'The whole group names one thing or set of things. Try replacing the group with a pronoun.',
  be: 'Use am with I, is with he, she or it, and are with you, we or they in the present.',
  adjective:
    'This describes a person, thing or state. English adjectives stay the same in the plural.',
  'main clause': 'This part carries the main message and can stand as a sentence on its own.',
  result: 'This is the consequence. Look at the other clause to find the cause or condition.',
  detail:
    'This adds information. Read the sentence without it, then notice what the listener learns when you put it back.',
};
function explain(v: Variant, i: number) {
  if (v.hints?.[i]) return v.hints[i];
  const other = tips[v.roles[i]];
  if (other) return other;
  if (i === v.focus) return v.why;
  return `“${v.parts[i]}” · ${v.roles[i]}. ${v.why}`;
}
function Headline({ v }: { v: Variant }) {
  if (v.headline) {
    const [before, mark, after] = v.headline.split(/<\/?mark>/);
    return (
      <>
        {before}
        <mark>{mark}</mark>
        {after}
      </>
    );
  }
  return (
    <>
      {v.parts.map((part, k) => (
        <span key={v.parts.slice(0, k + 1).join(' ')}>
          {k > 0 ? ' ' : ''}
          {v.focus === k ? <mark>{part}</mark> : part}
        </span>
      ))}
    </>
  );
}
type Props = { id: string; side: number };
export function Art({ id, side }: Props) {
  const variant = lessons[id].variants[side];
  const art = variant.art ?? lessons[id].art;
  return (
    <figure className="gs-art">
      <img alt={scenes[art][side]} src={`/lessons/${art}${side}.svg`} />
      <figcaption>
        <Glyph name="pin" />
        {variant.caption ?? variant.title}
      </figcaption>
    </figure>
  );
}

export function LessonPage({
  id,
  side,
  setSide,
  build,
  experiment,
}: Props & { setSide: (i: number) => void; build: () => void; experiment?: ReactNode }) {
  const { t } = useTranslation();
  const lesson = lessons[id];
  const v = lesson.variants[side];
  const [slot, inspect] = useState<number | null>(null);
  const active = slot ?? v.focus;
  return (
    <>
      <div className="gs-hero">
        <Art id={id} side={side} />
        <div className="gs-copy">
          <div className="gs-switch">
            {lesson.variants.map((item, k) => (
              <button
                key={item.title}
                onClick={() => {
                  setSide(k);
                  inspect(null);
                }}
                aria-pressed={side === k}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div aria-live="polite" lang="en" key={v.title} className="gs-appear">
            <div className="gs-quote">
              <Headline v={v} />{' '}
              <Hear sentence={v.headline?.replace(/<\/?mark>/g, '') ?? v.parts.join(' ')} />
            </div>
            <p>{v.why}</p>
          </div>
          <Formula variant={v} />
          {experiment}
        </div>
      </div>
      <section className="gs-bench gs-pad">
        <div className="gs-row">
          <h3>
            <Glyph name="stack" />
            {t('studio.sentenceStudio')}
          </h3>
          <button className="gs-action" onClick={build}>
            {t('studio.rebuild')}
            <Glyph name="next" />
          </button>
        </div>
        <div className="gs-parts" title={t('studio.inspect')}>
          {v.parts.map((part, k) => (
            <button
              data-tone={k % 5}
              key={v.parts.slice(0, k + 1).join(' ')}
              aria-pressed={active === k}
              onClick={() => inspect(k)}
            >
              <strong>{part}</strong>
              <small>{v.roles[k]}</small>
            </button>
          ))}
        </div>
        <div className="gs-inspect" aria-live="polite">
          <b>{v.roles[active]}</b> {explain(v, active)}
        </div>
      </section>
      <div className="gs-memory">
        <Glyph name="hint" />
        <div>
          <h4>{t('studio.remember')}</h4>
          {lesson.memory}
        </div>
      </div>
    </>
  );
}

export function DeepDive({ rule, side }: { rule: Rule; side: number }) {
  const { t } = useTranslation();
  const { deep, variants } = lessons[rule.id];
  return (
    <div className="gs-pad">
      <div className="gs-deep">
        <Art id={rule.id} side={side} />
        <div>
          <h3>{deep?.title ?? t('studio.compare')}</h3>
          {deep ? (
            <p>{deep.lead}</p>
          ) : (
            variants.map((v) => (
              <div key={v.title}>
                <strong>
                  <Headline v={v} />
                </strong>
                <p>{v.why}</p>
              </div>
            ))
          )}
        </div>
      </div>
      {rule.id === 'b1_03' && (
        <div className="gs-route">
          <span>18:00 · It left at six.</span>
          <i />
          <span>18:05 · It has left.</span>
        </div>
      )}
      {deep?.points.map(([q, a, sample]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
          <em>{sample}</em>
        </details>
      ))}
      <h3>{t('studio.reference')}</h3>
      {rule.note && <p>{rule.note}</p>}
      <RuleExpansion rule={rule} isOpen />
      <RuContrastBox ruleId={rule.id} />
    </div>
  );
}

function Difference({ before, after }: { before: string; after: string }) {
  const a = tokenize(before),
    b = tokenize(after);
  let start = 0,
    end = 0;
  while (start < a.length && a[start] === b[start]) start++;
  while (
    end < Math.min(a.length, b.length) - start &&
    a[a.length - 1 - end] === b[b.length - 1 - end]
  )
    end++;
  function line(list: string[], good: boolean) {
    const change = list.slice(start, list.length - end).join(' ');
    return (
      <div className={good ? 'gs-success' : 'gs-warning'}>
        {good ? '✓' : '×'} {list.slice(0, start).join(' ')}{' '}
        {good ? <ins>{change}</ins> : <del>{change}</del>} {list.slice(list.length - end).join(' ')}
      </div>
    );
  }
  return (
    <>
      {line(a, false)}
      {line(b, true)}
    </>
  );
}

export function Pitfalls({ rule, practise }: { rule: Rule; practise: () => void }) {
  const { t, i18n } = useTranslation();
  const log = useSyncExternalStore(subscribeClaudeLog, getClaudeLog);
  const personal = log
    .filter((m) => m.r === rule.id && (!m.k || m.k === 'style') && m.w && m.c)
    .slice(0, 3);
  const { traps, memory } = lessons[rule.id];
  const contrast = useContrast(rule.id);
  const cases: Trap[] = [...traps];
  for (const m of personal)
    cases.push([m.k === 'style' ? t('studio.style') : t('studio.personal'), m.w, m.c, m.n ?? '']);
  if (contrast && traps.length < 3)
    for (const p of contrast.pairs.slice(0, 2))
      cases.push([
        p.ru,
        p.calque,
        p.en,
        stripHtml(i18n.language.startsWith('ru') ? contrast.ru : contrast.en),
      ]);
  const [index, select] = useState(0);
  const [open, setOpen] = useState(false);
  const [title, wrong, right, why, tip] = cases[index] ?? cases[0];
  const jump = (k: number) => {
    select(k);
    setOpen(false);
  };
  return (
    <div className="gs-pad">
      <div className="gs-pit">
        <div className="gs-cases">
          {cases.map(([label, wrong], k) => (
            <button key={`${label}-${wrong}`} aria-pressed={index === k} onClick={() => jump(k)}>
              <b>{k + 1}</b>
              {label}
            </button>
          ))}
        </div>
        <div className="gs-exercise" aria-live="polite">
          <h4>{title}</h4>
          {open ? (
            <>
              <Difference before={wrong} after={right} />
              <p>{why}</p>
              {tip && <p className="gs-muted">{tip}</p>}
            </>
          ) : (
            <>
              <p>{t('studio.spot')}</p>
              <div className="gs-warning">{wrong}</div>
            </>
          )}
          <div className="gs-group">
            <button className="gs-action" onClick={() => setOpen(!open)}>
              {t(open ? 'studio.hide' : 'studio.reveal')}
            </button>
            {open && (
              <>
                <Hear sentence={right} />
                {index + 1 < cases.length ? (
                  <button className="gs-soft" onClick={() => jump(index + 1)}>
                    {t('studio.nextTrap')}
                    <Glyph name="next" />
                  </button>
                ) : (
                  <button className="gs-soft" onClick={practise}>
                    {t('studio.practice')}
                    <Glyph name="next" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      {rule.mistakes?.length ? (
        <details>
          <summary>{t('rule.mistakes')}</summary>
          {rule.mistakes.map((m) => (
            <p key={m} dangerouslySetInnerHTML={{ __html: m }} />
          ))}
        </details>
      ) : null}
      <p className="gs-muted">{memory}</p>
    </div>
  );
}

export function NuanceCheck({
  id,
  onPass,
  ru,
  toggle,
}: {
  id: string;
  onPass: () => void;
  ru: boolean;
  toggle: () => void;
}) {
  const [scenario, prompt, answer, foil, why, hint] = nuance[id];
  return (
    <div className="gs-exercise" lang="en">
      <div className="gs-context">
        <p>{scenario}</p>
        <Hear sentence={scenario} />
      </div>
      {hint && (
        <div className="gs-group">
          <button className="gs-soft" lang="ru" aria-pressed={ru} onClick={toggle}>
            RU · Подсказка
          </button>
          {ru && <span lang="ru">{hint}</span>}
        </div>
      )}
      <Choices
        options={[answer, foil]}
        prompt={prompt}
        quiz={[prompt, answer, foil, why]}
        onPass={onPass}
      />
    </div>
  );
}

export function Apply({ id, onPass }: { id: string; onPass: () => void }) {
  const { i18n, t } = useTranslation();
  const { engine } = usePractice();
  const [seed] = useState(() => Math.random());
  const index = engine?.indexFor(i18n);
  const drills = index?.byRule
    .get(id)
    ?.flatMap((item) => (item.startsWith('d:') ? (index.items.get(item)?.variants ?? []) : []))
    .filter((ex): ex is ChoiceEx => ex.kind === 'choice' && !!ex.why);
  const drill = drills?.[Math.floor(seed * drills.length)];
  const quiz = lessons[id].quiz;

  if (!quiz && !drill) return <p>{t('common.loading')}</p>;
  const prompt = quiz?.[0] ?? drill?.prompt;
  const options = quiz ? [quiz[1], quiz[2]] : (drill?.options ?? []);
  return (
    <Choices
      key={prompt}
      options={options}
      quiz={quiz}
      drill={drill}
      prompt={prompt}
      onPass={onPass}
    />
  );
}
function Choices({
  options,
  quiz,
  drill,
  prompt,
  onPass,
}: {
  options: string[];
  quiz?: QuickCheck;
  drill?: ChoiceEx;
  prompt?: string;
  onPass: () => void;
}) {
  const { t } = useTranslation();
  const [selected, choose] = useState('');
  const [initial] = useState(() => shuffle(options.map((_, i) => i)));
  const right = selected === options[0];
  const why = quiz?.[3] ?? stripHtml(drill?.why ?? '');
  return (
    <div className="gs-exercise">
      {!quiz && drill?.context && <p>{drill.context}</p>}
      <h3>{prompt}</h3>
      {initial.map((i) => (
        <button
          key={options[i]}
          disabled={right}
          aria-pressed={selected === options[i]}
          onClick={() => {
            choose(options[i]);
            if (i === 0) onPass();
          }}
        >
          {options[i]}
        </button>
      ))}
      {selected && (
        <div role="status" className={right ? 'gs-success' : 'gs-warning'}>
          <b>{right ? t('studio.correct') : t('studio.retry')}</b>{' '}
          {right ? why : (quiz?.[4] ?? why)}
          {right && quiz?.[5] && <p>“{quiz[5]}”</p>}
        </div>
      )}
    </div>
  );
}
