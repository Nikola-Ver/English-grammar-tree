import { useState } from 'react';
import { art, Board, Hint, Line, Options, type SceneProps, Slider } from './Controls';

export function Commas({ id }: SceneProps) {
  const [extra, setExtra] = useState(false);
  const [red, change] = useState([true, false, true, false]);
  const total = red.filter(Boolean).length;
  const comma = extra ? ',' : '';
  const names = ['Jo', 'Max', 'Ana', 'Ben'];
  const message = extra
    ? total === 4
      ? [
          'All four boarded. All four wore red.',
          'Take out the words between the commas. You still know which hikers boarded. Only the detail about their coats disappears.',
          'Уберите слова между запятыми. По-прежнему ясно, кто сел на паром. Исчезает только описание одежды.',
        ]
      : [
          'Can you make the picture match?',
          'The commas add a fact about the whole group. That means all four wore red. Tap the blue coats to change them.',
          'С запятыми это пояснение обо всей группе. Все четверо были в красном. Поменяйте синие куртки.',
        ]
    : total < 2
      ? [
          '“Hikers” is plural.',
          total
            ? 'One person would be “the hiker who wore red”. Give a second person a red coat.'
            : 'Nobody matches the description yet. Give at least two people red coats.',
          'Hikers — множественное число. Чтобы фраза подходила, в красном должны быть хотя бы двое.',
        ]
      : total === 4
        ? [
            'All four happen to qualify.',
            'The description still selects by colour. Add commas and the colour becomes a side comment about a group we already know.',
            'Цвет по-прежнему задаёт условие отбора. С запятыми это дополнительный факт об уже известной группе.',
          ]
        : [
            `${total} hikers in red boarded. What about the others?`,
            id === 'b1_22'
              ? '“Who” stands for the hikers and is the subject of “wore”. The description identifies a group. We don’t know whether the others boarded.'
              : '“Who wore red” identifies a group. We know the hikers in red boarded. The sentence leaves open what the others did.',
            'Смысл — «те туристы, которые были в красном». В русском запятые нужны и здесь. Что сделали остальные, мы не знаем.',
          ];
  return (
    <>
      <div className="gs-row">
        <h3>Who boarded the ferry?</h3>
        <span>One group of four</span>
      </div>
      <Board sea>
        {names.map((name, i) => {
          const colour = red[i] ? 'red' : 'blue';
          const status = red[i] ? (!extra && total === 1 ? '!' : '✓') : extra ? '!' : '?';
          return (
            <button
              className="gx-person"
              key={name}
              onClick={() => change(red.map((r, j) => (i === j ? !r : r)))}
              aria-label={`${name}, ${colour} coat. ${status === '✓' ? 'Boarded' : status === '!' ? 'Conflicts with the sentence' : 'Boarding unknown'}. Change coat colour`}
            >
              <img src={art(`hiker-${i}-${colour}`)} alt="" />
              <span data-mark={status}>
                {status} {name}
              </span>
            </button>
          );
        })}
      </Board>
      <p className="gx-line" aria-live="polite">
        The hikers<mark>{comma}</mark> <u>who wore red</u>
        <mark>{comma}</mark> boarded the ferry.
      </p>
      <div className="gs-row">
        <button className="gs-action" onClick={() => setExtra(!extra)}>
          {extra ? 'Remove both commas' : 'Add two commas'}
        </button>
        <span>Tap a hiker to change their coat.</span>
      </div>
      <Hint
        title={message[0]}
        en={message[1]}
        ru={message[2]}
        grade={extra ? total === 4 : total < 2 ? false : undefined}
      />
    </>
  );
}

