import { useState } from 'react';
import { art, Hint, Line, Options, type SceneProps } from './Controls';

export function Voice({ id }: SceneProps) {
  const [form, set] = useState(
    (
      { b1_12: 0, b1_14: 2, b1_29: 3, b2_09: 4, b2_10: 5, c1_14: 6, c1_15: 6 } as Record<
        string,
        number
      >
    )[id] ?? 1,
  );
  const [perspective, turn] = useState(1);
  const [hide, omit] = useState(false);
  const [verb, passive] = [
    ['check', 'is checked'],
    ['checked', 'was checked'],
    ['have checked', 'has been checked'],
    ['are checking', 'is being checked'],
    ['may check', 'may be checked'],
    ['checked', 'had the bridge checked'],
    ['checked', 'the inspection of the bridge'],
  ][form];
  const agency = form === 5;
  const noun = form === 6;
  const active = `Engineers ${verb} the bridge.`;
  const action = noun
    ? 'The inspection of the bridge'
    : agency
      ? 'The council had the bridge checked'
      : `The bridge ${passive}`;
  const subject = agency ? 'The council' : noun ? 'Inspection' : 'The bridge';
  return (
    <>
      <h3>What belongs in the foreground?</h3>
      <div className="gx-split">
        {['Engineers', subject].map((x, i) => (
          <button
            className="gs-soft"
            key={x}
            aria-pressed={perspective === i}
            onClick={() => turn(i)}
          >
            <img alt="" src={`/lessons/${i ? 'coast1' : 'friends1'}.svg`} />
            {x}
          </button>
        ))}
      </div>
      <Options
        label="Form"
        labels={['Routine', 'Past', 'Result', 'Ongoing', 'Possible', 'Service', 'Noun']}
        value={form}
        onChange={set}
      />
      <Line>
        {perspective
          ? action + (hide ? '' : ' by engineers') + (noun ? ' revealed a crack.' : '.')
          : active + (noun ? ' They found a crack.' : '')}
      </Line>
      {perspective === 1 && (
        <div className="gs-group">
          <button className="gs-soft" aria-pressed={hide} onClick={() => omit(!hide)}>
            {hide ? 'Restore the agent' : 'Hide the agent'}
          </button>
        </div>
      )}
      <Hint
        title={
          noun
            ? 'An action becomes a topic'
            : agency
              ? 'Arranging the work'
              : 'The object can become the subject'
        }
        en={
          noun
            ? 'Inspection turns the action into a noun. This lets you say what it revealed while leaving the inspectors unnamed if necessary.'
            : agency
              ? 'The council arranges the check. The engineers carry it out. Choosing the council adds information about who commissioned the work.'
              : 'Switch between the engineers and the bridge. The time or possibility stays the same. In the passive you can leave out the agent if it is unknown or irrelevant.'
        }
        ru={
          noun
            ? 'Inspection превращает действие в тему предложения. Можно сообщить результат, не называя исполнителя.'
            : agency
              ? 'Совет организует проверку, инженеры её выполняют. Конструкция have something done добавляет заказчика.'
              : 'Смените фокус с инженеров на мост. Время или вероятность сохранятся. В пассиве исполнителя можно опустить.'
        }
      />
    </>
  );
}

