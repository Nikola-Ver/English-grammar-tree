// Group only rules that can teach a distinction through the same change to the scene.
export const experiments = {
  commas: ['Two commas', 'b2_17', 'c1_12', 'b1_22'],
  articles: ['Whose bag?', 'a1_06'],
  tickets: ['The ticket machine', 'a2_12', 'a2_13', 'b2_24'],
  clock: ['The arrival clock', 'b1_06', 'b1_07', 'b2_01', 'b1_24', 'b1_25'],
  film: ['A change of plan', 'b2_13'],
  cleft: ['Correct the rumour', 'c1_05'],
  evidence: ['The evidence desk', 'c2_05'],
  distance: ['Near and far', 'a1_15', 'a1_16'],
  ownership: ['Lost property', 'a1_13', 'a1_23', 'a1_25'],
  map: ['A walk through town', 'a1_17', 'a1_24'],
  scales: ['The baggage limit', 'a2_15', 'a2_16', 'a2_27'],
  luggage: ['At the check-in desk', 'a2_18', 'a2_19', 'b2_28'],
  time: ['The length of a journey', 'a2_21', 'b1_04', 'c2_14'],
  week: ['The week so far', 'b1_01', 'b1_02', 'b1_03'],
  crossing: ['The sailing forecast', 'b1_08', 'b1_09', 'b1_10', 'b1_11', 'c2_01'],
  rewind: ['Rewind the journey', 'b2_07', 'b2_08', 'b2_15', 'c1_04', 'c2_02'],
  clues: ['The missing passenger', 'b2_03', 'b2_04', 'b2_06'],
  voice: [
    'Change the camera angle',
    'b1_12',
    'b1_13',
    'b1_14',
    'b1_29',
    'b2_09',
    'b2_10',
    'c1_14',
    'c1_15',
  ],
  question: ['The missing detail', 'a1_20', 'a2_28', 'b1_16', 'c2_20'],
  inversion: ['Move the spotlight', 'c1_01', 'c1_02', 'c2_03', 'c2_04'],
  tone: ['Read the room', 'a2_14', 'c2_07', 'c2_08'],
  link: ['Against expectations', 'b1_23', 'c2_06', 'c2_16', 'c2_17'],
  report: ['The reporter’s notebook', 'b1_15', 'b2_21', 'c2_15'],
  sounds: ['The first sound', 'a1_05'],
  replies: ['Answer the fact', 'a1_04', 'a2_22', 'c1_10'],
  memory: ['The phone log', 'b2_12'],
  actor: ['The accidental actor', 'c1_16', 'c1_17', 'c2_11'],
  rhetoric: ['The rhythm of a sentence', 'c2_09'],
} as const;

export type ExperimentId = keyof typeof experiments;
export const activityByRule: Partial<Record<string, ExperimentId>> = {};
for (const kind of Object.keys(experiments) as ExperimentId[]) {
  const [, ...ids] = experiments[kind];
  for (const id of ids) activityByRule[id] = kind;
}