export function Articles() {
  const [bag, select] = useState(1);
  const [known, share] = useState(false);
  const [request, ask] = useState(1);
  const colours = ['yellow', 'red', 'blue'];
  const thing = `${colours[bag]} bag`;
  const options = ['a bag', 'the bag', `the ${thing}`];
  return (
    <>
      <h3>Can your friend tell which bag?</h3>
      <Board>
        {colours.map((c, i) => (
          <button
            key={c}
            className="gx-person gx-case"
            aria-label={`Choose the ${c} bag`}
            aria-pressed={i === bag}
            onClick={() => {
              select(i);
              share(false);
            }}
          >
            <img src={art(`case-${i}`)} alt="" />
            <span data-mark={bag === i ? '✓' : ''}>{i === bag ? '✓ Mine' : c}</span>
          </button>
        ))}
      </Board>
      <div className="gs-row">
        <span>
          {known ? `You said “I need my ${thing}.”` : 'So far, only you know your choice.'}
        </span>
        <button className="gs-soft" aria-pressed={known} onClick={() => share(!known)}>
          {known ? 'Remove clue' : 'Mention the colour'}
        </button>
      </div>
      <Line>{`Could you pass me ${options[request]}?`}</Line>
      <Options label="Request" labels={options} value={request} onChange={ask} />
      {request === 0 ? (
        <Hint
          title="“Sure. Will any of these do?”"
          en="You may have a particular bag in mind. The words “a bag” don’t tell me which."
          ru="Вы можете точно знать, какая сумка вам нужна. Но по словам «a bag» собеседник не поймёт, какая именно."
        />
      ) : request === 1 && !known ? (
        <Hint
          grade={false}
          title="“Which one do you mean?”"
          en="“The” signals that I can identify the bag. Your private choice hasn’t given me a clue yet. Try mentioning the colour first."
          ru="The предполагает, что собеседник поймёт, какая сумка нужна. Пока это знаете только вы. Подскажите цвет."
        />
      ) : (
        <Hint
          grade
          title={`“Here’s the ${thing}.”`}
          en={
            request === 2
              ? 'The colour singles out one bag. That’s enough for “the” even on the first mention.'
              : 'Your earlier remark made this bag identifiable. Now “the bag” works without repeating the colour.'
          }
          ru={
            request === 2
              ? 'Цвет однозначно выделяет сумку. Поэтому the подходит даже при первом упоминании.'
              : 'Собеседник уже знает, о какой сумке речь. Повторять цвет не нужно.'
          }
        />
      )}
    </>
  );
}

export function Tickets({ id }: SceneProps) {
  const [policy, set] = useState(id === 'a2_12' ? 2 : 1);
  const [choice, choose] = useState(-1);
  const pass = policy === 1 || policy === choice * 2;
  const terms = ['must', id === 'b2_24' ? 'needn’t' : 'don’t have to', 'mustn’t'];
  const info = [
    [
      'The station requires a paper ticket. A screen on its own won’t do.',
      'Бумажный билет обязателен. Показать экран недостаточно.',
    ],
    [
      id === 'b2_24'
        ? '“Needn’t print” and “don’t need to print” mean the same thing. Only the ordinary verb takes to.'
        : 'Both routes work. “Don’t have to” removes an obligation. You can still print a ticket if you prefer.',
      'Билет печатать не обязательно. Подойдут и бумажный, и электронный варианты.',
    ],
    [
      'The station accepts phone tickets only. “Mustn’t” rules out printing.',
      '«Нельзя» — это запрет. В этом режиме станция принимает только электронные билеты.',
    ],
  ][policy];
  return (
    <>
      <h3>Can I travel without paper?</h3>
      <Options
        label="Paper tickets"
        labels={['Required', 'Optional', 'Forbidden']}
        value={policy}
        onChange={(n) => {
          set(n);
          choose(-1);
        }}
      />
      <div className="gx-machine">
        <img
          src={art(choice < 0 ? 'ready' : !pass ? 'denied' : choice ? 'phone' : 'paper')}
          alt=""
        />
        <div>
          <p className="gx-line">
            You <mark>{terms[policy]}</mark> print your ticket.
          </p>
          <Options
            label="Choose a ticket"
            labels={['Print a ticket', 'Use my phone only']}
            value={choice}
            onChange={choose}
          />
        </div>
      </div>
      {choice < 0 ? (
        <Hint
          title="Which action will the machine accept?"
          en="Test both actions. Then change the sign and try the same action again."
          ru="Проверьте оба варианта. Затем измените правило станции и повторите выбор."
        />
      ) : (
        <Hint
          grade={pass}
          title={pass ? 'Through the gate' : 'The gate stays shut'}
          en={info[0]}
          ru={info[1]}
        />
      )}
    </>
  );
}

