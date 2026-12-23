import { useState } from 'react';
import { Hear } from '../StudioTools';
import { art, Hint, Line, Options, type SceneProps } from './Controls';

const sounds = [
  [
    'hour',
    '/aʊ/',
    'an',
    'The h is silent. The first sound is a vowel.',
    'H не произносится. Слово начинается с гласного звука.',
  ],
  [
    'hotel',
    '/h/',
    'a',
    'Here you hear the h. It is a consonant.',
    'Здесь h произносится. Это согласный звук.',
  ],
  ['umbrella', '/ʌ/', 'an', 'The u starts with a vowel sound.', 'Начальная u даёт гласный звук.'],
  [
    'uniform',
    '/j/',
    'a',
    'Start with the same sound as yes. That y sound is a consonant.',
    'Первый звук как в yes — согласный.',
  ],
  [
    'one-way ticket',
    '/w/',
    'a',
    'Say one aloud. It starts like won.',
    'Начало one звучит как в won. Первый звук согласный.',
  ],
  [
    'honest answer',
    '/ɒ/',
    'an',
    'The h is silent in honest. Listen for the vowel after it.',
    'В honest буква h не читается. Первый звук гласный.',
  ],
];
export function Sounds() {
  const [word, pick] = useState(0);
  const [answer, choose] = useState(-1);
  const [text, phoneme, article, en, ru] = sounds[word];
  const labels = ['a', 'an'];
  return (
    <>
      <h3>Which sound comes first?</h3>
      <Options
        label="Listen for the first sound"
        labels={sounds.map((s) => s[0])}
        value={word}
        onChange={(i) => {
          pick(i);
          choose(-1);
        }}
      />
      <div className="gx-friend">
        <p className="gx-line">
          <mark>{answer < 0 ? '___' : labels[answer]}</mark> {text}
        </p>
        <Hear sentence={text} />
      </div>
      <Options label="Article" labels={labels} value={answer} onChange={choose} />
      {answer < 0 ? (
        <Hint
          title="Try saying the word aloud."
          en="Listen to the start of the word. Try two words with the same first letter."
          ru="Произнесите слово. Найдите пару с одинаковой первой буквой, но разными звуками."
        />
      ) : (
        <>
          <Hint
            grade={labels[answer] === article}
            title={`${phoneme} → ${article} ${text}`}
            en={en}
            ru={ru}
          />
          <Line>{`${article} ${text}`}</Line>
        </>
      )}
    </>
  );
}

export function Replies({ id }: SceneProps) {
  const [mode, pick] = useState(id === 'c1_10' ? 2 : id === 'a2_22' ? 1 : 0);
  const [truth, change] = useState(1);
  const [negative, flip] = useState(true);
  const line =
    mode === 0
      ? negative
        ? 'Aren’t you tired?'
        : 'Are you tired?'
      : mode === 1
        ? negative
          ? 'You aren’t tired, are you?'
          : 'You’re tired, aren’t you?'
        : negative
          ? 'I’m not tired.'
          : 'I’m tired.';
  const reply =
    mode !== 2
      ? truth
        ? 'Yes, I am.'
        : 'No, I’m not.'
      : negative
        ? truth
          ? 'I am, though.'
          : 'Neither am I.'
        : truth
          ? 'So am I.'
          : 'I’m not, though.';
  return (
    <>
      <h3>Answer the fact</h3>
      <Options
        label="Conversation"
        labels={['Question', 'Tag question', 'Echo']}
        value={mode}
        onChange={pick}
      />
      <div className="gx-friend">
        <img alt="" src={art('hiker-1-blue')} />
        <Line>{line}</Line>
      </div>
      <div className="gs-row">
        <button className="gs-soft" onClick={() => flip(!negative)}>
          Switch positive / negative ↻
        </button>
        <Options
          label="How you feel"
          labels={['I’m not tired', 'I’m tired']}
          value={truth}
          onChange={change}
        />
      </div>
      <Line>{reply}</Line>
      <Hint
        title={mode === 2 ? 'Do you agree?' : 'Keep your answer true.'}
        en={
          [
            'Keep your mood fixed. Even after “Aren’t you tired?”, yes means you are tired. No means you aren’t.',
            'The tag changes polarity with the statement. Your answer still depends on how you actually feel.',
            'To share a positive statement, use “So am I”. To share a negative one, use “Neither am I”. If you feel differently, you can make the contrast with “though”.',
          ][mode]
        }
        ru={
          [
            'Если вы устали, ответьте Yes, I am даже на отрицательный вопрос. Смотрите на факт.',
            'Знак вопросительного хвостика меняется на противоположный. Ответ зависит от того, устали ли вы.',
            'So am I — «я тоже». Neither am I — «я тоже нет». Если вы не согласны, можно добавить though.',
          ][mode]
        }
      />
    </>
  );
}

