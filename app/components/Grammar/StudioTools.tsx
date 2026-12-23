import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Variant } from '../../data/lessons';
import { canSpeak, speak } from '../../practice/speech';
import { copyToClipboard } from '../../utils/clipboard';

const iconPaths = {
  next: 'M5 12h14m-6-6 6 6-6 6',
  prev: 'M19 12H5m6-6-6 6 6 6',
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  save: 'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4Z',
  ok: 'm4 12 5 5L20 6',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  play: 'm7 4 12 8-12 8Z',
  hint: 'M9 21h6m-5-4c0-4-5-4-5-9a7 7 0 1 1 14 0c0 5-5 5-5 9Z',
  stack: 'm2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  back: 'M10 5 4 11l6 6M4 11h10q6 0 6 7',
};

export function Glyph({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg className="gs-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}

export function Copy({ text, label }: { text: string | null; label: string }) {
  const { t } = useTranslation();
  const [ok, setOk] = useState(false);
  if (!text) return null;
  return (
    <button
      className="gs-soft"
      onClick={async () => {
        await copyToClipboard(text);
        setOk(true);
        setTimeout(() => setOk(false), 1800);
      }}
    >
      {ok ? t('copied') : label}
    </button>
  );
}

export function Formula({ variant }: { variant: Variant }) {
  return (
    <div className="gs-formula" lang="en">
      {(variant.formula ?? variant.roles).map((part, i) => (
        <span key={`${part}-${variant.parts.slice(0, i).join(' ')}`}>{part}</span>
      ))}
    </div>
  );
}

export function Hear({ sentence }: { sentence: string }) {
  const { t } = useTranslation();
  return canSpeak() ? (
    <button
      className="gs-round"
      aria-label={t('studio.listen')}
      title={t('studio.listen')}
      onClick={() => speak(sentence)}
    >
      <Glyph name="play" />
    </button>
  ) : null;
}
