import { createContext, type ReactNode, useContext } from 'react';
import { Hear } from '../StudioTools';

export const Russian = createContext(false);
export type SceneProps = { id: string };
export const art = (name: string) => `/lessons/experiments/${name}.svg`;

export function Hint({
  title,
  en,
  ru,
  grade,
}: {
  title: string;
  en: string;
  ru: string;
  grade?: boolean;
}) {
  const russian = useContext(Russian);
  return (
    <div
      role="status"
      className={grade === undefined ? 'gx-hint' : grade ? 'gs-success' : 'gs-warning'}
    >
      <strong>
        {grade === undefined ? '' : grade ? '✓ ' : '× '}
        {title}
      </strong>
      <p lang={russian ? 'ru' : 'en'}>{russian ? ru : en}</p>
    </div>
  );
}
export function Line({ children }: { children: string }) {
  return (
    <p className="gx-line" aria-live="polite">
      {children} <Hear sentence={children} />
    </p>
  );
}
export function Options({
  labels,
  value,
  onChange,
  label,
}: {
  labels: string[];
  value: number;
  onChange: (n: number) => void;
  label: string;
}) {
  return (
    <fieldset className="gx-options" aria-label={label}>
      {labels.map((text, i) => (
        <button
          type="button"
          className="gs-soft"
          key={text}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
        >
          {text}
        </button>
      ))}
    </fieldset>
  );
}
export function Slider({
  label,
  value,
  min = 0,
  max,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="gx-slider">
      <span>
        {label} <b>{display}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(e.currentTarget.valueAsNumber)}
      />
    </label>
  );
}
export function Board({ children, sea = false }: { children: ReactNode; sea?: boolean }) {
  return (
    <div className="gx-board" style={{ backgroundImage: `url(${art(sea ? 'ferry' : 'station')})` }}>
      {children}
    </div>
  );
}