export function Memory() {
  const [later, set] = useState(0);
  const [forgot, change] = useState(0);
  const frames = later
    ? [
        'A task to do',
        forgot ? 'Forgot the task' : 'Remembered in time',
        forgot ? 'Missed the call' : 'Made the call',
      ]
    : ['Made the call', 'A day passes', forgot ? 'No memory of it' : 'Can recall it'];
  return (
    <>
      <h3>Did the phone call happen?</h3>
      <Options label="Verb form" labels={['calling', 'to call']} value={later} onChange={set} />
      <div className="gx-sequence">
        {frames.map((text, i) => (
          <div key={text}>
            <h4>{['First', 'Then', 'Finally'][i]}</h4>
            <strong>{text}</strong>
          </div>
        ))}
      </div>
      <Options
        label="Memory"
        labels={later ? ['Remembered', 'Forgot'] : ['I remember', 'I don’t remember']}
        value={forgot}
        onChange={change}
      />
      <Line>
        {later
          ? forgot
            ? 'I forgot to call Jo.'
            : 'I remembered to call Jo.'
          : forgot
            ? 'I don’t remember calling Jo.'
            : 'I remember calling Jo.'}
      </Line>
      <Hint
        title={later && forgot ? 'The task was missed.' : 'The call happened in this story.'}
        en={
          later
            ? '“To call” names a task. In this story, forgetting means Jo never gets the call.'
            : 'Calling is the event I look back on. In this story the call is in the phone log. “I don’t remember calling” by itself leaves open whether the call happened.'
        }
        ru={
          later
            ? 'To call — задача. Если забыли, звонка не было.'
            : 'В этой истории звонок есть в журнале. Сама по себе фраза «не помню, как звонил» не даёт уверенности, что звонок был.'
        }
      />
    </>
  );
}

export function Actor({ id }: SceneProps) {
  const [mode, set] = useState(id === 'c2_11' ? 2 : id === 'c1_17' ? 1 : 0);
  const [subject, pick] = useState(1);
  const start = [
    'Walking into the gallery,',
    'Having bought a ticket,',
    'The doors having opened,',
  ][mode];
  const tail = ['the painting came into view.', 'I saw the painting.'][subject];
  const correct = !!subject || mode === 2;
  return (
    <>
      <h3>Who is doing the first action?</h3>
      <Options
        label="Opening phrase"
        labels={['Walking', 'Having bought', 'Doors opening']}
        value={mode}
        onChange={set}
      />
      <p className="gx-line">
        <u>{start}</u> <mark>{tail}</mark>
      </p>
      <Options
        label="Main subject"
        labels={['The painting', 'I']}
        value={subject}
        onChange={pick}
      />
      <div className="gx-friend">
        <img alt="" src={subject ? art('hiker-0-red') : '/lessons/waves0.svg'} />
        <strong>
          {mode === 2
            ? 'The doors opened.'
            : `${subject ? 'I' : 'The painting'} ${mode ? 'bought a ticket.' : 'walked in.'}`}
        </strong>
      </div>
      <Hint
        grade={correct}
        title={
          mode === 2
            ? 'The opening has its own subject.'
            : correct
              ? 'Both actions share a subject.'
              : 'That painting has been busy!'
        }
        en={
          mode === 2
            ? 'The opening phrase names its own subject, “the doors”. The main clause is free to have a different subject.'
            : correct
              ? 'I perform both actions. Switch to the painting and see which action is accidentally assigned to it.'
              : 'The opening phrase borrows the main subject. A painting can’t do that action. Choose “I” or supply the opening with its own subject.'
        }
        ru={
          mode === 2
            ? 'У оборота есть своё подлежащее — the doors. В главной части можно выбрать другое.'
            : correct
              ? 'Оба действия относятся к I. Замените подлежащее на the painting и проследите за смыслом.'
              : 'У оборота нет своего подлежащего. Выходит, что действие совершила картина. Поставьте I в начале главной части.'
        }
      />
    </>
  );
}

export function Rhetoric() {
  const [mode, pick] = useState(0);
  const [invert, swap] = useState(false);
  const pair = invert ? ['us', 'the city'] : ['the city', 'us'];
  const subject = invert ? 'We' : 'The city';
  const phrase = [
    `${subject} shaped ${pair[1]}, and ${invert ? 'the city' : 'we'} shaped ${pair[0]}.`,
    'We walked. We listened. We learnt.',
    'We walked, listened and learnt.',
  ][mode];
  return (
    <>
      <h3>What makes a line memorable?</h3>
      <Options
        label="Pattern"
        labels={['Mirror', 'Repeat', 'Build in threes']}
        value={mode}
        onChange={pick}
      />
      <div className="gx-sequence">
        {(mode === 0
          ? [subject, 'shaped', pair[1]]
          : mode === 1
            ? ['We walked', 'We listened', 'We learnt']
            : ['walked', 'listened', 'learnt']
        ).map((part, i) => (
          <div key={part}>
            <h4>{mode === 0 ? ['A', '→', 'B'][i] : i + 1}</h4>
            <b>{part}</b>
          </div>
        ))}
      </div>
      {mode === 0 && (
        <div className="gs-row">
          <span>Now reverse the roles · B → A</span>
          <button className="gs-soft" onClick={() => swap(!invert)}>
            Swap the opening ↔
          </button>
        </div>
      )}
      <Line>{phrase}</Line>
      <Hint
        title={['Chiasmus · A B / B A', 'Anaphora · same opening', 'Tricolon · three beats'][mode]}
        en={
          [
            'Each side becomes the subject in turn. Swapping the opening changes which influence you hear first.',
            '“We” marks the start of each thought. Listen for the repeated beat and compare it with a single list.',
            'The repeated subject disappears. The three verbs still form a balanced sequence. Devices can overlap.',
          ][mode]
        }
        ru={
          [
            'Действующие лица меняются ролями. От первого предложения зависит, чьё влияние мы сначала замечаем.',
            'Повтор We в начале каждой фразы придаёт ей ритм.',
            'Три глагола создают ритмический ряд даже без повтора подлежащего.',
          ][mode]
        }
      />
    </>
  );
}