export function Question({ id }: SceneProps) {
  const [slot, hide] = useState(0);
  const [mode, pick] = useState(id === 'b1_16' ? 1 : id === 'c2_20' ? 2 : 0);
  const parts = ['Mia', 'called', 'Leo', 'at noon'];
  const question = [
    'Who called Leo at noon?',
    'What did Mia do at noon?',
    'Who did Mia call at noon?',
    'When did Mia call Leo?',
  ][slot];
  const clause = [
    'who called Leo at noon',
    'what Mia did at noon',
    'who Mia called at noon',
    'when Mia called Leo',
  ][slot];
  return (
    <>
      <h3>Hide one detail to ask about it</h3>
      <div className="gx-options">
        {parts.map((w, i) => (
          <button
            key={w}
            className="gs-soft"
            aria-pressed={i === slot}
            onClick={() => hide(i)}
            aria-label={`Ask about ${w}`}
          >
            {i === slot ? '?' : w}
          </button>
        ))}
      </div>
      <Options
        label="Setting"
        labels={['Direct question', 'Reported question', 'Research statement']}
        value={mode}
        onChange={pick}
      />
      <Line>{[question, `Sam asked ${clause}.`, `We investigated ${clause}.`][mode]}</Line>
      <Hint
        title={`Answer · ${parts[slot]}`}
        en={
          mode
            ? 'An embedded question keeps statement order. The whole sentence reports or investigates something, so it ends with a full stop.'
            : slot === 0
              ? 'Who replaces the subject. It can sit directly before called. Hide Leo instead to see where did appears.'
              : 'Mia is still the subject. In the direct question, did carries the past tense. Switch to a report to see statement order.'
        }
        ru={
          mode
            ? 'В косвенном вопросе прямой порядок слов. Всё предложение — сообщение, поэтому в конце точка.'
            : slot === 0
              ? 'Who заменяет подлежащее. Спрячьте Leo и посмотрите, где появляется did.'
              : 'Подлежащее Mia остаётся на месте после did. В косвенном вопросе восстановится прямой порядок слов.'
        }
      />
    </>
  );
}

export function Inversion({ id }: SceneProps) {
  const [focus, set] = useState(
    ({ c1_02: 1, c2_03: 2, c2_04: 4 } as Record<string, number>)[id] ?? 0,
  );
  const [front, shift] = useState(1);
  const [original, lead, aux, subject, tail, en, ru] = [
    [
      'We had never seen such waves.',
      'Never',
      'had',
      'we',
      'seen such waves.',
      'A fronted negative expression puts the auxiliary before the subject.',
      'После отрицательного never в начале поставьте had перед we.',
    ],
    [
      'We missed the train and also lost our bags.',
      'Not only',
      'did',
      'we',
      'miss the train, but we also lost our bags.',
      'Not only introduces a whole clause. Add did and return missed to its base form.',
      'Not only вводит целую часть предложения. Did берёт прошедшее время, остаётся miss.',
    ],
    [
      'We saw the seal only then.',
      'Only then',
      'did',
      'we',
      'see the seal.',
      'Only restricts the time. Moving the phrase to the front triggers inversion.',
      'Only ограничивает время. Вынос этого обстоятельства в начало вызывает инверсию.',
    ],
    [
      'We were the only people who saw the seal.',
      'Only we',
      '',
      '',
      'saw the seal.',
      'Only restricts the subject itself. No inversion is needed. Compare the time phrase only then.',
      'Only выделяет само подлежащее. Инверсии нет. Сравните с only then.',
    ],
    [
      'The waves were so high that we turned back.',
      'So high',
      'were',
      'the waves',
      'that we turned back.',
      'Fronting the degree phrase gives a dramatic effect. The verb comes before the subject.',
      'Вынос so high в начало усиливает эффект. Глагол ставим перед подлежащим.',
    ],
  ][focus];
  return (
    <>
      <h3>What moves with the opening phrase?</h3>
      <Options
        label="Opening phrase"
        labels={['Never', 'Not only', 'Only then', 'Only we', 'So high']}
        value={focus}
        onChange={set}
      />
      <div className="gx-friend">
        <p className="gx-line">
          {front ? (
            <>
              <mark>{lead}</mark> {aux && <u>{aux}</u>} {subject} {tail}
            </>
          ) : (
            original
          )}
        </p>
      </div>
      <Options
        label="Style"
        labels={['Neutral', 'Front the phrase']}
        value={front}
        onChange={shift}
      />
      <Hint
        title={aux ? 'Opening → verb → subject' : 'Only + subject → ordinary order'}
        en={en}
        ru={ru}
      />
    </>
  );
}