export function Clock({ id }: SceneProps) {
  const future = id === 'b1_24' || id === 'b1_25';
  const [t, set] = useState(id === 'b1_25' || id === 'b2_01' ? 9 : 6);
  const phase = t < 4 ? 0 : t < 8 ? 1 : 2;
  const time = `18:${String(t).padStart(2, '0')}`;
  const x = t < 4 ? t * 10 : t < 8 ? 44 + (t - 4) * 111 : 488 + (t - 8) * 9;
  const phrase = (
    future
      ? ['won’t have started crossing', 'will be crossing', 'will already have crossed']
      : ['hadn’t started crossing', 'was crossing', 'had already crossed']
  )[phase];
  const details = (
    future
      ? [
          [
            'At this future point the crossing will still lie ahead.',
            'К этому моменту в будущем поезд ещё не начнёт пересекать мост.',
          ],
          [
            'The future continuous takes you inside a future activity. It gives no finishing time on its own.',
            'Future Continuous показывает действие в процессе в определённый момент будущего.',
          ],
          [
            'The future perfect looks back from your future arrival. The crossing will already be complete.',
            'К моменту вашего прихода в будущем поезд уже проедет мост.',
          ],
        ]
      : [
          [
            'The crossing lay ahead at that past moment. The negative past perfect says what hadn’t happened yet.',
            'В тот момент поезд ещё не начал пересекать мост.',
          ],
          [
            'Your arrival is the shorter event against an action in progress. The continuous tense alone leaves the ending open.',
            'Мы застаём действие в процессе. Сама форма не говорит, завершилось ли оно.',
          ],
          [
            'The past perfect looks back from your arrival to an earlier, completed crossing. Both moments are in the past.',
            'Past Perfect показывает, что поезд пересёк мост раньше, чем вы пришли.',
          ],
        ]
  )[phase];
  return (
    <>
      <h3>{future ? 'What will you see tomorrow?' : 'What did you see when you arrived?'}</h3>
      <svg
        className="gx-bridge"
        viewBox="0 0 640 181"
        role="img"
        aria-label={`Train ${['approaching', 'crossing', 'past'][phase]} the bridge`}
      >
        <image href={art('bridge')} width="640" height="181" />
        <g transform={`translate(${x} 61)`}>
          <path fill="#b53728" d="M0 0h87q18 5 24 30H0Z" />
          <path fill="#fae2ad" d="M0 4h88l15 15H0Z" />
          <path d="M6 12h72" stroke="#193949" strokeWidth="10" strokeDasharray="12 5" />
          <path fill="#244757" d="M84 6h7l10 12H84Z" />
          <path stroke="#17283c" strokeWidth="4" d="M0 30h110" />
        </g>
      </svg>
      <div className="gs-row">
        <small>Starts crossing at 18:04</small>
        <small>Clear of the bridge at 18:08</small>
      </div>
      <Slider label="Your arrival" value={t} max={12} display={time} onChange={set} />
      <Line>{`When I ${future ? 'arrive' : 'arrived'}, the train ${phrase} the bridge.`}</Line>
      <Hint
        title={['Still to come', 'In progress', 'Already complete'][phase]}
        en={details[0]}
        ru={details[1]}
      />
    </>
  );
}

export function Film() {
  const [purpose, set] = useState(0);
  const [frame, pick] = useState(1);
  const frames = purpose
    ? [
        [
          'Walking',
          'Jo was walking. The sentence doesn’t name this earlier activity, so the picture supplies it.',
          'Джо шла по берегу. Фраза не называет предыдущее действие, его добавляет картинка.',
        ],
        [
          'A pause',
          'Jo paused the walk in order to film. “To film” gives the reason for the stop.',
          '«Остановилась, чтобы снять». Джо прервала прогулку. Съёмка — цель остановки.',
        ],
        [
          'Recording',
          'In our version Jo starts recording. The words “to film” express a purpose. They don’t guarantee that the camera worked.',
          'В этой истории запись началась. Но инфинитив обозначает цель и не гарантирует, что камера сработала.',
        ],
      ]
    : [
        ['Recording', 'Jo was already recording the sea.', 'До остановки Джо уже снимала море.'],
        [
          'Camera off',
          'Jo ended the recording. The activity after “stopped” is what ended.',
          '«Перестала снимать». Закончилась именно съёмка.',
        ],
        [
          'Walking on',
          'In this story Jo walks on. The sentence itself says nothing about what Jo did next.',
          'В нашей истории Джо пошла дальше. Из одной английской фразы это не следует.',
        ],
      ];
  return (
    <>
      <h3>What did Jo stop doing?</h3>
      <Options
        label="Change the story"
        labels={['Stopped filming', 'Stopped to film']}
        value={purpose}
        onChange={set}
      />
      <div className="gx-film">
        {frames.map(([label], i) => (
          <button
            className="gs-soft"
            key={label}
            aria-pressed={i === frame}
            onClick={() => pick(i)}
          >
            <img alt="" src={art((purpose && i !== 1 ? 'walk-' : 'film-') + i)} />
            {label}
          </button>
        ))}
      </div>
      <Line>{`Jo stopped ${purpose ? 'to film' : 'filming'} the waves.`}</Line>
      <Hint
        title={['Before the pause', 'At the pause', 'After the pause'][frame]}
        en={frames[frame][1]}
        ru={frames[frame][2]}
      />
    </>
  );
}

