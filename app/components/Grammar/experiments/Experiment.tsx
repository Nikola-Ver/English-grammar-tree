import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { type ExperimentId, experiments } from '../../../data/experiments';
import { Glyph } from '../StudioTools';
import { Russian, type SceneProps } from './Controls';
import { Inversion, Link, Question, Tone, Voice } from './Language';
import { Actor, Memory, Replies, Rhetoric, Sounds } from './Listening';
import { Distance, Luggage, Ownership, Scales, Town } from './Objects';
import { Articles, Cleft, Clock, Commas, Evidence, Film, Tickets } from './Originals';
import { Clues, Forecast, Journey, Report, Rewind, Week } from './Time';
import './Experiment.css';

const components: Record<ExperimentId, ComponentType<SceneProps>> = {
  commas: Commas,
  articles: Articles,
  tickets: Tickets,
  clock: Clock,
  film: Film,
  cleft: Cleft,
  evidence: Evidence,
  distance: Distance,
  ownership: Ownership,
  map: Town,
  scales: Scales,
  luggage: Luggage,
  time: Journey,
  week: Week,
  crossing: Forecast,
  rewind: Rewind,
  clues: Clues,
  voice: Voice,
  question: Question,
  inversion: Inversion,
  tone: Tone,
  link: Link,
  report: Report,
  sounds: Sounds,
  replies: Replies,
  memory: Memory,
  actor: Actor,
  rhetoric: Rhetoric,
};
interface Props extends SceneProps {
  kind: ExperimentId;
  ru: boolean;
  toggle: () => void;
  tryExample: () => void;
}
export default function Experiment({ id, kind, ru, toggle, tryExample }: Props) {
  const { t } = useTranslation();
  const Scene = components[kind];
  return (
    <section className="gx" aria-label={experiments[kind][0]}>
      <div className="gs-row">
        <h4 lang="en">{experiments[kind][0]}</h4>
        <button className="gs-soft" onClick={toggle} lang={ru ? 'en' : 'ru'}>
          {ru ? 'EN · English hints' : 'RU · Подсказка'}
        </button>
      </div>
      <div className="gx-scene" lang="en">
        <Russian.Provider value={ru}>
          <Scene id={id} />
        </Russian.Provider>
      </div>
      <div className="gs-row">
        <span className="gs-muted">{t('studio.exploreHint')}</span>
        <button className="gs-action" onClick={tryExample}>
          {t('studio.newExample')} <Glyph name="next" />
        </button>
      </div>
    </section>
  );
}
