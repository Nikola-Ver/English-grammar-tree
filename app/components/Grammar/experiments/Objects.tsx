import { useState } from 'react';
import { art, Board, Hint, Line, Options, type SceneProps, Slider } from './Controls';

export function Distance({ id }: SceneProps) {
  const [far, move] = useState(0);
  const [more, set] = useState(0);
  const word = far ? (more ? 'Those' : 'That') : more ? 'These' : 'This';
  const there = id === 'a1_16';
  return (
    <>
      <h3>What can you see from here?</h3>
      <Board>
        <div className="gx-far" data-far={!!far}>
          <img src={art('case-0')} alt="Yellow bag" />
          {!!more && <img src={art('case-1')} alt="Red bag" />}
        </div>
      </Board>
      <div className="gs-row">
        <Options
          label="Distance"
          labels={['Beside me', 'Over there']}
          value={far}
          onChange={move}
        />
        <Options label="Number" labels={['One bag', 'Two bags']} value={more} onChange={set} />
      </div>
      <Line>
        {there
          ? `There ${more ? 'are two bags' : 'is a bag'} ${far ? 'over there' : 'beside me'}.`
          : `${word} ${more ? 'bags are' : 'bag is'} mine.`}
      </Line>
      <Hint
        title={
          there
            ? 'There is one · There are two'
            : `${word} · ${far ? 'far' : 'near'} · ${more ? 'plural' : 'singular'}`
        }
        en={
          there
            ? 'The first “there” introduces what exists. “Over there” gives a location. Moving the bags changes the location, while their number controls is or are.'
            : 'Move the bags without changing their number. Then change the number without moving them. English marks both choices in a single word.'
        }
        ru={
          there
            ? 'Первое there вводит предмет. Over there обозначает место. Выбор is или are зависит от количества.'
            : 'Меняйте расстояние и количество по очереди. В одном слове закодированы оба признака — близость и число.'
        }
      />
    </>
  );
}

export function Ownership({ id }: SceneProps) {
  const [people, set] = useState(0);
  const [many, count] = useState(0);
  const owner = people ? 'girls’' : 'girl’s';
  const thing = many ? 'bags' : 'bag';
  const whose = people ? 'their' : 'her';
  const solo = people ? 'theirs' : 'hers';
  return (
    <>
      <h3>Who owns the luggage?</h3>
      <Board>
        <div className="gx-pair">
          <img alt="Jo" src={art('hiker-0-red')} />
          {!!people && <img alt="Ana" src={art('hiker-2-blue')} />}
        </div>
        <b>→</b>
        <div className="gx-pair">
          <img alt="One bag" src={art('case-2')} />
          {!!many && <img alt="Another bag" src={art('case-1')} />}
        </div>
      </Board>
      <div className="gs-row">
        <Options label="Owners" labels={['One girl', 'Two girls']} value={people} onChange={set} />
        <Options label="Luggage" labels={['One bag', 'Two bags']} value={many} onChange={count} />
      </div>
      <p className="gx-line">
        The <mark>{owner}</mark> {thing} → <mark>{whose}</mark> {thing}
      </p>
      <Line>{`${many ? 'These bags are' : 'This bag is'} ${solo}.`}</Line>
      {id === 'a1_23' ? (
        <Hint
          title="Watch the apostrophe."
          en="Give one girl two bags. The apostrophe stays before s. Give two girls one shared bag and the apostrophe moves after the plural s."
          ru="У одной девочки может быть две сумки. Место апострофа зависит от числа владельцев, а не от количества сумок."
        />
      ) : (
        <Hint
          title={`${whose} + noun · ${solo} stands alone`}
          en="Choose the owner first. Then look for a noun after the possessive. Changing the number of bags affects is or are, while the owner stays the same."
          ru="Сначала найдите владельца. Перед существительным нужны her или their, без него — hers или theirs. Количество сумок меняет is или are."
        />
      )}
    </>
  );
}

