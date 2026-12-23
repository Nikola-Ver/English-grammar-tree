import { useState } from 'react';
import { art, Hint, Line, Options, type SceneProps, Slider } from './Controls';

export function Journey({ id }: SceneProps) {
  const [start, set] = useState(7);
  const [mode, pick] = useState(id === 'c2_14' ? 2 : id === 'b1_04' ? 1 : 0);
  const n = 12 - start;
  const length = n + (n === 1 ? ' hour' : ' hours');
  const text = [
    `We’ve been travelling for ${length}.`,
    `We’ve been travelling since ${start} am.`,
    `By noon tomorrow we’ll have been travelling for ${length}.`,
    `We set off ${length} ago.`,
  ][mode];
  return (
    <>
      <h3>Move the departure time</h3>
      <div className="gx-track">
        <div className="gs-row">
          <b>06:00</b>
          <span>{mode === 2 ? 'Tomorrow · noon' : 'Now · noon'}</span>
        </div>
        <div>
          <i style={{ width: `${(n / 6) * 100}%` }}>{length}</i>
        </div>
      </div>
      <Slider
        label="Departure"
        min={6}
        max={11}
        value={start}
        display={`${start} am`}
        onChange={set}
      />
      <Options
        label="Viewpoint"
        labels={['How long?', 'Since when?', 'By tomorrow', 'How long ago?']}
        value={mode}
        onChange={pick}
      />
      <Line>{text}</Line>
      <Hint
        title={
          ['For + a length', 'Since + a starting point', 'By + a future point', 'A length + ago'][
            mode
          ]
        }
        en={
          [
            'For measures the coloured stretch up to now.',
            'Since names the left edge. The journey continues up to now.',
            'Move the whole journey into tomorrow. By noon, that much travelling time will have accumulated. We may still be on the train.',
            'Ago looks back from now to a past departure. The sentence alone doesn’t say whether we’re still travelling.',
          ][mode]
        }
        ru={
          [
            'For показывает длительность поездки.',
            'Since указывает, с какого момента длится поездка.',
            'Завтра к полудню накопится указанное время в пути. Поездка может продолжаться.',
            'Ago отсчитывает время назад до отъезда. Само предложение не говорит, едем ли мы до сих пор.',
          ][mode]
        }
      />
    </>
  );
}

export function Week() {
  const [closed, set] = useState(0);
  const [days, choose] = useState([true, false, true, false, false, false, false]);
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const count = days.filter((on, i) => on && (closed || i <= 3)).length;
  const visits = ['', 'once', 'twice'][count] ?? `${count} times`;
  const sentence = closed
    ? count
      ? `I went swimming ${visits} last week.`
      : 'I didn’t go swimming last week.'
    : count
      ? `I’ve gone swimming ${visits} so far this week.`
      : 'I haven’t gone swimming yet this week.';
  return (
    <>
      <h3>When does the count end?</h3>
      <Options
        label="Calendar"
        labels={['This week · Thursday', 'Last week · complete']}
        value={closed}
        onChange={set}
      />
      <div className="gx-calendar">
        {labels.map((day, i) => (
          <button
            key={day}
            className="gs-soft"
            disabled={!closed && i > 3}
            aria-pressed={days[i] && !!(closed || i <= 3)}
            onClick={() => choose(days.map((b, j) => (j === i ? !b : b)))}
          >
            {day}
            <b>{!closed && i > 3 ? '·' : days[i] ? '✓' : '+'}</b>
          </button>
        ))}
      </div>
      <span>Tap the days you swam. Today is Thursday.</span>
      <Line>{sentence}</Line>
      <Hint
        title={closed ? 'Finished period' : 'An open count'}
        en={
          closed
            ? 'Last week is over. Even with the same number of swims, the past simple fits this finished period.'
            : 'The total can still change this week. Clear the swims to see how yet signals an expectation. Switch to last week to close the time frame.'
        }
        ru={
          closed
            ? 'Прошлая неделя закончилась. Даже при таком же количестве заплывов выбираем Past Simple.'
            : 'Неделя ещё идёт, итог может измениться. Уберите все заплывы, чтобы увидеть yet.'
        }
      />
    </>
  );
}