export function Tone({ id }: SceneProps) {
  const [topic, choose] = useState(id === 'c2_08' ? 1 : 0);
  const [listener, select] = useState(0);
  const [phrase, set] = useState(1);
  const replies = [
    [
      ['“Of course. You sound very formal today!”', '“Sure, pass it over.”', '“Yep, no problem.”'],
      ['“Of course.”', '“Certainly.”', '“Do we know each other?”'],
    ],
    [
      ['“Thanks. I try to save.”', '“Yes, I watch what I spend.”', '“That’s a bit harsh.”'],
      ['“That sounds like a strength.”', '“That sounds measured.”', '“Is that fair to her?”'],
    ],
  ];
  const words = ['thrifty', 'careful with money', 'stingy'];
  const options = topic ? words : ['Would you mind …?', 'Could you …?', 'Grab …'];
  const message = topic
    ? `${listener ? 'She’s' : 'You’re'} ${words[phrase]}.`
    : [
        'Would you mind carrying this for me?',
        'Could you carry this for me?',
        'Grab this for me, will you?',
      ][phrase];
  return (
    <>
      <h3>How might it sound to someone else?</h3>
      <Options
        label="Task"
        labels={['Ask for help', 'Describe a habit']}
        value={topic}
        onChange={choose}
      />
      <Options
        label="Listener"
        labels={
          topic ? ['Speaking to her', 'Talking to a colleague'] : ['Close friend', 'Stranger']
        }
        value={listener}
        onChange={select}
      />
      <Line>{message}</Line>
      <Options label="Wording" labels={options} value={phrase} onChange={set} />
      <div className="gx-friend">
        <img alt="" src={art(listener ? 'hiker-1-blue' : 'hiker-2-red')} />
        <div>
          <h4>One possible reaction</h4>
          {replies[topic][listener][phrase]}
        </div>
      </div>
      <Hint
        title={
          topic
            ? ['Often approving', 'Relatively neutral', 'Usually critical'][phrase]
            : ['Indirect request', 'Polite request', 'Very familiar'][phrase]
        }
        en={
          topic
            ? 'The spending habit can stay the same. The word you choose signals whether you admire it or think it goes too far.'
            : 'These are possible reactions. Tone and relationships matter. “Could you” is normally a request for help here, even if the answer could literally be yes.'
        }
        ru={
          topic
            ? 'Привычка остаётся той же. Меняется ваша оценка — от «бережливая» до «скупая».'
            : 'Реакция зависит от интонации и отношений. Could you здесь обычно воспринимается как просьба.'
        }
      />
    </>
  );
}

export function Link({ id }: SceneProps) {
  const [surprise, change] = useState(1);
  const [form, pick] = useState(id === 'c2_06' ? 1 : id === 'c2_16' ? 0 : id === 'b1_23' ? 3 : 2);
  const end = surprise ? 'we kept playing.' : 'we went inside.';
  const start = surprise
    ? ['It rained, yet', 'It rained. Nevertheless,', 'Although it rained,', 'Despite the rain,']
    : ['It rained, so', 'It rained. Consequently,', 'Because it rained,', 'Because of the rain,'];
  return (
    <>
      <h3>What did you expect to happen?</h3>
      <div className="gx-weather" style={{ backgroundImage: 'url(/lessons/storm0.svg)' }}>
        <strong>It rained.</strong>
      </div>
      <Options
        label="Outcome"
        labels={['We went inside', 'We kept playing']}
        value={surprise}
        onChange={change}
      />
      <Options
        label="Link"
        labels={['Join', 'New sentence', 'Clause', 'Noun phrase']}
        value={form}
        onChange={pick}
      />
      <Line>{`${start[form]} ${end}`}</Line>
      <Hint
        title={surprise ? 'Against expectations' : 'A result of the rain'}
        en={
          [
            'One conjunction links two independent clauses. Change the outcome and watch the relationship change.',
            'A new sentence gives the second point more space. The opening adverb explains the connection to the first.',
            'A subordinate clause contains its own subject and verb. These words tell us whether the rain explains the result or makes it surprising.',
            'Here the rain is a noun phrase. Compare “despite the rain” with “although it rained”.',
          ][form]
        }
        ru={
          [
            'Союз соединяет две равноправные части. Выберите другой исход и проследите за союзом.',
            'Связующее наречие показывает отношение нового предложения к предыдущему.',
            'В придаточной части есть подлежащее и глагол. Союз передаёт причину или уступку.',
            'После despite или because of ставим именную группу the rain.',
          ][form]
        }
      />
    </>
  );
}