const locations = [
  ['At the gate', 9, 66],
  ['On the bridge', 36, 44],
  ['In the park', 59, 44],
  ['Next to the café', 79, 70],
  ['In the café', 90, 35],
] as const;
export function Town({ id }: SceneProps) {
  const [spot, pick] = useState(1);
  const [moving, mode] = useState(id === 'a1_24' ? 1 : 0);
  const [place, x, y] = locations[spot];
  const route = [
    'to the gate',
    'across the bridge',
    'through the park',
    'past the café',
    'into the café',
  ][spot];
  const [startX, startY] = [
    [1, 66],
    [22, 44],
    [45, 44],
    [70, 70],
    [79, 70],
  ][spot];
  const [endX, endY] = [
    [9, 66],
    [45, 44],
    [74, 44],
    [98, 70],
    [90, 35],
  ][spot];
  return (
    <>
      <h3>Where is Jo? Where is she going?</h3>
      <svg
        className="gx-bridge"
        viewBox="0 0 600 200"
        role="img"
        aria-label={moving ? `Jo walks ${route}` : place}
      >
        <rect width="600" height="200" fill="#dfce98" />
        <path d="M118 0h337v200H118z" fill="#93b276" />
        <path d="M182 0q48 87 0 200h51q48-114 0-200Z" fill="#539dae" />
        <path
          d="M0 132h72l54-44h313l30 52h131M470 140l70-70"
          stroke="#fff1d2"
          fill="none"
          strokeWidth="22"
        />
        <path d="M152 70h113v36H152z" fill="#985842" />
        <path d="M155 88h108" stroke="#d69664" strokeWidth="27" strokeDasharray="9 3" />
        {[300, 345, 405].map((x) => (
          <g key={x} fill="#326e55">
            <circle cx={x} cy="43" r="21" />
            <circle cx={x - 6} cy="147" r="24" />
          </g>
        ))}
        <path
          d="M26 145V86h53v59M35 88V64m34 24V64"
          fill="none"
          stroke="#574339"
          strokeWidth="10"
        />
        <rect
          x="486"
          y="23"
          width="100"
          height="87"
          rx="8"
          fill="#f3b573"
          stroke="#804938"
          strokeWidth="4"
        />
        <path d="M485 36h103" stroke="#a53929" strokeWidth="22" strokeDasharray="14 8" />
        {moving === 1 && (
          <>
            <circle cx={startX * 6} cy={startY * 2} r="9" fill="#fff" />
            <path
              d={`M${startX * 6} ${startY * 2}L${endX * 6} ${endY * 2}`}
              stroke="#54399c"
              strokeWidth="6"
              strokeDasharray="8 5"
            />
            <path
              d="M-12-10 0 0-12 10"
              fill="none"
              stroke="#54399c"
              strokeWidth="6"
              transform={`translate(${endX * 6} ${endY * 2}) rotate(${spot === 4 ? -46 : 0})`}
            />
          </>
        )}
        {!moving && (
          <circle cx={x * 6} cy={y * 2} r="14" fill="#54399c" stroke="white" strokeWidth="4" />
        )}
      </svg>
      <Options label="Map mode" labels={['Position', 'Route']} value={moving} onChange={mode} />
      <Options
        label="Landmark"
        labels={['Gate', 'Bridge', 'Park', 'Café exterior', 'Café interior']}
        value={spot}
        onChange={pick}
      />
      <Line>{moving ? `Jo walks ${route}.` : `Jo is ${place.toLowerCase()}.`}</Line>
      <Hint
        title={`${place} → ${route}`}
        en="Trace the arrow from the white dot. A position tells you where to find Jo. A route tells you about her path. Going past a café leaves her outside, while into takes her inside."
        ru="Точка показывает место, стрелка — маршрут от белой отметки. Past означает «мимо», into — «внутрь». Сравните on the bridge и across the bridge."
      />
    </>
  );
}