export function Cleft() {
  const [r, set] = useState(0);
  const [k, pick] = useState(-1);
  const stories = [
    '“Leo sent the tickets on Friday.”',
    '“Maya sent the photos on Friday.”',
    '“Maya sent the tickets on Sunday.”',
  ];
  const parts = ['Maya', 'the tickets', 'on Friday'];
  const rest = [
    'who sent the tickets on Friday.',
    'that Maya sent on Friday.',
    'that Maya sent the tickets.',
  ];
  const reply = ['“I know it was Maya.”', '“I know they were tickets.”', '“I know it was Friday.”'];
  const en = [
    'Put Maya after “It was” because the other person has the sender wrong. “Who” is natural for a person.',
    'The disputed detail is the object. Put it after “It was” and leave a gap after “sent”.',
    'The whole time phrase gets the emphasis, including “on”. The rest of the sentence is shared information.',
  ];
  const ru = [
    'Ошибка в имени. Выделите Maya сразу после It was. Для человека естественно who.',
    'Спорный момент — что отправили. Перенесите the tickets после It was. После sent объект уже не нужен.',
    'Исправляем время. Выделяем целую группу on Friday вместе с предлогом.',
  ];
  return (
    <>
      <div className="gs-row">
        <h3>Which detail needs correcting?</h3>
        <button
          className="gs-soft"
          onClick={() => {
            set((r + 1) % 3);
            pick(-1);
          }}
        >
          New rumour ↻
        </button>
      </div>
      <div className="gx-friend">
        <img alt="" src={art('hiker-1-blue')} />
        <div>
          <h4>A friend says</h4>
          <p className="gx-line">{stories[r]}</p>
        </div>
      </div>
      <h4>What happened · Choose the detail to stress</h4>
      <div className="gx-options">
        {parts.map((word, i) => (
          <span key={word}>
            {i === 1 ? 'sent ' : ''}
            <button className="gs-soft" onClick={() => pick(i)} aria-pressed={k === i}>
              {word}
            </button>
          </span>
        ))}
      </div>
      {k < 0 ? (
        <Hint
          title="What would you say back?"
          en="Pick a detail from the true story. Your reply will put that detail after “It was”."
          ru="Выберите часть фразы, которую хотите подчеркнуть. Она встанет сразу после It was."
        />
      ) : (
        <>
          <p className="gx-line">
            It was <mark>{parts[k]}</mark> {rest[k]}
          </p>
          <Hint
            grade={r === k}
            title={k === r ? 'That clears it up.' : reply[k]}
            en={
              r === k
                ? en[k]
                : 'True, but the emphasis falls on something your friend already knows. Which word in the rumour conflicts with the facts?'
            }
            ru={
              r === k
                ? ru[k]
                : 'Фраза верна, но вы выделили уже известную деталь. В чём именно ошибся собеседник?'
            }
          />
        </>
      )}
    </>
  );
}

export function Evidence() {
  const [s, reveal] = useState(0);
  const [k, pick] = useState(-1);
  const briefs = [
    'High winds coincide with the delay.',
    'A driver reports that gusts may have tripped a sensor.',
    'The investigation confirms wind as the cause.',
  ];
  const headers = [
    'The delay coincided with high winds.',
    'High winds may have caused the delay.',
    'High winds caused the delay.',
  ];
  const en = [
    'The two events happened together. So far, no source links them causally.',
    'A source offers a possible mechanism. “May have caused” reports a past possibility while leaving room for other causes.',
    'The investigation identifies a cause. A direct claim now fits the report. You can attribute it to the investigators.',
  ];
  const ru = [
    'Два события совпали по времени. Данных о причинной связи пока нет.',
    'Появилась правдоподобная версия. May have caused показывает возможную причину в прошлом, но допускает и другие.',
    'Причина установлена. Можно прямо назвать её, сославшись на выводы расследования.',
  ];
  return (
    <>
      <h3>How much can you claim?</h3>
      <div className="gx-desk">
        <div>
          <h4>Evidence available</h4>
          {briefs.map((b, j) => (
            <button className="gs-soft" key={b} aria-pressed={j === s} onClick={() => reveal(j)}>
              <time>{['09:00', '10:15', '16:40'][j]}</time>
              {j <= s ? b : 'Open later report'}
            </button>
          ))}
        </div>
        <div>
          <h4>Choose the strongest supported line</h4>
          <Options label="Headline" labels={headers} value={k} onChange={pick} />
        </div>
      </div>
      {k < 0 ? (
        <Hint
          title="What could you publish at this point?"
          en="Choose a line, then open a later report. Watch how the evidence changes what you can say."
          ru="Выберите фразу и откройте следующий отчёт. Как изменится сила утверждения?"
        />
      ) : (
        <Hint
          grade={k === s ? true : k > s ? false : undefined}
          title={
            k === s
              ? 'Precise at this stage'
              : k > s
                ? 'You’ve gone beyond the report.'
                : 'Accurate, but there’s more to say.'
          }
          en={en[s]}
          ru={ru[s]}
        />
      )}
    </>
  );
}