export function Forecast({ id }: SceneProps) {
  const [mode, pick] = useState(
    ({ b1_08: 0, b1_10: 2, c2_01: 3 } as Record<string, number>)[id] ?? 1,
  );
  const [wind, set] = useState(1);
  const messages = [
    [
      'If the wind drops, we sail.',
      'Routine',
      'We do this whenever the wind drops. There is no single date.',
      'Это повторяется каждый раз, когда ветер стихает.',
    ],
    [
      'If the wind drops, we’ll sail.',
      'Open possibility',
      'The speaker treats a drop in the wind as a real possibility for this trip.',
      'Говорящий считает, что ветер вполне может стихнуть.',
    ],
    [
      'If the wind dropped, we’d sail.',
      'More remote',
      'Dropped puts distance between the imagined situation and reality. The speaker can still be thinking about today.',
      'Форма прошедшего времени передаёт условность. Мы по-прежнему можем говорить о сегодняшнем дне.',
    ],
    [
      'We’ll sail unless the wind stays strong.',
      'Exception',
      'If the wind stays strong, the promise no longer applies. It doesn’t tell us what the crew will decide instead.',
      'Если ветер останется сильным, обещание теряет силу. Как поступит команда, пока неизвестно.',
    ],
    [
      'We’ll sail provided the wind drops.',
      'Requirement',
      'The crew is making the trip conditional on a drop in the wind. Provided makes the requirement explicit.',
      'Команда ставит условие — ветер должен стихнуть.',
    ],
  ][mode];
  return (
    <>
      <h3>Will we sail?</h3>
      <div className="gx-weather" style={{ backgroundImage: `url(/lessons/storm${wind}.svg)` }}>
        <strong>{wind ? 'The wind drops' : 'The wind stays strong'}</strong>
      </div>
      <Options label="Weather" labels={['Strong wind', 'Wind drops']} value={wind} onChange={set} />
      <Options
        label="Speaker’s stance"
        labels={['Routine', 'Open', 'Remote', 'Unless', 'Provided']}
        value={mode}
        onChange={pick}
      />
      <Line>{messages[0]}</Line>
      <Hint
        title={
          messages[1] +
          ' · ' +
          (wind ? 'condition met' : mode === 3 ? 'exception applies' : 'condition unmet')
        }
        en={messages[2]}
        ru={messages[3]}
      />
    </>
  );
}

export function Rewind({ id }: SceneProps) {
  const [mode, set] = useState(
    ({ b2_08: 1, b2_15: 2, c1_04: 3, c2_02: 4 } as Record<string, number>)[id] ?? 0,
  );
  const [ran, change] = useState(0);
  const left = ran ? 'walked' : 'run';
  const result = ran ? 'missed' : 'caught';
  const condition = `If we’d ${left}`;
  const text = [
    `${condition}, we’d have ${result} the train.`,
    `${condition}, we’d be ${ran ? 'at the station' : 'on board'} now.`,
    ran ? 'I wish we hadn’t run.' : 'I wish we’d run.',
    `Had we ${left}, we’d have ${result} the train.`,
    `Suppose we’d ${left} instead. What would have happened?`,
  ][mode];
  return (
    <>
      <h3>Change one decision in the past</h3>
      <Options
        label="What actually happened"
        labels={['We walked', 'We ran']}
        value={ran}
        onChange={change}
      />
      <div className="gx-split">
        {[ran, 1 - ran].map((caught, i) => (
          <div key={i ? 'imagined' : 'real'}>
            <h4>{i ? 'Imagine instead' : 'What happened'}</h4>
            <img alt="" src={`/lessons/${caught ? 'friends1' : 'viaduct0'}.svg`} />
            <b>{caught ? 'Ran → caught it' : 'Walked → missed it'}</b>
            <p>Now · {caught ? 'on board' : 'at the station'}</p>
          </div>
        ))}
      </div>
      <Options
        label="Reconsider"
        labels={['Past result', 'Result now', 'Wish', 'Formal', 'Suppose']}
        value={mode}
        onChange={set}
      />
      <Line>{text}</Line>
      <Hint
        title={
          [
            'A different past',
            'Past cause, present result',
            'A regret',
            'An inverted condition',
            'An open question about the past',
          ][mode]
        }
        en={
          [
            'The first ’d means had. The second means would. Both the choice and the imagined result are in the past.',
            'The condition stays in the past. “Would be” moves only the result into the present.',
            'A wish reverses the past choice. Someone who caught the train might still regret running, perhaps because of an injury.',
            'Move had in front of we and omit if. The alternative history stays the same.',
            'Suppose invites the listener to imagine the other choice. The question leaves them free to suggest a different outcome.',
          ][mode]
        }
        ru={
          [
            'Первое ’d означает had, второе — would. Оба события мысленно меняем в прошлом.',
            'Условие остаётся в прошлом. Would be переносит результат в настоящее.',
            'Желание противоположно реальному поступку. Даже успев на поезд, можно пожалеть о том, что бежали.',
            'Поменяйте местами had и we, уберите if. Смысл останется тем же.',
            'Предложите собеседнику представить другой выбор. Возможные последствия остаются открытыми.',
          ][mode]
        }
      />
    </>
  );
}