export function Scales({ id }: SceneProps) {
  const [weight, weigh] = useState(9);
  const [limit, allow] = useState(8);
  const [task, change] = useState(id === 'a2_15' ? 0 : id === 'a2_16' ? 1 : 2);
  const a = weight === 8 ? 'as heavy as' : weight < 8 ? 'lighter than' : 'heavier than';
  const rank =
    weight > 12
      ? 'the heaviest'
      : weight === 12
        ? 'joint heaviest'
        : weight === 8
          ? 'joint lightest'
          : weight < 8
            ? 'the lightest'
            : 'in the middle';
  const fit = weight <= limit;
  return (
    <>
      <h3>How heavy is the red bag?</h3>
      <div className="gx-weights">
        {[8, weight, 12].map((w, i) => (
          <div key={['gold', 'red', 'blue'][i]}>
            <img src={art(`case-${i}`)} alt={['Yellow', 'Red', 'Blue'][i]} />
            <b>{w} kg</b>
            <progress aria-label={`${['Yellow', 'Red', 'Blue'][i]} bag`} max={16} value={w} />
          </div>
        ))}
      </div>
      <Slider
        label="Red bag"
        value={weight}
        min={4}
        max={16}
        display={`${weight} kg`}
        onChange={weigh}
      />
      <Options
        label="Comparison"
        labels={['Compare two', 'Rank all three', 'Check the limit']}
        value={task}
        onChange={change}
      />
      {task === 2 && (
        <Slider
          label="Cabin limit"
          value={limit}
          min={5}
          max={14}
          display={`${limit} kg`}
          onChange={allow}
        />
      )}
      <Line>
        {'The red bag is ' +
          [
            `${a} the yellow one`,
            rank,
            fit ? 'light enough to take on board' : 'too heavy to take on board',
          ][task] +
          '.'}
      </Line>
      <Hint
        title={
          [
            'Two bags · than or as … as',
            'One position in a group',
            fit ? 'Allowed on board' : 'Over the limit',
          ][task]
        }
        en={
          [
            'Being heavier than yellow doesn’t tell you whether red beats blue. Match yellow at 8 kg to express equality.',
            'A superlative ranks the whole set. Try 10 kg. Red beats yellow but blue still weighs more.',
            'Keep the bag fixed and move the limit. The bag can be heavy and still be light enough for this flight.',
          ][task]
        }
        ru={
          [
            'Сравниваем только с жёлтой сумкой. При равном весе используем as heavy as.',
            'Сравниваем со всей группой. При 10 кг красная тяжелее жёлтой, но легче синей.',
            'Не меняя вес, сдвиньте лимит. Too и enough сравнивают свойство с конкретной целью.',
          ][task]
        }
      />
    </>
  );
}

export function Luggage({ id }: SceneProps) {
  const [n, set] = useState(2);
  const [mode, pick] = useState(id === 'b2_28' ? 2 : 0);
  const part = ['', 'A quarter', 'Half', 'Three quarters', 'All'][n];
  const text = [
    `How many bags are ready? ${n} ${n === 1 ? 'bag' : 'bags'}.`,
    `How much luggage is ready? ${n * 5} kg of luggage.`,
    `${part} of the luggage is ready. ${part} of the bags are ready.`,
  ][mode];
  return (
    <>
      <h3>Four bags, five kilos each</h3>
      <Board>
        {['A', 'B', 'C', 'D'].map((v, i) => (
          <div className="gx-pack" data-dim={i >= n} key={v}>
            <img alt="" src={art(`case-${i % 3}`)} />
            <b>
              {i < n ? '✓ ' : ''}
              {v}
            </b>
          </div>
        ))}
      </Board>
      <Slider label="Bags packed" min={1} max={4} display={`${n} / 4`} value={n} onChange={set} />
      <Options
        label="Measure"
        labels={['Count items', 'Weigh luggage', 'Show fraction']}
        value={mode}
        onChange={pick}
      />
      <Line>{text}</Line>
      <Hint
        title={mode === 2 ? 'One fraction, two verbs' : 'One load, two ways to measure it'}
        en={
          mode === 2
            ? 'Look beyond the fraction. “Luggage” is a mass noun. “Bags” names separate items, so a plural verb fits.'
            : 'Count individual bags or pieces of luggage. Weigh the same things together and use much with luggage.'
        }
        ru={
          mode === 2
            ? 'Смотрите на слово после of. Luggage — неисчисляемое, bags — множественное число.'
            : 'Багаж можно взвесить (how much luggage) или сосчитать отдельные места (how many bags).'
        }
      />
    </>
  );
}