export function Clues({ id }: SceneProps) {
  const [evidence, find] = useState(id === 'b2_03' ? 2 : id === 'b2_04' ? 0 : 1);
  const [claim, choose] = useState(-1);
  const labels = ['can’t have boarded', 'might have boarded', 'must have boarded'];
  return (
    <>
      <h3>Did Jo catch the 6 o’clock train?</h3>
      <div className="gx-friend">
        <img alt="" src={art('hiker-0-red')} />
        <div>
          <h4>One clue</h4>
          {
            [
              'Jo was on a live call from home at 6. The station is an hour away.',
              'Jo bought a ticket yesterday. Nobody saw her leave.',
              'The guard checked Jo’s ID in carriage four just after departure.',
            ][evidence]
          }
        </div>
      </div>
      <Options
        label="Swap the evidence"
        labels={['Video call', 'Ticket receipt', 'Guard’s account']}
        value={evidence}
        onChange={(v) => {
          find(v);
          choose(-1);
        }}
      />
      <p className="gx-line">
        Jo <mark>{labels[claim] ?? '…'}</mark> the train.
      </p>
      <Options label="Strongest inference" labels={labels} value={claim} onChange={choose} />
      <Hint
        grade={claim < 0 ? undefined : claim === evidence}
        title={
          claim < 0
            ? 'Choose the strongest reasonable inference.'
            : claim === evidence
              ? 'The inference fits.'
              : 'Check the evidence again.'
        }
        en={
          claim < 0
            ? 'Does the clue rule it out, leave it possible or make it very likely?'
            : [
                'She couldn’t have been at home and at the station at six.',
                'Buying a ticket makes the journey possible. It doesn’t prove she boarded.',
                'An ID check on board strongly supports the conclusion. Must expresses deduction here.',
              ][evidence]
        }
        ru={
          claim < 0
            ? 'Улика исключает событие, допускает его или делает почти несомненным?'
            : [
                'В шесть Джо не могла быть и дома, и на вокзале.',
                'Покупка билета не доказывает посадку.',
                'Проверка документов в поезде — веский довод. Must здесь выражает вывод.',
              ][evidence]
        }
      />
    </>
  );
}

export function Report({ id }: SceneProps) {
  const [relation, set] = useState(id === 'b2_21' ? 2 : 1);
  const [mode, report] = useState(1);
  const quote = ['I’ve finished the report.', 'I’m writing the report.', 'I’ll write the report.'][
    relation
  ];
  const back = ['she had finished', 'she was writing', 'she would write'][relation];
  return (
    <>
      <h3>Whose “now” is it?</h3>
      <div className="gx-friend">
        <img alt="" src={art('hiker-2-red')} />
        <div>
          <h4>Ana · Monday</h4>
          <p className="gx-line">“{quote}”</p>
        </div>
      </div>
      <Options
        label="Work relative to Monday’s message"
        labels={['Earlier', 'In progress', 'Later']}
        value={relation}
        onChange={set}
      />
      <Options
        label="Reporting time"
        labels={['Live on Monday', 'Reporting on Friday']}
        value={mode}
        onChange={report}
      />
      <Line>
        {mode
          ? `Ana said ${back} the report.`
          : 'Ana says ' +
            ['she has finished', 'she is writing', 'she will write'][relation] +
            ' the report.'}
      </Line>
      <Hint
        title="Monday is the reference point."
        en="Change the day of reporting while keeping Ana’s words fixed. Backshift keeps the event earlier than, simultaneous with or later than her message. A plan for later on Monday could already be history on Friday."
        ru="Сравниваем событие с моментом слов Аны. Сдвиг времён сохраняет отношения «до», «одновременно» и «после». Для пятницы даже будущее понедельника может оказаться прошлым."
      />
    </>
  );
}
