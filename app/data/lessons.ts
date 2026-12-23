// Travel scenes are shared across levels. Each variant gives the learner a different
// reason to speak. Parts double as the phrase tiles and align with the formula.
export const scenes = {
  bag: ['A tan travel bag sits on a station bench.', 'The same bag with its distinctive red tag.'],
  platform: [
    'A passenger train waits below a large station clock.',
    'A train under the clock in the cool light of early morning.',
  ],
  viaduct: [
    'A red train has left the station and is crossing a viaduct at sunset.',
    'A red train leaves the platform beneath a clock showing six.',
  ],
  coast: [
    'A red train just beyond the platform, heading towards the coast.',
    'A train crosses a high stone bridge in the evening.',
  ],
  waves: [
    'Foam breaks below a striped lighthouse on the cliffs.',
    'Huge waves and sea spray rise beside a lighthouse.',
  ],
  storm: [
    'Rain and lightning above a harbour and a lighthouse.',
    'The rain has cleared and a lighthouse shines over a quiet harbour.',
  ],
  people: [
    'A traveller faces the train, ready to board.',
    'Two friends stand together on the platform.',
  ],
  friends: ['Two travellers wait beside the train.', 'Three friends wait at the station.'],
  pair: [
    'Two suitcases sit on a station bench.',
    'A small green case and a larger brown one with a red tag.',
  ],
  tickets: [
    'A rail ticket for the six o’clock train.',
    'Two rail tickets for seats twelve and thirteen.',
  ],
} as const;
export interface Variant {
  art?: keyof typeof scenes;
  title: string;
  roles: string[];
  parts: string[];
  focus: number;
  why: string;
  formula?: string[];
  hints?: string[];
  caption?: string;
  headline?: string;
}
export type Trap = [title: string, before: string, after: string, why: string, tip?: string];
export type QuickCheck = [
  prompt: string,
  correct: string,
  distractor: string,
  why: string,
  hint?: string,
  reply?: string,
];
export interface Lesson {
  art: keyof typeof scenes;
  variants: [Variant, Variant];
  memory: string;
  traps: Trap[];
  deep?: { title: string; lead: string; points: [string, string, string][] };
  quiz?: QuickCheck;
}
export const lessons: Record<string, Lesson> = {
  a1_01: {
    art: 'people',
    variants: [
      {
        title: 'Just me',
        roles: ['subject', 'be', 'state'],
        parts: ['I', 'am', 'ready.'],
        focus: 1,
        why: 'Use am with I. English needs a verb even where Russian can simply say «Я готов» or «Я готова».',
        caption: 'One traveller · I',
        hints: [
          'I means the speaker. Always write it with a capital letter.',
          'I goes with am. In conversation, say “I’m ready”.',
          'Ready describes how the speaker feels. Swap it for tired, hungry or excited.',
        ],
        formula: ['I', 'am', 'description'],
      },
      {
        title: 'Our group',
        roles: ['subject', 'be', 'state'],
        parts: ['We', 'are', 'ready.'],
        focus: 1,
        why: 'Use are with we, you and they. For one train or one friend, use is. The train is ready.',
        caption: 'Two travellers · We',
        hints: [
          'We includes the speaker and at least one other person.',
          'We takes are. In conversation, “we are” often sounds like “we’re”.',
          'Ready stays the same for one person or a whole group. Only the verb changes.',
        ],
        formula: ['we / you / they', 'are', 'description'],
      },
    ],
    memory:
      'Time is money. Russian can say «Время — деньги». English needs is between the two nouns.',
    traps: [
      [
        'Just me',
        'I is ready.',
        'I am ready.',
        'Use am with I. English needs a verb even where Russian can simply say «Я готов» or «Я готова».',
      ],
    ],
  },
  a1_02: {
    art: 'viaduct',
    variants: [
      {
        title: 'One train',
        roles: ['subject', 'be + not', 'place'],
        parts: ['The train', 'isn’t', 'here.'],
        focus: 1,
        why: 'Put not after is. Shorten is not to isn’t. The train is already over the bridge.',
        formula: ['subject', 'is not', 'place'],
      },
      {
        title: 'Two friends',
        roles: ['subject', 'be + not', 'place'],
        parts: ['My friends', 'aren’t', 'here.'],
        focus: 1,
        why: 'Use aren’t with a plural subject. With I, say I’m not.',
        formula: ['subject', 'are not', 'place'],
      },
    ],
    memory: 'It ain’t over till it’s over. In standard English, the first part is “It isn’t over”.',
    traps: [
      [
        'One train',
        'The train doesn’t here.',
        'The train isn’t here.',
        'Put not after is. Shorten is not to isn’t. The train is already over the bridge.',
      ],
    ],
  },
  a1_03: {
    art: 'bag',
    variants: [
      {
        title: 'Statement',
        roles: ['subject', 'be', 'owner'],
        parts: ['This bag', 'is', 'yours.'],
        focus: 1,
        why: 'Start with the thing you are talking about. It is one bag, so choose is.',
        formula: ['subject', 'is', 'owner'],
      },
      {
        title: 'Question',
        roles: ['be', 'subject', 'owner'],
        parts: ['Is', 'this bag', 'yours?'],
        focus: 0,
        why: 'Move is in front of the subject to ask for confirmation. You already have a verb, so you don’t need do.',
        formula: ['is', 'subject', 'owner?'],
      },
    ],
    memory: 'Is that so? Put is first when you want to check.',
    traps: [
      [
        'Statement',
        'This bag are yours.',
        'This bag is yours.',
        'Start with the thing you are talking about. It is one bag, so choose is.',
      ],
    ],
  },
  a1_04: {
    art: 'people',
    variants: [
      {
        title: 'Are you ready?',
        roles: ['answer', 'subject', 'be'],
        parts: ['Yes,', 'I', 'am.'],
        focus: 2,
        why: 'Answer for yourself with I. In a short positive answer the final verb carries stress, so keep its full form.',
        formula: ['yes', 'subject', 'be (full form)'],
      },
      {
        title: 'Is it late?',
        roles: ['answer', 'subject', 'be'],
        parts: ['No,', 'it', 'isn’t.'],
        focus: 2,
        why: 'Repeat the verb from the question. A negative answer can end in a contraction.',
        formula: ['no', 'subject', 'be + not'],
      },
    ],
    memory:
      'Yes, we can! Repeat the helping verb at the end. With “Are we ready?” that gives “Yes, we are.”',
    traps: [
      [
        'Are you ready?',
        'Yes, I’m.',
        'Yes, I am.',
        'Answer for yourself with I. In a short positive answer the final verb carries stress, so keep its full form.',
      ],
    ],
  },
  a1_05: {
    art: 'bag',
    variants: [
      {
        title: 'One bag',
        roles: ['subject', 'verb', 'article', 'noun'],
        parts: ['I', 'found', 'a', 'bag.'],
        focus: 2,
        why: 'Say the first sound of bag. It starts with a consonant sound, so use a for one unspecified bag.',
        formula: ['a', 'singular noun starting with a consonant sound'],
      },
      {
        title: 'One hour',
        roles: ['subject', 'verb', 'article', 'noun'],
        parts: ['I', 'waited', 'an', 'hour.'],
        focus: 2,
        why: 'Hour begins with a vowel sound. The h is silent. Compare a university, which starts with a y sound.',
        formula: ['an', 'singular noun starting with a vowel sound'],
      },
    ],
    memory: 'An apple a day keeps the doctor away. Listen to an apple and a day.',
    traps: [
      [
        'One bag',
        'I found an bag.',
        'I found a bag.',
        'Say the first sound of bag. It starts with a consonant sound, so use a for one unspecified bag.',
      ],
    ],
  },
  a1_06: {
    art: 'bag',
    variants: [
      {
        title: 'First mention',
        roles: ['subject', 'past verb', 'article', 'noun'],
        parts: ['I', 'found', 'a', 'bag.'],
        why: 'Use “a” when you introduce one bag and the listener doesn’t yet know which one.',
        formula: ['a / an', 'singular countable noun'],
        caption: 'A bag on the bench',
        focus: 2,
        hints: [
          'The subject tells us who found it.',
          '“Found” is the past form of “find”.',
          'The article tells us whether the listener can identify the bag.',
          '“Bag” is a singular countable noun. It needs a determiner here.',
        ],
        headline: 'I found <mark>a bag</mark>.',
      },
      {
        title: 'Known bag',
        roles: ['subject', 'past verb', 'article', 'noun'],
        parts: ['I', 'found', 'the', 'bag.'],
        why: 'Use “the” when you both know which bag. Perhaps your friend has just asked you to look for it.',
        formula: ['the', 'identifiable noun'],
        caption: 'The bag with the red tag',
        focus: 2,
        hints: [
          'The subject tells us who found it.',
          '“Found” is the past form of “find”.',
          'The article tells us whether the listener can identify the bag.',
          '“Bag” is a singular countable noun. It needs a determiner here.',
        ],
        headline: 'I found <mark>the bag</mark>.',
      },
    ],
    memory:
      'A bird in the hand is worth two in the bush. A introduces one bird. The points to a hand or bush we can picture.',
    traps: [
      [
        'Missing article',
        'I found bag.',
        'I found a bag.',
        'A singular countable noun like “bag” usually needs a word such as “a”, “the” or “my”.',
        'Try putting “one” before the noun. A singular countable noun usually needs a determiner.',
      ],
      [
        'Vowel sounds',
        'I waited a hour.',
        'I waited an hour.',
        'The h in “hour” is silent. Choose “an” because the first sound is a vowel.',
        'Say it aloud. Compare “an hour” with “a university”.',
      ],
      [
        'Two determiners',
        'Where is the my bag?',
        'Where is my bag?',
        '“My” already identifies whose bag you mean. It fills the same position as “the”.',
        'Choose “my bag” or “the bag”.',
      ],
    ],
    deep: {
      title: 'Can the listener identify it?',
      lead: 'The article tells the listener how to find the thing you mean. You can know exactly which bag you saw and still say “a bag” if your listener has no way to identify it yet.',
      points: [
        [
          'Can I use “the” on first mention?',
          'Yes. Shared surroundings or a description can be enough. In a room with a single open window, the listener knows which one you mean.',
          'Could you close the window?',
        ],
        [
          'What if there is more than one?',
          'Use “a” when any one will do. If you mean a particular one, add enough information for the other person to find it.',
          'Pass me a pen. → Pass me the pen next to your cup.',
        ],
        [
          'When can I leave the article out?',
          'General plurals and uncountable nouns often take no article. Use “the” for an identifiable group or amount.',
          'I like coffee. → I like the coffee they serve here.',
        ],
      ],
    },
    quiz: [
      'I’ve lost my bag. Brown leather, red tag. Have you seen it?',
      'I think I’ve found the bag you mean.',
      'I think I’ve found bag you mean.',
      'You both know which bag the red tag identifies.',
      'Put an article before the singular noun “bag”. How specific is it?',
      'That’s it! The tickets are in the front pocket.',
    ],
  },
  a1_07: {
    art: 'viaduct',
    variants: [
      {
        title: 'In general',
        roles: ['subject', 'verb', 'noun phrase'],
        parts: ['I', 'love', 'trains.'],
        focus: 2,
        why: 'Leave out the article for plural things in general. The same applies to uncountable ideas like music.',
        formula: ['no article', 'plural noun'],
      },
      {
        title: 'One service',
        roles: ['subject', 'verb', 'noun phrase'],
        parts: ['I', 'love', 'the six o’clock train.'],
        focus: 2,
        why: 'Now we can identify the service. A particular train takes the even if it is the first mention.',
        formula: ['the', 'specific noun'],
      },
    ],
    memory: 'Money talks. General, uncountable money needs no article.',
    traps: [
      [
        'In general',
        'I love a trains.',
        'I love trains.',
        'Leave out the article for plural things in general. The same applies to uncountable ideas like music.',
      ],
    ],
  },
  a1_08: {
    art: 'coast',
    variants: [
      {
        title: 'Timetable',
        roles: ['subject', 'present verb', 'time'],
        parts: ['The train', 'leaves', 'at six.'],
        focus: 1,
        why: 'A timetable is a regular fact. One train is like it, so add s to leave.',
        formula: ['he / she / it', 'verb + s', 'time'],
      },
      {
        title: 'Routine',
        roles: ['subject', 'present verb', 'time'],
        parts: ['We', 'leave', 'at six.'],
        focus: 1,
        why: 'Use the plain form with I, you, we and they, even for the same routine.',
        formula: ['I / we / you / they', 'base verb', 'time'],
      },
    ],
    memory: 'Practice makes perfect. One subject, one s on makes.',
    traps: [
      [
        'Timetable',
        'The train leave at six.',
        'The train leaves at six.',
        'A timetable is a regular fact. One train is like it, so add s to leave.',
      ],
    ],
  },
  a1_09: {
    art: 'platform',
    variants: [
      {
        title: 'One service',
        roles: ['subject', 'do + not', 'base verb', 'place'],
        parts: ['It', 'doesn’t', 'stop', 'here.'],
        focus: 1,
        why: 'Does carries the ending for he, she or it. Keep stop in its plain form after doesn’t.',
        formula: ['he / she / it', 'doesn’t', 'base verb'],
      },
      {
        title: 'Several services',
        roles: ['subject', 'do + not', 'base verb', 'place'],
        parts: ['They', 'don’t', 'stop', 'here.'],
        focus: 1,
        why: 'Use don’t with they, we, you and I. The main verb still stays plain.',
        formula: ['we / you / they', 'don’t', 'base verb'],
      },
    ],
    memory: 'Money doesn’t grow on trees. The s goes on does.',
    traps: [
      [
        'One service',
        'It doesn’t stops here.',
        'It doesn’t stop here.',
        'Does carries the ending for he, she or it. Keep stop in its plain form after doesn’t.',
      ],
    ],
  },
  a1_10: {
    art: 'platform',
    variants: [
      {
        title: 'One train',
        roles: ['do or does', 'subject', 'base verb', 'place'],
        parts: ['Does', 'it', 'stop', 'here?'],
        focus: 0,
        why: 'Put does before he, she or it in a simple present question. The main verb loses its s.',
        formula: ['does', 'he / she / it', 'base verb?'],
      },
      {
        title: 'Several trains',
        roles: ['do or does', 'subject', 'base verb', 'place'],
        parts: ['Do', 'they', 'stop', 'here?'],
        focus: 0,
        why: 'Put do before I, you, we or they. Use the same plain verb after the subject.',
        formula: ['do', 'I / we / you / they', 'base verb?'],
      },
    ],
    memory: 'Do you see what I mean? Do goes before you.',
    traps: [
      [
        'One train',
        'Does it stops here?',
        'Does it stop here?',
        'Put does before he, she or it in a simple present question. The main verb loses its s.',
      ],
    ],
  },
  a1_11: {
    art: 'storm',
    variants: [
      {
        title: 'Opinion',
        roles: ['subject', 'verb', 'complement'],
        parts: ['I', 'think', 'it’s safe.'],
        focus: 1,
        why: 'Think means believe here. Use the simple form for your current opinion, even now.',
      },
      {
        title: 'Mental activity',
        roles: ['subject', 'verb', 'complement'],
        parts: ['I', 'am thinking', 'about the storm.'],
        focus: 1,
        why: 'Thinking about something is an activity. The continuous form lets us watch it unfold.',
      },
    ],
    memory: 'I see what you mean. Here see means understand, so it takes the simple present.',
    traps: [
      [
        'Opinion',
        'I am think it’s safe.',
        'I think it’s safe.',
        'Think means believe here. Use the simple form for your current opinion, even now.',
      ],
    ],
  },
  a1_12: {
    art: 'bag',
    variants: [
      {
        title: 'The owner',
        roles: ['subject', 'verb', 'object'],
        parts: ['She', 'found', 'the bag.'],
        focus: 0,
        why: 'She does the finding. Subject forms such as I, he, she, we and they usually come before the verb in a statement.',
      },
      {
        title: 'The finder',
        roles: ['subject', 'verb', 'object'],
        parts: ['The guard', 'found', 'her.'],
        focus: 2,
        why: 'After found, use the object form her. Compare I and me, he and him, they and them.',
      },
    ],
    memory:
      'You scratch my back, I’ll scratch yours. «Ты мне, я тебе». You and I take turns as subjects.',
    traps: [
      [
        'The owner',
        'Her found the bag.',
        'She found the bag.',
        'She does the finding. Subject forms such as I, he, she, we and they usually come before the verb in a statement.',
      ],
    ],
  },
  a1_13: {
    art: 'bag',
    variants: [
      {
        title: 'Her luggage',
        roles: ['subject', 'be', 'possessive', 'noun'],
        parts: ['This', 'is', 'her', 'bag.'],
        focus: 2,
        why: 'Her points to a female owner. Match the word to the owner, even if the thing is plural.',
        formula: ['her', 'noun'],
      },
      {
        title: 'Shared luggage',
        roles: ['subject', 'be', 'possessive', 'noun'],
        parts: ['This', 'is', 'their', 'bag.'],
        focus: 2,
        why: 'Their can refer to several owners of one bag, or to one person who uses they.',
        formula: ['their', 'noun'],
      },
    ],
    memory: 'My house, my rules. Use my before both singular and plural nouns.',
    traps: [
      [
        'Her luggage',
        'This is hers bag.',
        'This is her bag.',
        'Her points to a female owner. Match the word to the owner, even if the thing is plural.',
      ],
    ],
  },
  a1_14: {
    art: 'pair',
    variants: [
      {
        title: 'Regular',
        roles: ['number', 'plural noun', 'verb', 'place'],
        parts: ['Two', 'bags', 'are', 'on the bench.'],
        focus: 1,
        why: 'More than one bag takes s. After sounds such as s or sh, add es, as in boxes and brushes.',
      },
      {
        title: 'Irregular',
        roles: ['number', 'plural noun', 'verb', 'place'],
        parts: ['Two', 'children', 'are', 'at the station.'],
        focus: 1,
        why: 'Some plurals change inside the word. Learn child and children as a pair.',
        art: 'friends',
      },
    ],
    memory: 'Two heads are better than one. Two calls for a plural noun.',
    traps: [
      [
        'Regular',
        'Two bag are on the bench.',
        'Two bags are on the bench.',
        'More than one bag takes s. After sounds such as s or sh, add es, as in boxes and brushes.',
      ],
    ],
  },
  a1_15: {
    art: 'bag',
    variants: [
      {
        title: 'Close by',
        roles: ['pointing word', 'noun', 'be', 'owner'],
        parts: ['This', 'bag', 'is', 'mine.'],
        focus: 0,
        why: 'Use this for one thing near you and these for several. Both can come before a noun.',
        formula: ['this', 'singular noun', 'is'],
      },
      {
        title: 'Further away',
        roles: ['pointing word', 'noun', 'be', 'owner'],
        parts: ['Those', 'bags', 'are', 'yours.'],
        focus: 0,
        why: 'Use that for one thing further away and those for several. Match the verb to the number.',
        art: 'pair',
        formula: ['those', 'plural noun', 'are'],
      },
    ],
    memory: 'Those were the days. Those points to several days at a distance in time.',
    traps: [
      [
        'Close by',
        'These bag is mine.',
        'This bag is mine.',
        'Use this for one thing near you and these for several. Both can come before a noun.',
      ],
    ],
  },
  a1_16: {
    art: 'waves',
    variants: [
      {
        title: 'One landmark',
        roles: ['there', 'be', 'thing', 'place'],
        parts: ['There', 'is', 'a lighthouse', 'on the cliff.'],
        focus: 1,
        why: 'Introduce something new with there. One lighthouse takes is. Uncountable water also takes is.',
        formula: ['there is', 'one thing', 'place'],
      },
      {
        title: 'Many waves',
        roles: ['there', 'be', 'thing', 'place'],
        parts: ['There', 'are', 'huge waves', 'below it.'],
        focus: 1,
        why: 'Use are before the plural waves in standard writing. In quick conversation you may hear there’s before a list.',
        formula: ['there are', 'several things', 'place'],
      },
    ],
    memory: 'Where there’s smoke, there’s fire. Both nouns work like water here.',
    traps: [
      [
        'One landmark',
        'There are a lighthouse on the cliff.',
        'There is a lighthouse on the cliff.',
        'Introduce something new with there. One lighthouse takes is. Uncountable water also takes is.',
      ],
    ],
  },
  a1_17: {
    art: 'bag',
    variants: [
      {
        title: 'Surface',
        roles: ['subject', 'be', 'preposition', 'place'],
        parts: ['The bag', 'is', 'on', 'the bench.'],
        focus: 2,
        why: 'On describes contact with a surface. The bench supports the bag.',
      },
      {
        title: 'Location',
        roles: ['subject', 'be', 'preposition', 'place'],
        parts: ['The bag', 'is', 'at', 'the station.'],
        focus: 2,
        why: 'At treats the station as a point on a map. In the station places the bag inside the building.',
      },
    ],
    memory: 'Out of sight, out of mind. Picture in a box, on its lid and at the door.',
    traps: [
      [
        'Surface',
        'The bag is in the bench.',
        'The bag is on the bench.',
        'On describes contact with a surface. The bench supports the bag.',
      ],
    ],
  },
  a1_18: {
    art: 'platform',
    variants: [
      {
        title: 'Invitation',
        roles: ['base verb', 'direction', 'time'],
        parts: ['Step', 'aboard', 'now.'],
        focus: 0,
        why: 'Begin instructions with a plain verb. The listener is the unspoken subject. Please can soften a request.',
      },
      {
        title: 'Warning',
        roles: ['don’t', 'base verb', 'time'],
        parts: ['Don’t', 'board', 'yet.'],
        focus: 0,
        why: 'Add don’t before the plain verb to tell someone to avoid an action.',
      },
    ],
    memory:
      '«Семь раз отмерь, один раз отрежь». Measure twice, cut once. English starts each instruction with a verb.',
    traps: [
      [
        'Invitation',
        'To step aboard now.',
        'Step aboard now.',
        'Begin instructions with a plain verb. The listener is the unspoken subject. Please can soften a request.',
      ],
    ],
  },
  a1_19: {
    art: 'bag',
    variants: [
      {
        title: 'Ability',
        roles: ['subject', 'can', 'base verb', 'object'],
        parts: ['I', 'can', 'carry', 'that bag.'],
        focus: 1,
        why: 'Can expresses ability. Every subject takes can, followed directly by the plain verb.',
        formula: ['subject', 'can', 'base verb'],
      },
      {
        title: 'Permission',
        roles: ['subject', 'can', 'base verb', 'object'],
        parts: ['You', 'can’t', 'take', 'that bag.'],
        focus: 1,
        why: 'Here a guard refuses permission. Context tells you whether can’t concerns a rule or an ability.',
        formula: ['subject', 'can’t', 'base verb'],
      },
    ],
    memory: 'You can’t have it both ways. Can’t goes straight into have.',
    traps: [
      [
        'Ability',
        'I can to carry that bag.',
        'I can carry that bag.',
        'Can expresses ability. Every subject takes can, followed directly by the plain verb.',
      ],
    ],
  },
  a1_20: {
    art: 'platform',
    variants: [
      {
        title: 'Place',
        roles: ['question word', 'be', 'subject'],
        parts: ['Where', 'is', 'the next train?'],
        focus: 0,
        why: 'Where asks for a place. Put is before the subject. Expect a platform number or a location.',
        formula: ['where', 'is', 'subject?'],
      },
      {
        title: 'Time',
        roles: ['question word', 'be', 'subject'],
        parts: ['When', 'is', 'the next train?'],
        focus: 0,
        why: 'When asks for a time. Change just the opening word to change the information you want.',
        formula: ['when', 'is', 'subject?'],
      },
    ],
    memory: 'What’s the rush? What’s already contains is.',
    traps: [
      [
        'Place',
        'Where the next train is?',
        'Where is the next train?',
        'Where asks for a place. Put is before the subject. Expect a platform number or a location.',
      ],
    ],
  },
  a1_21: {
    art: 'friends',
    variants: [
      {
        title: 'Exact number',
        roles: ['number', 'unit', 'verb'],
        parts: ['Two', 'hundred', 'people boarded.'],
        focus: 1,
        why: 'For an exact number leave hundred and thousand unchanged. Put the counted noun straight after the number.',
      },
      {
        title: 'Estimate',
        roles: ['number', 'unit', 'verb'],
        parts: ['Hundreds', 'of', 'people boarded.'],
        focus: 0,
        why: 'For an estimate, use hundreds or thousands followed by of and a plural noun.',
      },
    ],
    memory: 'A picture is worth a thousand words. Even a thousand takes no s.',
    traps: [
      [
        'Exact number',
        'Two hundreds people boarded.',
        'Two hundred people boarded.',
        'For an exact number leave hundred and thousand unchanged. Put the counted noun straight after the number.',
      ],
    ],
  },
  a1_22: {
    art: 'platform',
    variants: [
      {
        title: 'Position',
        roles: ['article', 'ordinal', 'noun', 'verb'],
        parts: ['The', 'first', 'train', 'has arrived.'],
        focus: 1,
        why: 'An ordinal tells you the position in a series. One becomes first, two becomes second and three becomes third.',
      },
      {
        title: 'Later service',
        roles: ['article', 'ordinal', 'noun', 'verb'],
        parts: ['The', 'fourth', 'train', 'has arrived.'],
        focus: 1,
        why: 'Most later numbers take th. In a compound number change the last part only, as in twenty-fourth.',
      },
    ],
    memory: 'Third time lucky. Count attempts with first, second, third.',
    traps: [
      [
        'Position',
        'The oneth train has arrived.',
        'The first train has arrived.',
        'An ordinal tells you the position in a series. One becomes first, two becomes second and three becomes third.',
      ],
    ],
  },
  a1_23: {
    art: 'bag',
    variants: [
      {
        title: 'One traveller',
        roles: ['article', 'possessor', 'item', 'verb'],
        parts: ['The', 'traveller’s', 'bag', 'is here.'],
        focus: 1,
        why: 'Add apostrophe plus s to a singular owner. The bag belongs to one traveller.',
      },
      {
        title: 'Several travellers',
        roles: ['article', 'possessor', 'item', 'verb'],
        parts: ['The', 'travellers’', 'bags', 'are here.'],
        focus: 1,
        why: 'For a plural already ending in s, add only an apostrophe. An irregular plural takes ’s, as in children’s bags.',
        art: 'pair',
      },
    ],
    memory:
      'One person’s trash is another person’s treasure. Find the owner before placing the apostrophe.',
    traps: [
      [
        'One traveller',
        'The travellers bag is here.',
        'The traveller’s bag is here.',
        'Add apostrophe plus s to a singular owner. The bag belongs to one traveller.',
      ],
    ],
  },
  a1_24: {
    art: 'coast',
    variants: [
      {
        title: 'Destination',
        roles: ['subject', 'verb', 'preposition', 'place'],
        parts: ['We', 'travelled', 'to', 'the coast.'],
        focus: 2,
        why: 'To names the destination. It says where the journey led.',
      },
      {
        title: 'Route',
        roles: ['subject', 'verb', 'preposition', 'place'],
        parts: ['We', 'travelled', 'across', 'the bridge.'],
        focus: 2,
        why: 'Across takes you from one side to the other. Use through for an enclosed route such as a tunnel.',
      },
    ],
    memory:
      'All roads lead to Rome. «Все дороги ведут в Рим». Use to for the destination in English.',
    traps: [
      [
        'Destination',
        'We travelled at the coast.',
        'We travelled to the coast.',
        'To names the destination. It says where the journey led.',
      ],
    ],
  },
  a1_25: {
    art: 'bag',
    variants: [
      {
        title: 'Before a noun',
        roles: ['subject', 'be', 'possessive phrase'],
        parts: ['This', 'is', 'my bag.'],
        focus: 2,
        why: 'Use my, your, her, our or their before a noun. The noun tells us what belongs to someone.',
        formula: ['my / your / her', 'noun'],
      },
      {
        title: 'On its own',
        roles: ['subject', 'be', 'possessive phrase'],
        parts: ['This bag', 'is', 'mine.'],
        focus: 2,
        why: 'Mine already means my bag here. Yours, hers, ours and theirs can also stand alone. His works in both positions.',
        formula: ['noun', 'be', 'mine / yours / hers'],
      },
    ],
    memory: 'What’s mine is yours. Both possessives stand on their own.',
    traps: [
      [
        'Before a noun',
        'This is mine bag.',
        'This is my bag.',
        'Use my, your, her, our or their before a noun. The noun tells us what belongs to someone.',
      ],
    ],
  },
  a2_01: {
    art: 'coast',
    variants: [
      {
        title: 'Regular ending',
        roles: ['subject', 'past verb', 'place'],
        parts: ['We', 'waited', 'at the station.'],
        focus: 1,
        why: 'The wait is over. Add ed to wait. After a t or d the ending adds a syllable.',
        formula: ['subject', 'verb + ed', 'place'],
      },
      {
        title: 'Double consonant',
        roles: ['subject', 'past verb', 'place'],
        parts: ['We', 'stopped', 'on the bridge.'],
        focus: 1,
        why: 'Stop ends in one stressed short vowel and a single consonant. Double the p before ed.',
        formula: ['subject', 'double final p + ed', 'place'],
      },
    ],
    memory:
      'I came, I saw, I conquered. Only conquered follows the regular pattern. Say conquer, then add ed.',
    traps: [
      [
        'Regular ending',
        'We waitted at the station.',
        'We waited at the station.',
        'The wait is over. Add ed to wait. After a t or d the ending adds a syllable.',
      ],
    ],
  },
  a2_02: {
    art: 'viaduct',
    variants: [
      {
        title: 'Past',
        roles: ['subject', 'verb', 'direction'],
        parts: ['The train', 'went', 'over the bridge.'],
        focus: 1,
        why: 'Go changes to went for a finished journey. Learn go, went, gone together.',
      },
      {
        title: 'Usual route',
        roles: ['subject', 'verb', 'direction'],
        parts: ['The train', 'goes', 'past the clock.'],
        focus: 1,
        why: 'Goes is the present form for one train. Use gone only with a helper in a perfect tense.',
      },
    ],
    memory: 'Easy come, easy go. In the past, came and went.',
    traps: [
      [
        'Past',
        'The train goed over the bridge.',
        'The train went over the bridge.',
        'Go changes to went for a finished journey. Learn go, went, gone together.',
      ],
    ],
  },
  a2_03: {
    art: 'platform',
    variants: [
      {
        title: 'Missed it',
        roles: ['subject', 'did not', 'base verb', 'object'],
        parts: ['We', 'didn’t', 'catch', 'the train.'],
        focus: 1,
        why: 'Did carries the past time. After didn’t use catch, even though its past form is caught.',
        formula: ['subject', 'didn’t', 'base verb', 'object'],
      },
      {
        title: 'Made it',
        roles: ['subject', 'past verb', 'object'],
        parts: ['We', 'caught', 'the train.'],
        focus: 1,
        why: 'In an ordinary positive statement there is no did, so the main verb shows past time.',
        formula: ['subject', 'past verb', 'object'],
      },
    ],
    memory: 'I didn’t see that coming. See stays in its base form after didn’t.',
    traps: [
      [
        'Missed it',
        'We didn’t caught the train.',
        'We didn’t catch the train.',
        'Did carries the past time. After didn’t use catch, even though its past form is caught.',
      ],
    ],
  },
  a2_04: {
    art: 'bag',
    variants: [
      {
        title: 'Yes or no',
        roles: ['did', 'subject', 'base verb', 'object'],
        parts: ['Did', 'you', 'find', 'the bag?'],
        focus: 0,
        why: 'Use did before the subject. Find stays in the plain form because did marks the past.',
      },
      {
        title: 'Ask for a place',
        roles: ['question word', 'did', 'subject', 'verb phrase'],
        parts: ['Where', 'did', 'you', 'find it?'],
        focus: 0,
        why: 'Add the question word before did. Where asks for the location of the discovery.',
      },
    ],
    memory: 'Where did the time go? Did takes the past, so go stays go.',
    traps: [
      [
        'Yes or no',
        'Did you found the bag?',
        'Did you find the bag?',
        'Use did before the subject. Find stays in the plain form because did marks the past.',
      ],
    ],
  },
  a2_05: {
    art: 'people',
    variants: [
      {
        title: 'One person',
        roles: ['subject', 'past of be', 'place'],
        parts: ['I', 'was', 'on the platform.'],
        focus: 1,
        why: 'Use was with I, he, she and it to describe a past state or location.',
        formula: ['I / he / she / it', 'was', 'place'],
      },
      {
        title: 'Several people',
        roles: ['subject', 'past of be', 'place'],
        parts: ['We', 'were', 'on the platform.'],
        focus: 1,
        why: 'Use were with we, you and they. In a question move were to the front.',
        formula: ['we / you / they', 'were', 'place'],
      },
    ],
    memory: 'Those were the days. Plural days go with were.',
    traps: [
      [
        'One person',
        'I were on the platform.',
        'I was on the platform.',
        'Use was with I, he, she and it to describe a past state or location.',
      ],
    ],
  },
  a2_06: {
    art: 'storm',
    variants: [
      {
        title: 'Prediction',
        roles: ['subject', 'will', 'base verb', 'complement'],
        parts: ['The storm', 'will', 'pass', 'soon.'],
        focus: 1,
        why: 'Will can express what you think is going to happen. It stays the same for every subject.',
      },
      {
        title: 'Offer',
        roles: ['subject', 'will', 'base verb', 'complement'],
        parts: ['I', 'will', 'walk', 'you home.'],
        focus: 1,
        why: 'Here the speaker decides to help at the moment of speaking. In conversation I will usually becomes I’ll.',
      },
    ],
    memory: 'Where there’s a will, there’s a way. As a helper, will always takes the plain verb.',
    traps: [
      [
        'Prediction',
        'The storm will passes soon.',
        'The storm will pass soon.',
        'Will can express what you think is going to happen. It stays the same for every subject.',
      ],
    ],
  },
  a2_07: {
    art: 'platform',
    variants: [
      {
        title: 'Decision now',
        roles: ['subject', 'decision', 'base verb', 'object'],
        parts: ['I', 'will', 'take', 'the train.'],
        why: 'Use “will” for a decision you make as you speak. The bus is full, so you decide on the train.',
        formula: ['subject', 'will', 'base verb'],
        caption: 'A last-minute decision',
        focus: 1,
        hints: [
          '“I” is the person making the decision.',
          '“Will” often signals a decision on the spot. “Am going to” can signal an earlier plan.',
          'Use “take” in its base form after both patterns.',
          '“The train” tells us which form of transport the speaker has chosen.',
        ],
        headline: 'I<mark>’ll take</mark> the train.',
      },
      {
        title: 'Earlier plan',
        roles: ['subject', 'intention', 'base verb', 'object'],
        parts: ['I', 'am going to', 'take', 'the train.'],
        why: 'Use “be going to” to present an intention you already had. You decided on the train yesterday.',
        formula: ['subject', 'am / is / are', 'going to', 'base verb'],
        caption: 'A plan made yesterday',
        focus: 1,
        hints: [
          '“I” is the person making the decision.',
          '“Will” often signals a decision on the spot. “Am going to” can signal an earlier plan.',
          'Use “take” in its base form after both patterns.',
          '“The train” tells us which form of transport the speaker has chosen.',
        ],
        headline: 'I<mark>’m going to take</mark> the train.',
      },
    ],
    memory:
      'Where there’s a will, there’s a way. For an offer on the spot, say “I’ll do it”. For a plan, say “I’m going to do it”.',
    traps: [
      [
        'Extra “to”',
        'I’ll to buy a ticket.',
        'I’ll buy a ticket.',
        'After “will”, use the base verb directly. “To” belongs in the pattern “I’m going to buy”.',
        'Read the verb after “will” on its own. It should be the base form.',
      ],
      [
        'Missing “be”',
        'She going to leave.',
        'She is going to leave.',
        '“Going to” needs a form of “be” to carry the tense and agree with the subject.',
        'I am, you are, she is.',
      ],
      [
        'Two futures',
        'I will going to call.',
        'I will call.',
        'Use one future pattern at a time for this promise. “I’m going to call” would also work as a plan.',
        'Choose “will call” or “am going to call”.',
      ],
    ],
    deep: {
      title: 'When did you decide?',
      lead: 'Both forms can point to the same future event. The difference is often the way you present the decision to your listener. “I’ll” can sound like an offer. “I’m going to” suggests an intention you already have.',
      points: [
        [
          'Can both forms be right?',
          'Yes. If someone asks about dinner, “I’ll cook” can settle the question now. “I’m going to cook” can sound as if the plan was already in place.',
          '“What about dinner?” — “I’ll cook.”',
        ],
        [
          'What about predictions?',
          '“Going to” often draws attention to visible evidence. “Will” is common for a prediction based on judgement. Either can work in some contexts.',
          'Look at those clouds. It’s going to rain.',
        ],
        [
          'How do I ask or say no?',
          'Move “will” or the correct form of “be” before the subject for questions. For negatives, add “not” after that same verb.',
          'Will you come? / I won’t come. · Are you going to drive? / I’m not going to drive.',
        ],
      ],
    },
    quiz: [
      'There’s a queue. Could one of us check the departure board while I get the coffee?',
      'I’ll check it.',
      'I’ll to check it.',
      '“I’ll” makes an offer on the spot. Follow it with the base verb.',
      'After “will”, the verb can stand on its own.',
      'Thanks. Two coffees coming up.',
    ],
  },
  a2_08: {
    art: 'waves',
    variants: [
      {
        title: 'One wave',
        roles: ['subject', 'be', 'verb-ing', 'place'],
        parts: ['A wave', 'is', 'breaking', 'below us.'],
        focus: 1,
        why: 'To show an action in progress, pair is with a verb ending in ing. Match is to the single wave.',
        formula: ['one thing', 'is', 'verb-ing'],
      },
      {
        title: 'Several waves',
        roles: ['subject', 'be', 'verb-ing', 'place'],
        parts: ['Waves', 'are', 'breaking', 'below us.'],
        focus: 1,
        why: 'The action is still in progress. A plural subject changes is to are, while breaking stays the same.',
        formula: ['plural subject', 'are', 'verb-ing'],
      },
    ],
    memory: 'Time is running out. Running needs is to make the tense.',
    traps: [
      [
        'One wave',
        'A wave breaking below us.',
        'A wave is breaking below us.',
        'To show an action in progress, pair is with a verb ending in ing. Match is to the single wave.',
      ],
    ],
  },
  a2_09: {
    art: 'people',
    variants: [
      {
        title: 'Arrangement',
        roles: ['subject', 'be', 'verb-ing', 'time'],
        parts: ['We', 'are', 'leaving', 'at six.'],
        focus: 1,
        why: 'A booking or agreement makes this a personal arrangement. The time phrase puts leaving in the future.',
      },
      {
        title: 'Timetable',
        roles: ['subject', 'present verb', 'time'],
        parts: ['The train', 'leaves', 'at six.'],
        focus: 1,
        why: 'For the published timetable we often use the simple present, even for a future train.',
      },
    ],
    memory: 'See you later! Give the arrangement a time. We’re meeting at six.',
    traps: [
      [
        'Arrangement',
        'We leaving at six.',
        'We are leaving at six.',
        'A booking or agreement makes this a personal arrangement. The time phrase puts leaving in the future.',
      ],
    ],
  },
  a2_10: {
    art: 'viaduct',
    variants: [
      {
        title: 'Usual route',
        roles: ['subject', 'verb', 'place', 'time'],
        parts: ['We', 'cross', 'this bridge', 'every day.'],
        focus: 1,
        why: 'A repeated journey is a habit. Use the simple present with every day.',
      },
      {
        title: 'Today only',
        roles: ['subject', 'verb', 'place', 'time'],
        parts: ['We', 'are waiting', 'at the station', 'today.'],
        focus: 1,
        why: 'A temporary change to the routine suits the continuous form. The wait is in progress.',
      },
    ],
    memory:
      'Time flies. A general observation takes the simple present. Time is flying describes this particular evening.',
    traps: [
      [
        'Usual route',
        'We are cross this bridge every day.',
        'We cross this bridge every day.',
        'A repeated journey is a habit. Use the simple present with every day.',
      ],
    ],
  },
  a2_11: {
    art: 'waves',
    variants: [
      {
        title: 'Advice',
        roles: ['subject', 'should', 'base verb', 'place'],
        parts: ['You', 'should', 'stay', 'on the path.'],
        focus: 1,
        why: 'Should recommends a good idea. Follow it with the plain form of the verb.',
      },
      {
        title: 'Warning',
        roles: ['subject', 'should', 'base verb', 'place'],
        parts: ['You', 'shouldn’t', 'go', 'near the edge.'],
        focus: 1,
        why: 'Shouldn’t advises against something. A sign saying mustn’t would make it a prohibition.',
      },
    ],
    memory:
      'Better safe than sorry. «Бережёного Бог бережёт». To give advice, say “You should be careful.”',
    traps: [
      [
        'Advice',
        'You should to stay on the path.',
        'You should stay on the path.',
        'Should recommends a good idea. Follow it with the plain form of the verb.',
      ],
    ],
  },
  a2_12: {
    art: 'tickets',
    variants: [
      {
        title: 'Required',
        roles: ['subject', 'must', 'base verb', 'object'],
        parts: ['You', 'must', 'show', 'your ticket.'],
        focus: 1,
        why: 'Must makes an obligation explicit. Keep show in the plain form.',
      },
      {
        title: 'Forbidden',
        roles: ['subject', 'must', 'base verb', 'object'],
        parts: ['You', 'mustn’t', 'block', 'the doors.'],
        focus: 1,
        why: 'Mustn’t means it is forbidden. If something is optional, say you don’t have to do it.',
      },
    ],
    memory: 'What goes up must come down. Put come straight after must.',
    traps: [
      [
        'Required',
        'You must to show your ticket.',
        'You must show your ticket.',
        'Must makes an obligation explicit. Keep show in the plain form.',
      ],
    ],
  },
  a2_13: {
    art: 'tickets',
    variants: [
      {
        title: 'Required',
        roles: ['subject', 'have to', 'base verb', 'object'],
        parts: ['She', 'has to', 'show', 'her ticket.'],
        focus: 1,
        why: 'An external rule requires this. Have changes to has with she, he and it.',
        formula: ['she', 'has to', 'base verb'],
      },
      {
        title: 'Optional',
        roles: ['subject', 'have to', 'base verb', 'object'],
        parts: ['She', 'doesn’t have to', 'show', 'her passport.'],
        focus: 1,
        why: 'There is no requirement. Does carries the s, so have returns to its plain form.',
        formula: ['she', 'doesn’t have to', 'base verb'],
      },
    ],
    memory:
      'A man’s gotta do what a man’s gotta do. In careful English, “He has to do it”. Gotta is very informal.',
    traps: [
      [
        'Required',
        'She have to show her ticket.',
        'She has to show her ticket.',
        'An external rule requires this. Have changes to has with she, he and it.',
      ],
    ],
  },
  a2_14: {
    art: 'bag',
    variants: [
      {
        title: 'Past skill',
        roles: ['subject', 'could', 'base verb', 'object'],
        parts: ['I', 'could', 'lift', 'that bag easily.'],
        focus: 1,
        why: 'Could describes a general ability in the past. For a particular success, “managed to” is often clearer.',
      },
      {
        title: 'Polite request',
        roles: ['could', 'subject', 'base verb', 'object'],
        parts: ['Could', 'you', 'lift', 'that bag?'],
        focus: 0,
        why: 'Move could before you to ask for a favour politely. The request concerns now.',
      },
    ],
    memory: 'Could you give me a hand? A helping hand starts with could you.',
    traps: [
      [
        'Past skill',
        'I could lifted that bag easily.',
        'I could lift that bag easily.',
        'Could describes a general ability in the past. For a particular success, “managed to” is often clearer.',
      ],
    ],
  },
  a2_15: {
    art: 'pair',
    variants: [
      {
        title: 'Short adjective',
        roles: ['subject', 'be', 'comparative', 'than phrase'],
        parts: ['This bag', 'is', 'lighter', 'than mine.'],
        focus: 2,
        why: 'Compare two things. Add er to most short adjectives, then introduce the other thing with than.',
        formula: ['adjective + er', 'than', 'comparison'],
      },
      {
        title: 'Long adjective',
        roles: ['subject', 'be', 'comparative', 'than phrase'],
        parts: ['This bag', 'is', 'more expensive', 'than mine.'],
        focus: 2,
        why: 'With longer adjectives use more before the adjective. Use only one comparative marker.',
        formula: ['more', 'long adjective', 'than'],
      },
    ],
    memory:
      'Better late than never. «Лучше поздно, чем никогда». Better is the comparative of good.',
    traps: [
      [
        'Short adjective',
        'This bag is more lighter than mine.',
        'This bag is lighter than mine.',
        'Compare two things. Add er to most short adjectives, then introduce the other thing with than.',
      ],
    ],
  },
  a2_16: {
    art: 'viaduct',
    variants: [
      {
        title: 'Short adjective',
        roles: ['subject', 'be', 'the + superlative', 'noun phrase'],
        parts: ['This', 'is', 'the longest', 'bridge here.'],
        focus: 2,
        why: 'One bridge stands out in the whole group. Use the and add est to a short adjective.',
        formula: ['the', 'adjective + est', 'noun'],
      },
      {
        title: 'Long adjective',
        roles: ['subject', 'be', 'the + superlative', 'noun phrase'],
        parts: ['This', 'is', 'the most impressive', 'station here.'],
        focus: 2,
        why: 'For a longer adjective such as impressive, put the most before it.',
        formula: ['the most', 'long adjective', 'noun'],
      },
    ],
    memory: 'The best is yet to come. Best already means better than all the others.',
    traps: [
      [
        'Short adjective',
        'This is the most longest bridge here.',
        'This is the longest bridge here.',
        'One bridge stands out in the whole group. Use the and add est to a short adjective.',
      ],
    ],
  },
  a2_17: {
    art: 'bag',
    variants: [
      {
        title: 'Positive',
        roles: ['subject', 'verb', 'quantity', 'noun phrase'],
        parts: ['I', 'packed', 'some', 'snacks.'],
        focus: 2,
        why: 'Some suggests an unspecified amount. Use it in offers too, when you expect a positive response.',
        formula: ['positive verb', 'some', 'plural noun'],
      },
      {
        title: 'Negative',
        roles: ['subject', 'verb', 'quantity', 'noun phrase'],
        parts: ['I', 'didn’t pack', 'any', 'snacks.'],
        focus: 2,
        why: 'Any works naturally under a negative and in open questions. Here the number of snacks is zero.',
        formula: ['negative verb', 'any', 'plural noun'],
      },
    ],
    memory: 'You win some, you lose some. Some leaves the number open.',
    traps: [
      [
        'Negative',
        'I didn’t pack no snacks.',
        'I didn’t pack any snacks.',
        'In standard English, didn’t already makes the statement negative. Use any to keep the meaning “zero snacks”. You may hear two negatives together in some dialects.',
      ],
    ],
  },
  a2_18: {
    art: 'pair',
    variants: [
      {
        title: 'Countable',
        roles: ['question', 'noun', 'auxiliary', 'subject + verb'],
        parts: ['How many', 'bags', 'do', 'you have?'],
        focus: 0,
        why: 'Use many for plural things you can count separately. One bag, two bags.',
        formula: ['how many', 'plural noun', 'do you have?'],
      },
      {
        title: 'Uncountable',
        roles: ['question', 'noun', 'auxiliary', 'subject + verb'],
        parts: ['How much', 'luggage', 'do', 'you have?'],
        focus: 0,
        why: 'Use much for a mass noun. You can measure luggage in kilos or count pieces of luggage.',
        formula: ['how much', 'mass noun', 'do you have?'],
      },
    ],
    memory: 'How much is too much? Ask how many when you can count separate items.',
    traps: [
      [
        'Countable',
        'How much bags do you have?',
        'How many bags do you have?',
        'Use many for plural things you can count separately. One bag, two bags.',
      ],
    ],
  },
  a2_19: {
    art: 'pair',
    variants: [
      {
        title: 'Whole amount',
        roles: ['subject', 'verb', 'quantity', 'noun'],
        parts: ['We', 'brought', 'some', 'luggage.'],
        focus: 2,
        why: 'Luggage names the whole collection. It has no ordinary plural form in English.',
      },
      {
        title: 'Separate items',
        roles: ['subject', 'verb', 'quantity', 'noun'],
        parts: ['We', 'brought', 'two pieces of', 'luggage.'],
        focus: 2,
        why: 'Count the pieces or name the objects. Two bags means two separate items.',
      },
    ],
    memory: 'Less is more. Less luggage, fewer bags.',
    traps: [
      [
        'Whole amount',
        'We brought some luggages.',
        'We brought some luggage.',
        'Luggage names the whole collection. It has no ordinary plural form in English.',
      ],
    ],
  },
  a2_20: {
    art: 'tickets',
    variants: [
      {
        title: 'Clock time',
        roles: ['subject', 'verb', 'preposition', 'time'],
        parts: ['We', 'leave', 'at', 'six.'],
        focus: 2,
        why: 'Think of a clock time as one point. Use at for six, noon or midnight.',
        formula: ['at', 'clock time'],
      },
      {
        title: 'Day',
        roles: ['subject', 'verb', 'preposition', 'time'],
        parts: ['We', 'leave', 'on', 'Monday.'],
        focus: 2,
        why: 'Use on for a day or date. Zoom out to a month or year and use in, as in “in May”.',
        formula: ['on', 'day or date'],
      },
    ],
    memory: 'On the dot means exactly. We leave at six on the dot.',
    traps: [
      [
        'Clock time',
        'We leave in six o’clock.',
        'We leave at six o’clock.',
        'Think of a clock time as one point. Use at for six, noon or midnight.',
      ],
    ],
  },
  a2_21: {
    art: 'people',
    variants: [
      {
        title: 'Duration',
        roles: ['subject', 'verb', 'time word', 'time'],
        parts: ['We', 'have waited', 'for', 'two hours.'],
        focus: 2,
        why: 'For measures how long the wait lasts. The wait continues now.',
        formula: ['present perfect', 'for', 'duration'],
      },
      {
        title: 'Starting point',
        roles: ['subject', 'verb', 'time word', 'time'],
        parts: ['We', 'have waited', 'since', 'six.'],
        focus: 2,
        why: 'Since tells us when the wait began. To describe the start as a finished event, say we arrived two hours ago.',
        formula: ['present perfect', 'since', 'starting point'],
      },
    ],
    memory: 'Long time no see! For a long time gives a duration. Since Monday gives a start.',
    traps: [
      [
        'Duration',
        'We have waited since two hours.',
        'We have waited for two hours.',
        'For measures how long the wait lasts. The wait continues now.',
      ],
    ],
  },
  a2_22: {
    art: 'platform',
    variants: [
      {
        title: 'Positive statement',
        roles: ['statement', 'tag verb', 'pronoun'],
        parts: ['The train is late,', 'isn’t', 'it?'],
        focus: 1,
        why: 'A neutral confirmation tag commonly reverses the positive statement. Repeat is in the negative and replace the train with it.',
      },
      {
        title: 'Negative statement',
        roles: ['statement', 'tag verb', 'pronoun'],
        parts: ['It hasn’t left,', 'has', 'it?'],
        focus: 1,
        why: 'The statement is negative, so use a positive tag. Keep the first auxiliary, has.',
      },
    ],
    memory: 'Nice day, isn’t it? Hear the missing “It’s” before nice day.',
    traps: [
      [
        'Positive statement',
        'The train is late, doesn’t it?',
        'The train is late, isn’t it?',
        'A neutral confirmation tag commonly reverses the positive statement. Repeat is in the negative and replace the train with it.',
      ],
    ],
  },
  a2_23: {
    art: 'tickets',
    variants: [
      {
        title: 'Statement',
        roles: ['subject', 'have got', 'object'],
        parts: ['I', 'have got', 'a ticket.'],
        focus: 1,
        why: 'Have got is common in spoken British English for possession now. I’ve got and I have mean the same here.',
      },
      {
        title: 'Question',
        roles: ['have', 'subject', 'got', 'object'],
        parts: ['Have', 'you', 'got', 'a ticket?'],
        focus: 0,
        why: 'Move have to the front. With plain have you can also ask “Do you have a ticket?”',
      },
    ],
    memory: 'You’ve got a point. You’ve is short for you have.',
    traps: [
      [
        'Statement',
        'I has got a ticket.',
        'I have got a ticket.',
        'Have got is common in spoken British English for possession now. I’ve got and I have mean the same here.',
      ],
    ],
  },
  a2_24: {
    art: 'viaduct',
    variants: [
      {
        title: 'Regular',
        roles: ['subject', 'verb', 'manner'],
        parts: ['The train', 'moved', 'slowly.'],
        focus: 2,
        why: 'Slow describes the train. Slowly describes the way it moved. Many adverbs of manner end in ly.',
      },
      {
        title: 'Unchanged',
        roles: ['subject', 'verb', 'manner'],
        parts: ['The train', 'moved', 'fast.'],
        focus: 2,
        why: 'Fast is both an adjective and an adverb. Hard works the same way, while hardly means almost not.',
      },
    ],
    memory: 'Slowly but surely. Add ly to slow and sure to describe how something happens.',
    traps: [
      [
        'Regular',
        'The train moved with slowly.',
        'The train moved slowly.',
        'Slow describes the train. Slowly describes the way it moved. Many adverbs of manner end in ly.',
      ],
    ],
  },
  a2_25: {
    art: 'people',
    variants: [
      {
        title: 'Ordinary verb',
        roles: ['subject', 'frequency', 'verb', 'place'],
        parts: ['I', 'usually', 'arrive', 'early.'],
        focus: 1,
        why: 'Put a frequency word before an ordinary main verb. With an auxiliary it normally follows the first auxiliary.',
      },
      {
        title: 'With be',
        roles: ['subject', 'be', 'frequency', 'state'],
        parts: ['I', 'am', 'usually', 'early.'],
        focus: 2,
        why: 'When be is the main verb, the frequency word normally follows it.',
      },
    ],
    memory: '«Век живи — век учись». You never stop learning. Put never before the main verb stop.',
    traps: [
      [
        'Ordinary verb',
        'I arrive usually early.',
        'I usually arrive early.',
        'Put a frequency word before an ordinary main verb. With an auxiliary it normally follows the first auxiliary.',
      ],
    ],
  },
  a2_26: {
    art: 'bag',
    variants: [
      {
        title: 'Size and age',
        roles: ['article', 'size', 'age', 'noun'],
        parts: ['A', 'small', 'old', 'bag lay there.'],
        focus: 1,
        why: 'Put size before age when both describe the same thing. These adjectives build one description.',
      },
      {
        title: 'Age and colour',
        roles: ['article', 'age', 'colour', 'noun'],
        parts: ['An', 'old', 'brown', 'bag lay there.'],
        focus: 1,
        why: 'Age usually comes before colour. Add material closer to the noun, as in an old brown leather bag.',
      },
    ],
    memory:
      'The big bad wolf is a familiar exception. For an ordinary description, try a lovely little old house.',
    traps: [
      [
        'Size and age',
        'An old small bag lay there.',
        'A small old bag lay there.',
        'Both adjectives describe the same bag. The neutral order is size, then age. Speakers can reverse them for special emphasis.',
      ],
    ],
  },
  a2_27: {
    art: 'pair',
    variants: [
      {
        title: 'Beyond a limit',
        roles: ['subject', 'be', 'degree phrase', 'to + verb'],
        parts: ['The bag', 'is', 'too heavy', 'to lift.'],
        focus: 2,
        why: 'Too comes before an adjective and means a limit has been passed. I can’t lift it.',
        formula: ['too', 'adjective', 'to + verb'],
      },
      {
        title: 'Within the limit',
        roles: ['subject', 'be', 'degree phrase', 'to + verb'],
        parts: ['The bag', 'is', 'light enough', 'to lift.'],
        focus: 2,
        why: 'Enough follows an adjective. We have reached the point where lifting the bag is possible.',
        formula: ['adjective', 'enough', 'to + verb'],
      },
    ],
    memory:
      'Enough is enough. Put enough after a quality but before a thing, as in warm enough and enough time.',
    traps: [
      [
        'Beyond a limit',
        'The bag is heavy too to lift.',
        'The bag is too heavy to lift.',
        'Too comes before an adjective and means a limit has been passed. I can’t lift it.',
      ],
    ],
  },
  a2_28: {
    art: 'bag',
    variants: [
      {
        title: 'Unknown finder',
        roles: ['subject', 'past verb', 'object'],
        parts: ['Who', 'found', 'the bag?'],
        focus: 0,
        why: 'The answer replaces who as the subject. Say “Max found the bag”, then replace Max with who. No did is needed.',
        formula: ['who', 'past verb', 'object?'],
      },
      {
        title: 'Unknown object',
        roles: ['question word', 'did', 'subject', 'base verb'],
        parts: ['What', 'did', 'Max', 'find?'],
        focus: 0,
        why: 'Max is still the subject. What replaces the object, so put did before Max and use find.',
        formula: ['what', 'did', 'subject', 'base verb?'],
      },
    ],
    memory: 'Who knows? When who does the knowing, it needs no do.',
    traps: [
      [
        'Unknown finder',
        'Who did found the bag?',
        'Who found the bag?',
        'The answer replaces who as the subject. Say “Max found the bag”, then replace Max with who. No did is needed.',
      ],
    ],
  },
  b1_01: {
    art: 'viaduct',
    variants: [
      {
        title: 'Result',
        roles: ['subject', 'have or has', 'past participle', 'detail'],
        parts: ['The train', 'has', 'left', 'the station.'],
        focus: 1,
        why: 'The departure matters now because we can’t board. Match has to a singular subject and use the past participle left.',
        formula: ['he / she / it', 'has', 'past participle'],
      },
      {
        title: 'Experience',
        roles: ['subject', 'have or has', 'past participle', 'detail'],
        parts: ['We', 'have', 'visited', 'this station before.'],
        focus: 1,
        why: 'Have plus visited tells us about experience up to now. The exact date isn’t the point.',
        formula: ['I / we / you / they', 'have', 'past participle'],
      },
    ],
    memory:
      'Been there, done that. Say it in full to hear both forms. “I’ve been there and I’ve done that.”',
    traps: [
      [
        'Result',
        'The train has leave the station.',
        'The train has left the station.',
        'The departure matters now because we can’t board. Match has to a singular subject and use the past participle left.',
      ],
    ],
  },
  b1_02: {
    art: 'viaduct',
    variants: [
      {
        title: 'Very recent',
        roles: ['subject', 'have or has', 'marker', 'past participle'],
        parts: ['The train', 'has', 'just', 'left.'],
        focus: 2,
        why: 'Just sits between has and the participle. It means a moment ago. Already can go here for something earlier than expected.',
        formula: ['have / has', 'just', 'past participle'],
      },
      {
        title: 'Still waiting',
        roles: ['subject', 'have not', 'past participle', 'marker'],
        parts: ['The train', 'hasn’t', 'left', 'yet.'],
        focus: 3,
        why: 'Yet often ends a negative or question and suggests we expect the event to happen.',
        formula: ['haven’t / hasn’t', 'past participle', 'yet'],
      },
    ],
    memory: 'You haven’t seen anything yet. Keep yet until the very end.',
    traps: [
      [
        'Very recent',
        'The train has just leave.',
        'The train has just left.',
        'Just sits between has and the participle. It means a moment ago. Already can go here for something earlier than expected.',
      ],
    ],
  },
  b1_03: {
    art: 'viaduct',
    variants: [
      {
        title: 'Result now',
        roles: ['subject', 'auxiliary', 'past participle'],
        parts: ['The train', 'has', 'left.'],
        why: 'The train is gone, so we can’t catch it. The present perfect connects the departure to the situation now.',
        formula: ['subject', 'have / has', 'past participle'],
        caption: '18:05  ·  The train is gone',
        focus: 1,
        hints: [
          '“The train” is singular, so it takes “has” in the present perfect.',
          '“Has” links the past event to the present result. Use “have” with “I”, “we” and “they”.',
          'The past participle of “leave” is “left”. It looks the same as the past simple.',
        ],
        headline: 'The train <mark>has left</mark>.',
      },
      {
        title: 'Finished time',
        roles: ['subject', 'past verb', 'time'],
        parts: ['The train', 'left', 'at six.'],
        why: 'Use the past simple to say when something happened. Here, “at six” gives the exact time of departure.',
        formula: ['subject', 'past verb', 'past time'],
        caption: '18:00  ·  The moment it left',
        focus: 1,
        hints: [
          '“The train” is singular, so it takes “has” in the present perfect.',
          'Here “left” stands alone as the past simple of “leave”.',
          '“At six” tells us exactly when the departure took place.',
        ],
        headline: 'The train <mark>left</mark> at six.',
      },
    ],
    memory:
      'That ship has sailed. The chance is gone now. Add yesterday and it becomes “That ship sailed yesterday”.',
    traps: [
      [
        'Finished time',
        'The train has left at six yesterday.',
        'The train left at six yesterday.',
        'When you give a finished time such as “at six yesterday”, use the past simple. Drop the time to focus on the result now.',
        'Ask “When?” If the answer is “yesterday” or “ten minutes ago”, use the past simple.',
      ],
      [
        'Double past',
        'Did the train left?',
        'Did the train leave?',
        '“Did” already marks past time. The verb that follows it needs its base form.',
        'Compare “It left” with “Did it leave?”',
      ],
      [
        'Wrong participle',
        'The train has went.',
        'The train has gone.',
        '“Went” is the past simple. After “has”, use the past participle “gone”.',
        'Learn the three forms together. Go → went → gone.',
      ],
    ],
    deep: {
      title: 'Which question are you answering?',
      lead: 'Both tenses can describe the same departure. “Has left” answers a question about the situation now. “Left” places the event in a past story. A specific past time can be stated or understood from context.',
      points: [
        [
          'What if I don’t say when?',
          'The past simple still works if the conversation already places us in a finished period. In a story about yesterday, each event can use the past simple without repeating “yesterday”.',
          '“How was your trip?” — “I missed the train and took a bus.”',
        ],
        [
          'Can “today” take either tense?',
          'Yes. Use the present perfect to count events up to now. Use the past simple when looking back at a particular completed event, even if the day continues.',
          'I’ve taken two trains today. / I took the early train today.',
        ],
        [
          'How do questions and negatives work?',
          'In the present perfect, move “has” before the subject or add “not” after it. In the past simple, “did” carries the past tense, so use the base form “leave”.',
          'Has it left? / It hasn’t left. · Did it leave? / It didn’t leave.',
        ],
        [
          'What sounds natural in British speech?',
          'For very recent news, British speakers often use “just” with the present perfect. In relaxed speech “the train has” can contract to “the train’s”.',
          'Hurry! The train’s just arrived.',
        ],
      ],
    },
    quiz: [
      'I can’t see our train. What time did it leave?',
      'It left five minutes ago.',
      'It has left five minutes ago.',
      '“Five minutes ago” gives a finished past time. “We’ve missed it” describes the result now.',
      '“Ago” puts the departure at a definite past time. Choose the past simple.',
      'Oh, we’ve only just missed it!',
    ],
  },
  b1_04: {
    art: 'waves',
    variants: [
      {
        title: 'How long?',
        roles: ['subject', 'present perfect', 'time word', 'time'],
        parts: ['I', 'have lived here', 'for', 'ten years.'],
        focus: 2,
        why: 'For measures the whole stretch of time. I still live here now.',
        formula: ['present perfect', 'for', 'duration'],
      },
      {
        title: 'Since when?',
        roles: ['subject', 'present perfect', 'time word', 'time'],
        parts: ['I', 'have lived here', 'since', '2016.'],
        focus: 2,
        why: 'Since marks the starting point. You can also give an event, as in since I left school.',
        formula: ['present perfect', 'since', 'starting point'],
      },
    ],
    memory: 'For ever and a day. For stretches across time, since points to a date.',
    traps: [
      [
        'How long?',
        'I have lived here since ten years.',
        'I have lived here for ten years.',
        'For measures the whole stretch of time. I still live here now.',
      ],
    ],
  },
  b1_05: {
    art: 'storm',
    variants: [
      {
        title: 'Ongoing',
        roles: ['subject', 'have been', 'verb-ing', 'duration'],
        parts: ['It', 'has been', 'raining', 'all day.'],
        focus: 2,
        why: 'Use has been plus the ing form to focus on an activity continuing up to now.',
        formula: ['subject', 'have / has been', 'verb-ing', 'duration'],
      },
      {
        title: 'Recent evidence',
        roles: ['subject', 'have been', 'verb-ing', 'duration'],
        parts: ['It', 'has been', 'raining', 'again.'],
        focus: 2,
        why: 'The rain may have stopped. The wet ground is evidence of recent activity. No exact finishing time is given.',
        formula: ['subject', 'have / has been', 'verb-ing'],
      },
    ],
    memory:
      'It’s been a long day. Add the activity to show what filled it. I’ve been working all day.',
    traps: [
      [
        'Ongoing',
        'It has raining all day.',
        'It has been raining all day.',
        'Use has been plus the ing form to focus on an activity continuing up to now.',
      ],
    ],
  },
  b1_06: {
    art: 'coast',
    variants: [
      {
        title: 'One train',
        roles: ['subject', 'past of be', 'verb-ing', 'time'],
        parts: ['The train', 'was', 'moving', 'at six.'],
        focus: 1,
        why: 'Imagine pausing a film at six. We see the journey in progress and don’t know when it ended.',
        formula: ['subject', 'was', 'verb-ing', 'past time'],
      },
      {
        title: 'Several people',
        roles: ['subject', 'past of be', 'verb-ing', 'time'],
        parts: ['We', 'were', 'travelling', 'at six.'],
        focus: 1,
        why: 'The same past scene takes were with we, you and they. Travelling names the activity in progress.',
        formula: ['subject', 'were', 'verb-ing', 'past time'],
      },
    ],
    memory: 'What were you thinking? Were frames a thought in progress.',
    traps: [
      [
        'One train',
        'The train were moving at six.',
        'The train was moving at six.',
        'Imagine pausing a film at six. We see the journey in progress and don’t know when it ended.',
      ],
    ],
  },
  b1_07: {
    art: 'storm',
    variants: [
      {
        title: 'Background',
        roles: ['subject', 'verb', 'time clause'],
        parts: ['It', 'was raining', 'when we arrived.'],
        focus: 1,
        why: 'Rain was already falling around the shorter event. The continuous sets the scene and arrived marks a point.',
        formula: ['past continuous', 'when', 'past simple'],
      },
      {
        title: 'Sequence',
        roles: ['subject', 'verb', 'time clause'],
        parts: ['It', 'stopped raining', 'when we arrived.'],
        focus: 1,
        why: 'The stopping and our arrival are both events. The simple past moves the story forward.',
        formula: ['past simple', 'when', 'past simple'],
      },
    ],
    memory:
      'While the cat’s away, the mice will play. Use while to picture a background, then add an event.',
    traps: [
      [
        'Background',
        'It was rain when we arrived.',
        'It was raining when we arrived.',
        'Rain was already falling around the shorter event. The continuous sets the scene and arrived marks a point.',
      ],
    ],
  },
  b1_08: {
    art: 'storm',
    variants: [
      {
        title: 'General rule',
        roles: ['if clause', 'subject', 'present verb'],
        parts: ['If water freezes,', 'it', 'expands.'],
        focus: 2,
        why: 'Use the present in both halves for a regular consequence. You are describing what happens every time.',
        formula: ['if + present simple', 'present simple'],
      },
      {
        title: 'Routine',
        roles: ['if clause', 'subject', 'present verb'],
        parts: ['If it rains,', 'we', 'stay inside.'],
        focus: 2,
        why: 'The same pattern can describe a personal habit. For one future occasion, we’ll stay inside is natural.',
        formula: ['if + present simple', 'present simple'],
      },
    ],
    memory:
      'When it rains, it pours. «Беда не приходит одна». In English both halves describe a repeated pattern.',
    traps: [
      [
        'General rule',
        'If water freezes, it expand.',
        'If water freezes, it expands.',
        'Use the present in both halves for a regular consequence. You are describing what happens every time.',
      ],
    ],
  },
  b1_09: {
    art: 'friends',
    variants: [
      {
        title: 'Condition first',
        roles: ['if + present', 'subject', 'will + verb'],
        parts: ['If we hurry,', 'we', 'will catch it.'],
        focus: 0,
        why: 'Leave will out of the ordinary condition. The present form after if can refer to the future.',
      },
      {
        title: 'Result first',
        roles: ['subject', 'will + verb', 'if + present'],
        parts: ['We', 'will catch it', 'if we hurry.'],
        focus: 2,
        why: 'The meaning stays the same. Use a comma after an opening if clause, usually none before a final one.',
      },
    ],
    memory:
      'If you snooze, you lose. For one warning about tomorrow, change only the result to “you’ll lose”.',
    traps: [
      [
        'Condition first',
        'If we will hurry, we will catch it.',
        'If we hurry, we will catch it.',
        'Leave will out of the ordinary condition. The present form after if can refer to the future.',
      ],
    ],
  },
  b1_10: {
    art: 'waves',
    variants: [
      {
        title: 'Unreal now',
        roles: ['if + past', 'subject', 'would', 'base verb phrase'],
        parts: ['If I lived here,', 'I', 'would', 'swim daily.'],
        focus: 2,
        why: 'The past form makes the situation feel remote from reality. I don’t live here now.',
        formula: ['if + past simple', 'would', 'base verb'],
      },
      {
        title: 'Unlikely future',
        roles: ['if + past', 'subject', 'would', 'base verb phrase'],
        parts: ['If the waves eased,', 'we', 'would', 'go out.'],
        focus: 2,
        why: 'Would gives an imagined result. The speaker treats calmer water as unlikely, even though it concerns the future.',
        formula: ['if + past simple', 'would', 'base verb'],
      },
    ],
    memory: 'If I were you… Imaginary advice starts with a past form and continues with I’d.',
    traps: [
      [
        'Unreal now',
        'If I would live here, I would swim daily.',
        'If I lived here, I would swim daily.',
        'The past form makes the situation feel remote from reality. I don’t live here now.',
      ],
    ],
  },
  b1_11: {
    art: 'storm',
    variants: [
      {
        title: 'Open possibility',
        roles: ['condition', 'subject', 'result'],
        parts: ['If it clears,', 'we', 'will sail.'],
        focus: 2,
        why: 'The speaker treats the change in weather as a live possibility. Use the present in the condition.',
        formula: ['if + present simple', 'will', 'base verb'],
      },
      {
        title: 'More remote',
        roles: ['condition', 'subject', 'result'],
        parts: ['If it cleared,', 'we', 'would sail.'],
        focus: 2,
        why: 'The past form increases distance. The speaker sounds less confident about the same future event.',
        formula: ['if + past simple', 'would', 'base verb'],
      },
    ],
    memory:
      'Never say never. Compare “If it happens, I’ll go” with the more doubtful “If it happened, I’d go”.',
    traps: [
      [
        'Open possibility',
        'If it clears, we will sailed.',
        'If it clears, we will sail.',
        'The speaker treats the change in weather as a live possibility. Use the present in the condition.',
      ],
    ],
  },
  b1_12: {
    art: 'bag',
    variants: [
      {
        title: 'One item',
        roles: ['receiver', 'be', 'past participle', 'place'],
        parts: ['Each bag', 'is', 'checked', 'here.'],
        focus: 1,
        why: 'Start with what receives the action. Use is for one bag and the past participle checked. The agent can stay unnamed.',
        formula: ['receiver', 'is', 'past participle'],
      },
      {
        title: 'Regular process',
        roles: ['receiver', 'be', 'past participle', 'place'],
        parts: ['All bags', 'are', 'checked', 'here.'],
        focus: 1,
        why: 'The process is the same. Change be to are for plural bags. Add by the guard only if the agent matters.',
        art: 'pair',
        formula: ['receivers', 'are', 'past participle'],
      },
    ],
    memory: 'Rome wasn’t built in a day. Change was to is to describe a routine.',
    traps: [
      [
        'One item',
        'Each bag is check here.',
        'Each bag is checked here.',
        'Start with what receives the action. Use is for one bag and the past participle checked. The agent can stay unnamed.',
      ],
    ],
  },
  b1_13: {
    art: 'coast',
    variants: [
      {
        title: 'One crossing',
        roles: ['receiver', 'past of be', 'past participle', 'time'],
        parts: ['The bridge', 'was', 'built', 'in 1900.'],
        focus: 1,
        why: 'Was puts the construction in the past. Built is the participle of build. The bridge receives the action.',
        formula: ['receiver', 'was', 'past participle'],
      },
      {
        title: 'Several crossings',
        roles: ['receiver', 'past of be', 'past participle', 'time'],
        parts: ['Both bridges', 'were', 'built', 'in 1900.'],
        focus: 1,
        why: 'Use were for a plural subject. Built stays the same whether you describe one bridge or two.',
        formula: ['receivers', 'were', 'past participle'],
      },
    ],
    memory:
      'Rome wasn’t built in a day. «Москва не сразу строилась». Was plus built makes the English passive.',
    traps: [
      [
        'One crossing',
        'The bridge was build in 1900.',
        'The bridge was built in 1900.',
        'Was puts the construction in the past. Built is the participle of build. The bridge receives the action.',
      ],
    ],
  },
  b1_14: {
    art: 'bag',
    variants: [
      {
        title: 'One discovery',
        roles: ['receiver', 'have or has', 'been', 'past participle'],
        parts: ['My bag', 'has', 'been', 'found.'],
        focus: 2,
        why: 'The discovery has a result now. Been turns the perfect into a passive because the bag receives the action.',
      },
      {
        title: 'Several discoveries',
        roles: ['receiver', 'have or has', 'been', 'past participle'],
        parts: ['Our bags', 'have', 'been', 'found.'],
        focus: 2,
        why: 'Have agrees with bags. Been and the past participle found stay unchanged.',
        art: 'pair',
      },
    ],
    memory: 'What’s done is done. To announce the result now, say “It’s been done.”',
    traps: [
      [
        'One discovery',
        'My bag has been find.',
        'My bag has been found.',
        'The discovery has a result now. Been turns the perfect into a passive because the bag receives the action.',
      ],
    ],
  },
  b1_15: {
    art: 'platform',
    variants: [
      {
        title: 'Earlier report',
        roles: ['speaker', 'reporting verb', 'reported clause'],
        parts: ['She', 'said', 'the train was late.'],
        focus: 2,
        why: 'After said, is often shifts to was. The delay was current when she spoke. We don’t say whether it continues.',
        formula: ['said', 'subject', 'past form'],
      },
      {
        title: 'Still true',
        roles: ['speaker', 'reporting verb', 'reported clause'],
        parts: ['She', 'says', 'the train is late.'],
        focus: 2,
        why: 'With a present reporting verb, keep is for a current delay. Even after said, is can work if the delay still matters now.',
        formula: ['says', 'subject', 'present form'],
      },
    ],
    memory: 'Word has it that… Keep the time of the report separate from the time of the event.',
    traps: [
      [
        'Earlier report',
        'She said the train were late.',
        'She said the train was late.',
        'After said, is often shifts to was. The delay was current when she spoke. We don’t say whether it continues.',
      ],
    ],
  },
  b1_16: {
    art: 'people',
    variants: [
      {
        title: 'Information',
        roles: ['report', 'question word', 'subject', 'verb phrase'],
        parts: ['She asked', 'when', 'the train', 'would leave.'],
        focus: 2,
        why: 'Use statement order after when. Would comes after the subject and reports an earlier will.',
        formula: ['asked', 'question word', 'subject', 'verb'],
      },
      {
        title: 'Yes or no',
        roles: ['report', 'question word', 'subject', 'verb phrase'],
        parts: ['She asked', 'if', 'the train', 'was late.'],
        focus: 2,
        why: 'Use if or whether when the original question has no question word. Again, the subject comes first.',
        formula: ['asked', 'if / whether', 'subject', 'verb'],
      },
    ],
    memory: 'Guess what I saw. Inside the bigger sentence, I comes before saw.',
    traps: [
      [
        'Information',
        'She asked when would the train leave.',
        'She asked when the train would leave.',
        'Use statement order after when. Would comes after the subject and reports an earlier will.',
      ],
    ],
  },
  b1_17: {
    art: 'viaduct',
    variants: [
      {
        title: 'Message',
        roles: ['speaker', 'reporting verb', 'message'],
        parts: ['She', 'said', 'we were late.'],
        focus: 1,
        why: 'Say introduces the words. To name the listener, use said to me.',
        formula: ['say', 'message'],
      },
      {
        title: 'Listener',
        roles: ['speaker', 'reporting verb', 'listener', 'message'],
        parts: ['She', 'told', 'me', 'we were late.'],
        focus: 1,
        why: 'In a report like this, tell takes the listener directly. Put me between told and the message.',
        formula: ['tell', 'listener', 'message'],
      },
    ],
    memory: 'You can say that again! Say something, tell someone.',
    traps: [
      [
        'Message',
        'She said me we were late.',
        'She said to me we were late.',
        'Say introduces the words. To name the listener, use said to me.',
      ],
    ],
  },
  b1_18: {
    art: 'people',
    variants: [
      {
        title: 'Enjoyment',
        roles: ['subject', 'verb', 'verb-ing', 'detail'],
        parts: ['We', 'enjoy', 'travelling', 'by train.'],
        focus: 2,
        why: 'Enjoy takes an activity in the ing form. It fills the same position as a noun in “We enjoy music”.',
        formula: ['enjoy', 'verb-ing'],
      },
      {
        title: 'Avoidance',
        roles: ['subject', 'verb', 'verb-ing', 'detail'],
        parts: ['We', 'avoid', 'driving', 'at night.'],
        focus: 2,
        why: 'Avoid also takes an ing form. Learn the two words together, as in avoid driving.',
        formula: ['avoid', 'verb-ing'],
      },
    ],
    memory: 'Seeing is believing. Both ing forms name activities. Use the same form after enjoy.',
    traps: [
      [
        'Enjoyment',
        'We enjoy to travel by train.',
        'We enjoy travelling by train.',
        'Enjoy takes an activity in the ing form. It fills the same position as a noun in “We enjoy music”.',
      ],
    ],
  },
  b1_19: {
    art: 'people',
    variants: [
      {
        title: 'Decision',
        roles: ['subject', 'verb', 'to + verb', 'detail'],
        parts: ['I', 'decided', 'to wait', 'here.'],
        focus: 2,
        why: 'Learn decide with the to-infinitive. To introduces the action you have chosen.',
        formula: ['decide', 'to', 'base verb'],
      },
      {
        title: 'Hope',
        roles: ['subject', 'verb', 'to + verb', 'detail'],
        parts: ['I', 'hope', 'to leave', 'soon.'],
        focus: 2,
        why: 'Hope also takes a to-infinitive when the same person hopes and acts.',
        formula: ['hope', 'to', 'base verb'],
      },
    ],
    memory:
      'You live and learn. If learning is your goal, say “I want to learn”. Keep want to together.',
    traps: [
      [
        'Decision',
        'I decided waiting here.',
        'I decided to wait here.',
        'Learn decide with the to-infinitive. To introduces the action you have chosen.',
      ],
    ],
  },
  b1_20: {
    art: 'viaduct',
    variants: [
      {
        title: 'Enjoyment',
        roles: ['subject', 'verb', 'complement', 'detail'],
        parts: ['I', 'like', 'watching', 'the trains.'],
        focus: 2,
        why: 'Like plus ing often highlights enjoyment of an activity.',
        formula: ['like', 'verb-ing'],
      },
      {
        title: 'Preference',
        roles: ['subject', 'verb', 'complement', 'detail'],
        parts: ['I', 'like', 'to arrive', 'early.'],
        focus: 2,
        why: 'Like plus the infinitive can describe a choice or habit. Both patterns often overlap with like, love and hate.',
        formula: ['like', 'to', 'base verb'],
      },
    ],
    memory:
      'I like it that way. Name a favourite activity with like doing or a preferred routine with like to do.',
    traps: [
      [
        'Enjoyment',
        'I like watch the trains.',
        'I like watching the trains.',
        'Like plus ing often highlights enjoyment of an activity.',
      ],
    ],
  },
  b1_21: {
    art: 'waves',
    variants: [
      {
        title: 'Former state',
        roles: ['subject', 'used to', 'base verb', 'place'],
        parts: ['I', 'used to', 'live', 'here.'],
        focus: 1,
        why: 'I lived here in the past and no longer do. Used to can describe a state as well as a repeated action.',
      },
      {
        title: 'Former habit',
        roles: ['subject', 'used to', 'base verb', 'place'],
        parts: ['We', 'used to', 'swim', 'here.'],
        focus: 1,
        why: 'This was once a routine. Habitual would can describe repeated swims once the past setting is clear.',
      },
    ],
    memory: 'Those were the days. Used to looks back at what has changed.',
    traps: [
      [
        'Former state',
        'I used to lived here.',
        'I used to live here.',
        'I lived here in the past and no longer do. Used to can describe a state as well as a repeated action.',
      ],
    ],
  },
  b1_22: {
    art: 'bag',
    variants: [
      {
        title: 'Person',
        roles: ['noun', 'relative word', 'relative clause', 'main verb'],
        parts: ['The woman', 'who', 'found it', 'called.'],
        focus: 1,
        why: 'Who refers to the woman and acts as the subject of found. You cannot leave this subject out.',
      },
      {
        title: 'Thing',
        roles: ['noun', 'relative word', 'relative clause', 'main verb'],
        parts: ['The bag', 'that', 'I lost', 'turned up.'],
        focus: 1,
        why: 'That refers to the bag. Here I is the subject of lost, so the object that can disappear.',
      },
    ],
    memory: 'All’s well that ends well. That connects the ending to what came before.',
    traps: [
      [
        'Person',
        'The woman which found it called.',
        'The woman who found it called.',
        'Who refers to the woman and acts as the subject of found. You cannot leave this subject out.',
      ],
    ],
  },
  b1_23: {
    art: 'storm',
    variants: [
      {
        title: 'Full clause',
        roles: ['link', 'contrast', 'result'],
        parts: ['Although', 'it rained,', 'we sailed.'],
        focus: 0,
        why: 'Although takes a clause with a subject and verb. Put a comma after the opening clause.',
        formula: ['although', 'clause', 'result'],
      },
      {
        title: 'Noun phrase',
        roles: ['link', 'contrast', 'result'],
        parts: ['Despite', 'the rain,', 'we sailed.'],
        focus: 0,
        why: 'Despite takes a noun or an ing form. In spite of means the same and uses three words.',
        formula: ['despite', 'noun phrase', 'result'],
      },
    ],
    memory:
      'Come rain or shine. Despite the rain and although it rains express the obstacle differently.',
    traps: [
      [
        'Full clause',
        'Although the rain, we sailed.',
        'Although it rained, we sailed.',
        'Although takes a clause with a subject and verb. Put a comma after the opening clause.',
      ],
    ],
  },
  b1_24: {
    art: 'coast',
    variants: [
      {
        title: 'In progress',
        roles: ['time', 'subject', 'will be', 'verb-ing phrase'],
        parts: ['At six,', 'we', 'will be', 'crossing the bridge.'],
        focus: 2,
        why: 'Picture one point in tomorrow’s journey. The crossing will already be in progress at that point.',
      },
      {
        title: 'Expected routine',
        roles: ['time', 'subject', 'will be', 'verb-ing phrase'],
        parts: ['Tomorrow,', 'we', 'will be', 'taking our usual train.'],
        focus: 2,
        why: 'The same form can present a future event as the normal course of things. It sounds matter-of-fact.',
      },
    ],
    memory: 'This time tomorrow… Finish the picture with “I’ll be travelling”.',
    traps: [
      [
        'In progress',
        'At six, we will crossing the bridge.',
        'At six, we will be crossing the bridge.',
        'Picture one point in tomorrow’s journey. The crossing will already be in progress at that point.',
      ],
    ],
  },
  b1_25: {
    art: 'viaduct',
    variants: [
      {
        title: 'Deadline',
        roles: ['deadline', 'subject', 'will have', 'past participle'],
        parts: ['By six,', 'the train', 'will have', 'left.'],
        focus: 2,
        why: 'Look back from a future point. The departure will already be complete by then.',
      },
      {
        title: 'Another event',
        roles: ['deadline', 'subject', 'will have', 'past participle'],
        parts: ['By the time we arrive,', 'it', 'will have', 'left.'],
        focus: 2,
        why: 'The time clause names the deadline. Use arrive there and reserve will have for the completed event.',
      },
    ],
    memory: 'By the time you read this… Look back from that moment with “I’ll have gone”.',
    traps: [
      [
        'Deadline',
        'By six, the train will have leave.',
        'By six, the train will have left.',
        'Look back from a future point. The departure will already be complete by then.',
      ],
    ],
  },
  b1_26: {
    art: 'bag',
    variants: [
      {
        title: 'Same person',
        roles: ['subject', 'action', 'purpose'],
        parts: ['I', 'ran', 'to get my bag.'],
        focus: 2,
        why: 'I do both actions. A short to-infinitive gives the reason for running.',
        formula: ['action', 'to', 'base verb'],
      },
      {
        title: 'Different people',
        roles: ['subject', 'action', 'purpose'],
        parts: ['I', 'ran', 'so that she could rest.'],
        focus: 2,
        why: 'So that introduces a clause with its own subject. Could makes the intended benefit clear.',
        formula: ['action', 'so that', 'subject', 'can / could + verb'],
      },
    ],
    memory:
      'Eat to live, don’t live to eat. «Есть, чтобы жить, а не жить, чтобы есть». Each to introduces a purpose.',
    traps: [
      [
        'Same person',
        'I ran for get my bag.',
        'I ran to get my bag.',
        'I do both actions. A short to-infinitive gives the reason for running.',
      ],
    ],
  },
  b1_27: {
    art: 'bag',
    variants: [
      {
        title: 'Noun object',
        roles: ['subject', 'verb', 'object', 'particle'],
        parts: ['I', 'picked', 'the bag', 'up.'],
        focus: 2,
        why: 'Pick up is separable. A noun can go between the two parts or after both, as in picked up the bag.',
      },
      {
        title: 'Pronoun',
        roles: ['subject', 'verb', 'object', 'particle'],
        parts: ['I', 'picked', 'it', 'up.'],
        focus: 2,
        why: 'A short object pronoun must go between pick and up. Other phrasal verbs, like look after, stay together.',
      },
    ],
    memory: 'Keep it up! With a separable verb, the pronoun sits in the middle.',
    traps: [
      [
        'Pronoun',
        'I picked up it.',
        'I picked it up.',
        'A short object pronoun must go between pick and up. Other phrasal verbs, like look after, stay together.',
      ],
    ],
  },
  b1_28: {
    art: 'people',
    variants: [
      {
        title: 'Time first',
        roles: ['time clause', 'subject', 'will + verb'],
        parts: ['When the train arrives,', 'I', 'will call.'],
        focus: 0,
        why: 'When gives the time of a future action. Use the present after when even though the arrival is in the future.',
      },
      {
        title: 'Promise first',
        roles: ['subject', 'will + verb', 'time clause'],
        parts: ['I', 'will call', 'as soon as we arrive.'],
        focus: 2,
        why: 'As soon as works like when. Use a present form in the time clause. In an indirect question, “I wonder when we’ll arrive” is fine.',
      },
    ],
    memory:
      'When in Rome, do as the Romans do. In a future time clause, when still goes with a present form.',
    traps: [
      [
        'Time first',
        'When the train will arrive, I will call.',
        'When the train arrives, I will call.',
        'When gives the time of a future action. Use the present after when even though the arrival is in the future.',
      ],
    ],
  },
  b1_29: {
    art: 'coast',
    variants: [
      {
        title: 'Work in progress',
        roles: ['receiver', 'be', 'being', 'past participle'],
        parts: ['The bridge', 'is', 'being', 'repaired.'],
        focus: 2,
        why: 'People are working on it right now. Use being between the present form of be and the past participle to show a process.',
        formula: ['receiver', 'is / are', 'being', 'past participle'],
      },
      {
        title: 'Past process',
        roles: ['receiver', 'be', 'being', 'past participle'],
        parts: ['The bridge', 'was', 'being', 'repaired.'],
        focus: 2,
        why: 'Change is to was to move the work into a past scene. The sentence does not tell us whether the repairs are finished.',
        formula: ['receiver', 'was / were', 'being', 'past participle'],
      },
    ],
    memory: 'Work in progress. If people are fixing it now, it is being fixed.',
    traps: [
      [
        'Work in progress',
        'The bridge is being repair.',
        'The bridge is being repaired.',
        'People are working on it right now. Use being between the present form of be and the past participle to show a process.',
      ],
    ],
  },
  b2_01: {
    art: 'viaduct',
    variants: [
      {
        title: 'Earlier event',
        roles: ['subject', 'had', 'past participle', 'time clause'],
        parts: ['The train', 'had', 'left', 'when we arrived.'],
        focus: 1,
        why: 'Had places the departure before our arrival. We missed it. Both events are in the past.',
      },
      {
        title: 'At that moment',
        roles: ['subject', 'past verb', 'time clause'],
        parts: ['The train', 'left', 'when we arrived.'],
        focus: 1,
        why: 'The simple past places the departure at or around our arrival. It does not explicitly push it further back.',
      },
    ],
    memory: 'By then, the ship had sailed. Had looks back from another past point.',
    traps: [
      [
        'Earlier event',
        'The train had leave when we arrived.',
        'The train had left when we arrived.',
        'Had places the departure before our arrival. We missed it. Both events are in the past.',
      ],
    ],
  },
  b2_02: {
    art: 'storm',
    variants: [
      {
        title: 'Duration',
        roles: ['subject', 'had been', 'verb-ing', 'duration'],
        parts: ['It', 'had been', 'raining', 'for hours.'],
        focus: 1,
        why: 'Look back from a past moment at an activity continuing towards it. We care about the length of the rain.',
      },
      {
        title: 'Past evidence',
        roles: ['subject', 'had been', 'verb-ing', 'duration'],
        parts: ['It', 'had been', 'raining', 'before we arrived.'],
        focus: 1,
        why: 'The wet ground explained what had happened. The rain may already have stopped before we got there.',
      },
    ],
    memory: 'After the rain comes the sun. Looking back at the wet ground, it had been raining.',
    traps: [
      [
        'Duration',
        'It had been rain for hours.',
        'It had been raining for hours.',
        'Look back from a past moment at an activity continuing towards it. We care about the length of the rain.',
      ],
    ],
  },
  b2_03: {
    art: 'bag',
    variants: [
      {
        title: 'Strong inference',
        roles: ['subject', 'modal', 'have', 'past participle phrase'],
        parts: ['She', 'must', 'have', 'left her bag.'],
        focus: 1,
        why: 'The bag is on the bench and she has gone. Must have expresses a confident deduction about the past.',
        formula: ['subject', 'must have', 'past participle'],
      },
      {
        title: 'Weaker inference',
        roles: ['subject', 'modal', 'have', 'past participle phrase'],
        parts: ['She', 'might', 'have', 'left her bag.'],
        focus: 1,
        why: 'Might leaves other explanations open. Both modals take have, even with she.',
        formula: ['subject', 'might have', 'past participle'],
      },
    ],
    memory: 'It must have slipped my mind. Must have looks back at the evidence.',
    traps: [
      [
        'Strong inference',
        'She must has left her bag.',
        'She must have left her bag.',
        'The bag is on the bench and she has gone. Must have expresses a confident deduction about the past.',
      ],
    ],
  },
  b2_04: {
    art: 'platform',
    variants: [
      {
        title: 'Ruled out',
        roles: ['subject', 'modal', 'have', 'past participle'],
        parts: ['It', 'can’t', 'have', 'left.'],
        focus: 1,
        why: 'I can see the train at the platform. Can’t have rules out an earlier departure on the evidence available.',
        formula: ['subject', 'can’t have', 'past participle'],
      },
      {
        title: 'Still possible',
        roles: ['subject', 'modal', 'have', 'past participle'],
        parts: ['It', 'could', 'have', 'left.'],
        focus: 1,
        why: 'From a distance I can’t tell. Could have leaves open the possibility of a departure.',
        formula: ['subject', 'could have', 'past participle'],
      },
    ],
    memory: 'No way! To rule out a past event, say “It can’t have happened.”',
    traps: [
      [
        'Ruled out',
        'It can’t has left.',
        'It can’t have left.',
        'I can see the train at the platform. Can’t have rules out an earlier departure on the evidence available.',
      ],
    ],
  },
  b2_05: {
    art: 'platform',
    variants: [
      {
        title: 'Regret',
        roles: ['subject', 'should have', 'past participle', 'detail'],
        parts: ['We', 'should have', 'left', 'earlier.'],
        focus: 1,
        why: 'We left too late. Should have compares what we did with a better past choice.',
      },
      {
        title: 'Criticism',
        roles: ['subject', 'should have', 'past participle', 'detail'],
        parts: ['You', 'shouldn’t have', 'waited', 'for me.'],
        focus: 1,
        why: 'You did wait. The speaker now judges that action unwise. Tone can turn this into a gentle thank-you.',
      },
    ],
    memory:
      'Could’ve, would’ve, should’ve. The weak syllable at the end of each word is a short form of have.',
    traps: [
      [
        'Regret',
        'We should of left earlier.',
        'We should have left earlier.',
        'We left too late. Should have compares what we did with a better past choice.',
      ],
    ],
  },
  b2_06: {
    art: 'storm',
    variants: [
      {
        title: 'Possibility',
        roles: ['subject', 'modal', 'have', 'past participle phrase'],
        parts: ['The storm', 'might', 'have', 'damaged the line.'],
        focus: 1,
        why: 'We don’t know whether there was damage. Might have gives one possible explanation.',
        formula: ['subject', 'might have', 'past participle'],
      },
      {
        title: 'Missed opportunity',
        roles: ['subject', 'modal', 'have', 'past participle phrase'],
        parts: ['We', 'could', 'have', 'taken the bus.'],
        focus: 1,
        why: 'If we actually waited, could have describes an available option we didn’t choose. Context decides the reading.',
        formula: ['subject', 'could have', 'past participle'],
      },
    ],
    memory: 'It could have been worse. Could plus have plus been imagines a different past.',
    traps: [
      [
        'Possibility',
        'The storm might have damage the line.',
        'The storm might have damaged the line.',
        'We don’t know whether there was damage. Might have gives one possible explanation.',
      ],
    ],
  },
  b2_07: {
    art: 'coast',
    variants: [
      {
        title: 'Missed train',
        roles: ['if + past perfect', 'subject', 'would have', 'past participle phrase'],
        parts: ['If we had run,', 'we', 'would have', 'caught it.'],
        focus: 2,
        why: 'Neither event happened. Had run changes the past condition. Would have caught gives the imagined past result.',
        formula: ['if + past perfect', 'would have', 'past participle'],
      },
      {
        title: 'Different route',
        roles: ['if + past perfect', 'subject', 'would have', 'past participle phrase'],
        parts: ['If we had driven,', 'we', 'would have', 'missed the view.'],
        focus: 2,
        why: 'The actual journey is over. We saw the view because we didn’t drive.',
        formula: ['if + past perfect', 'would have', 'past participle'],
      },
    ],
    memory: 'If only I’d known! Here I’d means I had. In “I’d have helped”, it means I would.',
    traps: [
      [
        'Missed train',
        'If we would have run, we would have caught it.',
        'If we had run, we would have caught it.',
        'Neither event happened. Had run changes the past condition. Would have caught gives the imagined past result.',
      ],
    ],
  },
  b2_08: {
    art: 'coast',
    variants: [
      {
        title: 'Past result',
        roles: ['past condition', 'subject', 'would have', 'past result'],
        parts: ['If we’d run,', 'we', 'would have', 'caught it.'],
        why: 'We didn’t run and we missed the train. The third conditional imagines a different action and a different result, both in the past.',
        formula: ['if + past perfect', 'subject', 'would have', 'past participle'],
        caption: 'Then  ·  We missed the train',
        focus: 2,
        hints: [
          'Here “we’d run” means “we had run”. The past perfect imagines a different past.',
          'The second “we” is the subject of the result clause.',
          '“Would have” is followed by a past participle. In speech, “we would have” often becomes “we’d have”.',
          '“Caught” is the past participle of “catch”. The chance has gone.',
        ],
        headline: 'If we’d run, we<mark>’d have caught</mark> it.',
      },
      {
        title: 'Result now',
        roles: ['past condition', 'subject', 'would', 'present result'],
        parts: ['If we’d run,', 'we', 'would', 'be on board now.'],
        why: 'Keep the imagined change in the past, but move its result to now. We didn’t run, so we’re still on the platform.',
        formula: ['if + past perfect', 'subject', 'would', 'base verb'],
        caption: 'Now  ·  We’re still here',
        focus: 2,
        hints: [
          'Here “we’d run” means “we had run”. The past perfect imagines a different past.',
          'The second “we” is the subject of the result clause.',
          'Use “would” with a base verb to picture the result now.',
          '“Be on board now” describes the present situation we’re imagining.',
        ],
        headline: 'If we’d run, we<mark>’d be</mark> on board now.',
      },
    ],
    memory:
      'If only I’d known! Change the past with had. Then ask whether the consequence is over or still true.',
    traps: [
      [
        '“Would” after “if”',
        'If we would have run, we’d have caught it.',
        'If we had run, we’d have caught it.',
        'In a standard third conditional, put “had” in the if-clause and “would have” in the result.',
        'Start a standard unreal past condition with “if” plus “had”.',
      ],
      [
        'Wrong verb form',
        'We would have catch it.',
        'We would have caught it.',
        'After “would have”, use the past participle. “Caught” is both the past form and the participle of “catch”.',
        'Catch → caught → caught.',
      ],
      [
        'A result now',
        'If we’d run, we would on board now.',
        'If we’d run, we would be on board now.',
        '“On board” describes a state. The clause still needs the verb “be” after “would”.',
        'Change “we are” to “we would be”.',
      ],
    ],
    deep: {
      title: 'When would the result happen?',
      lead: 'The condition stays in the past. The result can belong to the past or to the present. Start with what really happened, then imagine changing just one thing.',
      points: [
        [
          'Why do both clauses use “’d”?',
          'Before “run” in “if we’d run”, the contraction means “had”. In “we’d have caught”, it means “would”. Expand each one to hear the difference.',
          'If we had run, we would have caught it.',
        ],
        [
          'Can I put the result first?',
          'Yes. Lead with the result when it is the point you want to emphasise. The comma usually disappears when the if-clause comes second.',
          'We’d be on board now if we’d run.',
        ],
        [
          'Can the time direction go the other way?',
          'A continuing trait can explain a missed opportunity in the past. Use the past simple for the imagined present trait and “would have” for the earlier result.',
          'If I were more organised, I’d have booked yesterday.',
        ],
      ],
    },
    quiz: [
      'At least there’s another train. Imagine where we’d be right now if we’d run.',
      'We’d be on board by now.',
      'We’d have be on board by now.',
      '“We’d be” means “we would be”. It gives the imagined result now.',
      '“Have” needs a past participle. For a state now, try “would” plus the base verb.',
      'True. Look, the next one’s pulling in!',
    ],
  },
  b2_09: {
    art: 'coast',
    variants: [
      {
        title: 'Future',
        roles: ['receiver', 'modal', 'be', 'past participle', 'time'],
        parts: ['The bridge', 'will', 'be', 'closed', 'tomorrow.'],
        focus: 1,
        why: 'Will places the closure in the future. Use be plus a participle because the bridge receives the action.',
      },
      {
        title: 'Possibility',
        roles: ['receiver', 'modal', 'be', 'past participle', 'time'],
        parts: ['The bridge', 'may', 'be', 'closed', 'tomorrow.'],
        focus: 1,
        why: 'May changes the certainty. The passive part stays the same after a modal.',
      },
    ],
    memory:
      'The show must go on. In the passive, we can say “The show must be held.” The verb after must stays plain.',
    traps: [
      [
        'Future',
        'The bridge will is closed tomorrow.',
        'The bridge will be closed tomorrow.',
        'Will places the closure in the future. Use be plus a participle because the bridge receives the action.',
      ],
    ],
  },
  b2_10: {
    art: 'bag',
    variants: [
      {
        title: 'Arrangement',
        roles: ['subject', 'causative', 'object', 'past participle'],
        parts: ['I', 'had', 'my bag', 'repaired.'],
        focus: 1,
        why: 'Someone else did the repair. Put the object between had and the past participle. I had repaired it would mean I did it.',
      },
      {
        title: 'Conversation',
        roles: ['subject', 'causative', 'object', 'past participle'],
        parts: ['I', 'got', 'my bag', 'repaired.'],
        focus: 1,
        why: 'Got often sounds more conversational and can suggest effort in arranging the job.',
      },
    ],
    memory: 'Get it done. The object goes between get and the completed action.',
    traps: [
      [
        'Arrangement',
        'I had my bag repair.',
        'I had my bag repaired.',
        'Someone else did the repair. Put the object between had and the past participle. I had repaired it would mean I did it.',
      ],
    ],
  },
  b2_11: {
    art: 'waves',
    variants: [
      {
        title: 'Impersonal',
        roles: ['opening', 'report', 'that + clause'],
        parts: ['It', 'is said', 'that the coast is dangerous.'],
        focus: 1,
        why: 'Begin with it to report a claim without naming the source. Keep a complete clause after that.',
      },
      {
        title: 'Topic first',
        roles: ['subject', 'passive report', 'infinitive'],
        parts: ['The coast', 'is said', 'to be dangerous.'],
        focus: 1,
        why: 'Move the topic to the front and follow the passive reporting verb with an infinitive. Use to have been for an earlier state.',
      },
    ],
    memory: 'Rumour has it… For more distance, try “It is said that…”',
    traps: [
      [
        'Impersonal',
        'It is say that the coast is dangerous.',
        'It is said that the coast is dangerous.',
        'Begin with it to report a claim without naming the source. Keep a complete clause after that.',
      ],
    ],
  },
  b2_12: {
    art: 'bag',
    variants: [
      {
        title: 'Memory',
        roles: ['subject', 'verb', 'complement', 'object'],
        parts: ['I', 'remember', 'packing', 'the bag.'],
        focus: 2,
        why: 'Packing happened first. I can picture the action now. Use an ing form to recall an event.',
        formula: ['remember', 'verb-ing'],
      },
      {
        title: 'Duty',
        roles: ['subject', 'verb', 'complement', 'object'],
        parts: ['I', 'remembered', 'to pack', 'the bag.'],
        focus: 2,
        why: 'Remembering came first. I didn’t forget the task, so I packed the bag.',
        formula: ['remember', 'to + verb'],
      },
    ],
    memory: 'Don’t forget to write. A pending job takes to, a memory takes ing.',
    traps: [
      [
        'Memory',
        'I remember to packing the bag.',
        'I remember packing the bag.',
        'Packing happened first. I can picture the action now. Use an ing form to recall an event.',
      ],
    ],
  },
  b2_13: {
    art: 'coast',
    variants: [
      {
        title: 'End an activity',
        roles: ['subject', 'stopped', 'complement', 'detail'],
        parts: ['We', 'stopped', 'filming', 'on the bridge.'],
        focus: 2,
        why: 'Filming was already in progress and then ended. The ing form names the activity that stopped.',
        formula: ['stop', 'verb-ing'],
      },
      {
        title: 'Purpose',
        roles: ['subject', 'stopped', 'complement', 'detail'],
        parts: ['We', 'stopped', 'to film', 'the bridge.'],
        focus: 2,
        why: 'We paused our journey in order to film. The infinitive gives the reason for stopping.',
        formula: ['stop', 'to + verb'],
      },
    ],
    memory:
      'Stop and smell the roses. “Stop to smell them” gives the purpose. “Stop smelling them” ends the activity.',
    traps: [
      [
        'End an activity',
        'We stopped to filming on the bridge.',
        'We stopped filming on the bridge.',
        'Filming was already in progress and then ended. The ing form names the activity that stopped.',
      ],
    ],
  },
  b2_14: {
    art: 'waves',
    variants: [
      {
        title: 'Wish now',
        roles: ['subject', 'wish', 'subject', 'past form', 'detail'],
        parts: ['I', 'wish', 'I', 'lived', 'here.'],
        focus: 3,
        why: 'I don’t live here. The past form marks distance from reality even though the wish is about now.',
      },
      {
        title: 'Imagined state',
        roles: ['subject', 'wish', 'subject', 'past form', 'detail'],
        parts: ['I', 'wish', 'I', 'were', 'there.'],
        focus: 3,
        why: 'Were is traditional for an unreal state with any subject. Was is also common with I in conversation.',
      },
    ],
    memory: 'Wish you were here. Were points to an imagined present.',
    traps: [
      [
        'Wish now',
        'I wish I live here.',
        'I wish I lived here.',
        'I don’t live here. The past form marks distance from reality even though the wish is about now.',
      ],
    ],
  },
  b2_15: {
    art: 'viaduct',
    variants: [
      {
        title: 'Regret',
        roles: ['subject', 'wish', 'subject', 'past perfect', 'detail'],
        parts: ['I', 'wish', 'we', 'had left', 'earlier.'],
        focus: 3,
        why: 'It is too late to change the departure. Use had and a participle for an alternative past.',
      },
      {
        title: 'Negative regret',
        roles: ['subject', 'wish', 'subject', 'past perfect', 'detail'],
        parts: ['I', 'wish', 'we', 'hadn’t missed', 'the train.'],
        focus: 3,
        why: 'We really did miss it. The negative describes the outcome we wanted instead.',
      },
    ],
    memory: 'If only I’d known. Expand I’d to I had for a past regret.',
    traps: [
      [
        'Regret',
        'I wish we had leave earlier.',
        'I wish we had left earlier.',
        'It is too late to change the departure. Use had and a participle for an alternative past.',
      ],
    ],
  },
  b2_16: {
    art: 'storm',
    variants: [
      {
        title: 'Wanted change',
        roles: ['subject', 'wish', 'subject', 'would', 'base verb'],
        parts: ['I', 'wish', 'it', 'would', 'stop raining.'],
        focus: 3,
        why: 'Would focuses on a change you want to see. It can express impatience with a repeated or continuing situation.',
      },
      {
        title: 'Annoying habit',
        roles: ['subject', 'wish', 'subject', 'would', 'base verb'],
        parts: ['I', 'wish', 'they', 'wouldn’t', 'shout.'],
        focus: 3,
        why: 'The speaker wants a change in someone else’s behaviour. For a state, prefer a past form such as I wish I knew.',
      },
    ],
    memory: 'Give it a rest! A less direct complaint is “I wish you’d stop.”',
    traps: [
      [
        'Wanted change',
        'I wish it would stopped raining.',
        'I wish it would stop raining.',
        'Would focuses on a change you want to see. It can express impatience with a repeated or continuing situation.',
      ],
    ],
  },
  b2_17: {
    art: 'platform',
    variants: [
      {
        title: 'Which train?',
        roles: ['noun', 'relative clause', 'main verb'],
        parts: ['The train', 'that leaves at six', 'is full.'],
        focus: 1,
        why: 'The clause identifies one train among several. Keep it close to the noun without commas.',
      },
      {
        title: 'Extra detail',
        roles: ['noun', 'relative clause', 'main verb'],
        parts: ['The night train,', 'which leaves at six,', 'is full.'],
        focus: 1,
        why: 'The train is already identified. Commas mark an aside. Use which for a thing in this kind of clause.',
      },
    ],
    memory: 'By the way… If the detail sounds like an aside, put commas around it.',
    traps: [
      [
        'Extra detail',
        'The night train, that leaves at six, is full.',
        'The night train, which leaves at six, is full.',
        'The train is already identified. Commas mark an aside. Use which for a thing in this kind of clause.',
      ],
    ],
  },
  b2_18: {
    art: 'tickets',
    variants: [
      {
        title: 'Conversation',
        roles: ['noun', 'relative clause', 'main verb'],
        parts: ['The seat', 'I paid for', 'is taken.'],
        focus: 1,
        why: 'In conversation the preposition can stay at the end of the relative clause. The object pronoun can disappear.',
      },
      {
        title: 'Formal',
        roles: ['noun', 'relative clause', 'main verb'],
        parts: ['The seat', 'for which I paid', 'is taken.'],
        focus: 1,
        why: 'With a fronted preposition, keep which for a thing or whom for a person. That cannot follow the preposition here.',
      },
    ],
    memory: 'What are you waiting for? The final for is natural in conversation.',
    traps: [
      [
        'Formal',
        'The seat for that I paid is taken.',
        'The seat for which I paid is taken.',
        'With a fronted preposition, keep which for a thing or whom for a person. That cannot follow the preposition here.',
      ],
    ],
  },
  b2_19: {
    art: 'storm',
    variants: [
      {
        title: 'Adjective',
        roles: ['subject', 'verb', 'degree phrase', 'result'],
        parts: ['The wind', 'was', 'so strong', 'that we stopped.'],
        focus: 2,
        why: 'Put so before an adjective or adverb. The that clause states the result.',
        formula: ['so', 'adjective', 'that + result'],
      },
      {
        title: 'Noun phrase',
        roles: ['subject', 'verb', 'degree phrase', 'result'],
        parts: ['It', 'was', 'such a strong wind', 'that we stopped.'],
        focus: 2,
        why: 'Such introduces a noun phrase. Put a after such with a singular countable noun.',
        formula: ['such', 'noun phrase', 'that + result'],
      },
    ],
    memory: 'So far, so good. Use so with a quality and such with a noun phrase.',
    traps: [
      [
        'Adjective',
        'The wind was such strong that we stopped.',
        'The wind was so strong that we stopped.',
        'Put so before an adjective or adverb. The that clause states the result.',
      ],
    ],
  },
  b2_20: {
    art: 'coast',
    variants: [
      {
        title: 'Familiar',
        roles: ['subject', 'verb phrase', 'verb-ing', 'detail'],
        parts: ['I', 'am used to', 'travelling', 'alone.'],
        focus: 1,
        why: 'This already feels normal. To is a preposition here, so use a noun or an ing form after it.',
        formula: ['be used to', 'verb-ing'],
      },
      {
        title: 'Becoming familiar',
        roles: ['subject', 'verb phrase', 'verb-ing', 'detail'],
        parts: ['I', 'am getting used to', 'travelling', 'alone.'],
        focus: 1,
        why: 'Getting describes the process of adapting. Compare “I used to travel”, a former habit.',
        formula: ['get used to', 'verb-ing'],
      },
    ],
    memory: 'You get used to it. Replace it with doing it and keep the ing.',
    traps: [
      [
        'Familiar',
        'I am used to travel alone.',
        'I am used to travelling alone.',
        'This already feels normal. To is a preposition here, so use a noun or an ing form after it.',
      ],
    ],
  },
  b2_21: {
    art: 'viaduct',
    variants: [
      {
        title: 'Prediction',
        roles: ['report', 'subject', 'future in past', 'verb phrase'],
        parts: ['I knew', 'the train', 'would', 'leave soon.'],
        focus: 2,
        why: 'Look ahead from a past viewpoint. An earlier will becomes would. We don’t say whether the train actually left.',
      },
      {
        title: 'Plan',
        roles: ['subject', 'future in past', 'base verb', 'object'],
        parts: ['We', 'were going to', 'take', 'that train.'],
        focus: 1,
        why: 'Was or were going to reports a past intention. It may have changed later.',
      },
    ],
    memory: 'Little did I know… From that point in a story, what happens next often takes would.',
    traps: [
      [
        'Prediction',
        'I knew the train would left soon.',
        'I knew the train would leave soon.',
        'Look ahead from a past viewpoint. An earlier will becomes would. We don’t say whether the train actually left.',
      ],
    ],
  },
  b2_22: {
    art: 'tickets',
    variants: [
      {
        title: 'Announcement',
        roles: ['subject', 'be to', 'base verb', 'time'],
        parts: ['The train', 'is to', 'depart', 'at six.'],
        focus: 1,
        why: 'In an official announcement, be to presents a scheduled arrangement. In everyday speech, “It leaves at six” is simpler.',
      },
      {
        title: 'Instruction',
        roles: ['subject', 'be to', 'base verb', 'time'],
        parts: ['Passengers', 'are to', 'board', 'now.'],
        focus: 1,
        why: 'With people as subjects, be to can give a formal instruction. Match are to the plural subject.',
      },
    ],
    memory: 'Orders are orders. “You are to wait” gives a formal instruction.',
    traps: [
      [
        'Announcement',
        'The train is to departs at six.',
        'The train is to depart at six.',
        'In an official announcement, be to presents a scheduled arrangement. In everyday speech, “It leaves at six” is simpler.',
      ],
    ],
  },
  b2_23: {
    art: 'people',
    variants: [
      {
        title: 'Duty',
        roles: ['subject', 'ought to', 'base verb', 'detail'],
        parts: ['We', 'ought to', 'help', 'them.'],
        focus: 1,
        why: 'Ought to recommends the right thing to do. Unlike should, ought normally keeps to.',
      },
      {
        title: 'Expectation',
        roles: ['subject', 'ought to', 'base verb', 'detail'],
        parts: ['The train', 'ought to', 'arrive', 'soon.'],
        focus: 1,
        why: 'The timetable gives us a reason to expect the arrival. This is a prediction, not advice to the train.',
      },
    ],
    memory: 'You ought to know better. Keep ought and to together.',
    traps: [
      [
        'Duty',
        'We ought help them.',
        'We ought to help them.',
        'Ought to recommends the right thing to do. Unlike should, ought normally keeps to.',
      ],
    ],
  },
  b2_24: {
    art: 'bag',
    variants: [
      {
        title: 'Modal',
        roles: ['subject', 'negative', 'verb phrase'],
        parts: ['You', 'needn’t', 'carry it.'],
        focus: 1,
        why: 'Modal need in a negative takes the plain verb. It says there is no obligation.',
      },
      {
        title: 'Ordinary verb',
        roles: ['subject', 'negative', 'verb phrase'],
        parts: ['You', 'don’t need to', 'carry it.'],
        focus: 1,
        why: 'Ordinary need uses do for the negative and keeps to before another verb.',
      },
    ],
    memory: 'No need to worry. With modal needn’t, drop to and say needn’t worry.',
    traps: [
      [
        'Modal',
        'You needn’t to carry it.',
        'You needn’t carry it.',
        'Modal need in a negative takes the plain verb. It says there is no obligation.',
      ],
    ],
  },
  b2_25: {
    art: 'waves',
    variants: [
      {
        title: 'Modal',
        roles: ['subject', 'negative', 'verb phrase'],
        parts: ['I', 'daren’t', 'look down.'],
        focus: 1,
        why: 'Modal dare takes the plain verb in this negative. It sounds particularly British.',
      },
      {
        title: 'Ordinary verb',
        roles: ['subject', 'negative', 'verb phrase'],
        parts: ['I', 'don’t dare to', 'look down.'],
        focus: 1,
        why: 'Ordinary dare can take to after a negative with do. In speech, don’t dare look is possible too.',
      },
    ],
    memory: 'How dare you! Modal dare puts the subject after dare in this exclamation.',
    traps: [
      [
        'Modal',
        'I daren’t to look down.',
        'I daren’t look down.',
        'Modal dare takes the plain verb in this negative. It sounds particularly British.',
      ],
    ],
  },
  b2_26: {
    art: 'bag',
    variants: [
      {
        title: 'Same person',
        roles: ['subject', 'verb', 'reflexive', 'detail'],
        parts: ['I', 'hurt', 'myself', 'lifting it.'],
        focus: 2,
        why: 'I did the action and also felt its effect. Use the reflexive when both roles refer to the same person.',
      },
      {
        title: 'Emphasis',
        roles: ['subject', 'verb', 'object', 'emphasis'],
        parts: ['I', 'packed', 'the bag', 'myself.'],
        focus: 3,
        why: 'Myself now emphasises who did the packing. Remove it and the main sentence still works.',
      },
    ],
    memory: 'Do it yourself. Yourself emphasises the person doing the work.',
    traps: [
      [
        'Same person',
        'I hurt me lifting it.',
        'I hurt myself lifting it.',
        'I did the action and also felt its effect. Use the reflexive when both roles refer to the same person.',
      ],
    ],
  },
  b2_27: {
    art: 'friends',
    variants: [
      {
        title: 'One unit',
        roles: ['group', 'verb', 'detail'],
        parts: ['The team', 'is', 'ready to board.'],
        focus: 1,
        why: 'Treat the team as a single unit and choose a singular verb. This is the usual choice in American English.',
      },
      {
        title: 'Individuals',
        roles: ['group', 'verb', 'detail'],
        parts: ['The team', 'are', 'checking their tickets.'],
        focus: 1,
        why: 'In British English a plural verb can highlight the members acting individually. Keep the pronoun consistent with that reading.',
      },
    ],
    memory: 'All for one and one for all. British English can picture one team or all its members.',
    traps: [
      [
        'One unit',
        'The team is ready to board. They has their tickets.',
        'The team is ready to board. They have their tickets.',
        'The first sentence treats the team as a unit. The second refers to the members individually. The plural pronoun they needs have.',
      ],
    ],
  },
  b2_28: {
    art: 'coast',
    variants: [
      {
        title: 'One part',
        roles: ['fraction', 'of phrase', 'verb', 'result'],
        parts: ['One third', 'of the route', 'is', 'closed.'],
        focus: 0,
        why: 'With one part use the singular ordinal third. The route is a single stretch, so the verb is singular.',
      },
      {
        title: 'Several parts',
        roles: ['fraction', 'of phrase', 'verb', 'result'],
        parts: ['Two thirds', 'of the trains', 'are', 'late.'],
        focus: 0,
        why: 'Use the plural thirds for two parts. Trains is plural, so use are.',
      },
    ],
    memory: 'Two halves make a whole. More than one half gives halves.',
    traps: [
      [
        'One part',
        'One thirds of the route is closed.',
        'One third of the route is closed.',
        'With one part use the singular ordinal third. The route is a single stretch, so the verb is singular.',
      ],
    ],
  },
  b2_29: {
    art: 'viaduct',
    variants: [
      {
        title: 'Two journeys',
        roles: ['subject', 'verb', 'comparison', 'detail'],
        parts: ['We', 'travelled', 'faster', 'than usual.'],
        focus: 2,
        why: 'Fast already works as an adverb. Add er for a comparison. With longer adverbs, use more, as in more slowly.',
      },
      {
        title: 'Whole group',
        roles: ['subject', 'verb', 'comparison', 'detail'],
        parts: ['Our train', 'arrived', 'earliest', 'of all.'],
        focus: 2,
        why: 'Compare one arrival with the whole group. Early becomes earliest. For carefully use most carefully.',
      },
    ],
    memory: 'The sooner, the better. Soon becomes sooner. Well becomes better.',
    traps: [
      [
        'Two journeys',
        'We travelled more faster than usual.',
        'We travelled faster than usual.',
        'Fast already works as an adverb. Add er for a comparison. With longer adverbs, use more, as in more slowly.',
      ],
    ],
  },
  c1_01: {
    art: 'waves',
    variants: [
      {
        title: 'Neutral',
        roles: ['subject', 'auxiliary', 'negative adverb', 'main verb + object'],
        parts: ['We', 'had', 'never', 'seen such waves.'],
        why: 'In ordinary word order, “we” comes before “had”. Place “never” between the auxiliary and the main verb.',
        formula: ['subject', 'had', 'never', 'past participle'],
        caption: 'From the carriage window',
        focus: 0,
        hints: [
          'The subject normally comes first in this statement.',
          '“Had” sits after “we” in ordinary word order.',
          'For neutral emphasis, “never” sits after “had”.',
          '“Seen” stays in its past participle form in both versions.',
        ],
        headline: 'We had <mark>never seen</mark> such waves.',
      },
      {
        title: 'Emphatic',
        roles: ['negative adverb', 'auxiliary', 'subject', 'main verb + object'],
        parts: ['Never', 'had', 'we', 'seen such waves.'],
        why: 'Open with “never” for dramatic emphasis. Move “had” before the subject “we”. This is still a statement.',
        formula: ['never', 'auxiliary', 'subject', 'main verb'],
        caption: 'The same view, with emphasis',
        focus: 0,
        hints: [
          'Putting “never” first makes the experience sound extraordinary.',
          'After initial “never”, move the auxiliary “had” before “we”.',
          'The subject “we” follows the auxiliary in this inverted statement.',
          '“Seen” stays in its past participle form in both versions.',
        ],
        headline: '<mark>Never had we</mark> seen such waves.',
      },
    ],
    memory:
      'Never have I ever… The game starts with the same inversion. Never brings have in front of I.',
    traps: [
      [
        'Subject first',
        'Never we had seen such waves.',
        'Never had we seen such waves.',
        'Fronting “never” triggers inversion. The auxiliary moves ahead of the subject, while the main verb stays in place.',
        'After an opening negative adverb, look for auxiliary → subject.',
      ],
      [
        'Double past',
        'Rarely did we saw land.',
        'Rarely did we see land.',
        'Past tense is already marked by “did”. Keep “see” in the base form.',
        'Restore the neutral form to check the tense. “We rarely saw land.”',
      ],
      [
        'Wrong clause',
        'Not until did the fog lift we left.',
        'Not until the fog lifted did we leave.',
        'The time clause stays in ordinary order. Invert the main clause after it.',
        'Find the point where the time expression ends.',
      ],
    ],
    deep: {
      title: 'What changes when “never” comes first?',
      lead: 'The event stays the same. Moving a negative adverb to the front gives it extra force and changes the order of the subject and auxiliary. It can sound dramatic in a story or emphatic in a speech.',
      points: [
        [
          'What if there is no auxiliary?',
          'Add “do”, “does” or “did” in the simple present or past. Put the subject after it and return the main verb to its base form.',
          'We seldom saw land. → Seldom did we see land.',
        ],
        [
          'Does every initial negative cause inversion?',
          'No. If the negative expression is the subject itself, keep the normal order. In “Nobody moved”, “nobody” is the subject.',
          'No passenger complained. / Never did a passenger complain.',
        ],
        [
          'What happens after “not until”?',
          'Keep ordinary word order inside the time clause. Invert the main clause that follows it. The listener waits for the main event.',
          'Not until the fog cleared did we see the cliffs.',
        ],
        [
          'Would I say it to a friend?',
          'You could, especially for comic or dramatic effect. In a casual update, the neutral form is usually a better fit.',
          '“I’ve never seen anything like it!”',
        ],
      ],
    },
    quiz: [
      'Look at those waves! How would you start a dramatic account of this trip?',
      'Never had I seen such waves.',
      'Never I had seen such waves.',
      'Initial “never” brings “had” in front of “I” for dramatic effect.',
      'Check the order of “I” and “had” after “never”.',
      'That sounds like the first line of a novel.',
    ],
  },
  c1_02: {
    art: 'friends',
    variants: [
      {
        title: 'Clause first',
        roles: ['focus', 'auxiliary', 'subject', 'verb + contrast'],
        parts: ['Not only', 'did', 'we', 'miss it, but we also got lost.'],
        focus: 0,
        why: 'Starting a clause with not only puts the auxiliary before the subject. Without an auxiliary, supply do, does or did and use a plain verb.',
        formula: ['not only', 'auxiliary', 'subject', 'verb', 'but also …'],
      },
      {
        title: 'Inside a clause',
        roles: ['subject', 'verb', 'focus', 'contrast'],
        parts: ['We', 'missed', 'not only', 'the train but also the bus.'],
        focus: 2,
        why: 'Here not only introduces the first of two objects. Keep ordinary subject–verb order and balance the two noun phrases.',
        formula: ['subject', 'verb', 'not only X', 'but also Y'],
      },
    ],
    memory: 'But wait, there’s more! Open with not only to announce the extra point.',
    traps: [
      [
        'Clause first',
        'Not only we missed it, but we also got lost.',
        'Not only did we miss it, but we also got lost.',
        'Starting a clause with not only puts the auxiliary before the subject. Without an auxiliary, supply do, does or did and use a plain verb.',
      ],
    ],
  },
  c1_03: {
    art: 'platform',
    variants: [
      {
        title: 'Barely in time',
        roles: ['opener', 'auxiliary', 'subject', 'past participle', 'next event'],
        parts: ['Hardly', 'had', 'we', 'boarded', 'when it left.'],
        focus: 0,
        why: 'Hardly or scarcely at the front triggers inversion. When introduces the event that followed immediately.',
        formula: ['hardly had', 'subject', 'past participle', 'when …'],
      },
      {
        title: 'Immediate sequence',
        roles: ['opener', 'auxiliary', 'subject', 'past participle', 'next event'],
        parts: ['No sooner', 'had', 'we', 'boarded', 'than it left.'],
        focus: 0,
        why: 'No sooner uses than, like a comparison. The first event takes the past perfect in this pattern.',
        formula: ['no sooner had', 'subject', 'past participle', 'than …'],
      },
    ],
    memory: 'Sooner rather than later. Sooner pairs with than. Hardly pairs with when.',
    traps: [
      [
        'Barely in time',
        'Hardly had we boarded than it left.',
        'Hardly had we boarded when it left.',
        'Hardly or scarcely at the front triggers inversion. When introduces the event that followed immediately.',
      ],
    ],
  },
  c1_04: {
    art: 'viaduct',
    variants: [
      {
        title: 'Past possibility',
        roles: ['auxiliary', 'subject', 'condition', 'result'],
        parts: ['Had', 'we', 'run,', 'we would have caught it.'],
        focus: 0,
        why: 'Remove if and move had before the subject. Had we run means if we had run. The result still looks back.',
        formula: ['had', 'subject', 'past participle', 'result'],
      },
      {
        title: 'Future possibility',
        roles: ['auxiliary', 'subject', 'condition', 'result'],
        parts: ['Should', 'you', 'need help,', 'call me.'],
        focus: 0,
        why: 'Should you need means if you should need. It makes a future contingency sound formal and tentative.',
        formula: ['should', 'subject', 'base verb', 'result'],
      },
    ],
    memory: 'Had I known… Restore if to check the word order. If I had known…',
    traps: [
      [
        'Past possibility',
        'Had we ran, we would have caught it.',
        'Had we run, we would have caught it.',
        'Remove if and move had before the subject. Had we run means if we had run. The result still looks back.',
      ],
    ],
  },
  c1_05: {
    art: 'bag',
    variants: [
      {
        title: 'Person in focus',
        roles: ['it + be', 'focus', 'relative clause'],
        parts: ['It was', 'Jo', 'who found the bag.'],
        focus: 1,
        why: 'The discovery is known. Put the disputed person after was to correct the listener about who did it.',
      },
      {
        title: 'Object in focus',
        roles: ['it + be', 'focus', 'relative clause'],
        parts: ['It was', 'the bag', 'that Jo found.'],
        focus: 1,
        why: 'Now the disputed information is the object. The clause that follows supplies the shared background.',
      },
    ],
    memory: 'It takes two to tango. To single out one partner, begin “It was Jo who…”',
    traps: [
      [
        'Person in focus',
        'It was Jo which found the bag.',
        'It was Jo who found the bag.',
        'The discovery is known. Put the disputed person after was to correct the listener about who did it.',
      ],
    ],
  },
  c1_06: {
    art: 'waves',
    variants: [
      {
        title: 'Reveal last',
        roles: ['what clause', 'be', 'focus'],
        parts: ['What surprised me', 'was', 'the noise.'],
        focus: 2,
        why: 'The what clause sets up a question in the listener’s mind. Delay the answer until after was for emphasis.',
      },
      {
        title: 'Reveal first',
        roles: ['focus', 'be', 'what clause'],
        parts: ['The noise', 'was', 'what surprised me.'],
        focus: 0,
        why: 'Reversing the pattern makes the noise the starting point. Use statement order inside the what clause.',
      },
    ],
    memory: 'What you see is what you get. Each what clause works like a noun.',
    traps: [
      [
        'Reveal last',
        'What surprised me were the noise.',
        'What surprised me was the noise.',
        'The what clause sets up a question in the listener’s mind. Delay the answer until after was for emphasis.',
      ],
    ],
  },
  c1_07: {
    art: 'platform',
    variants: [
      {
        title: 'Formal demand',
        roles: ['request', 'subject', 'verb', 'detail'],
        parts: ['They insist that', 'he', 'be', 'on time.'],
        focus: 2,
        why: 'After a demand, formal English can use the plain verb for every person. Even he takes be. An assertion that he is on time has a different meaning.',
      },
      {
        title: 'British alternative',
        roles: ['request', 'subject', 'verb', 'detail'],
        parts: ['They insist that', 'he', 'should be', 'on time.'],
        focus: 2,
        why: 'British English also uses should plus the plain verb for a demanded action, especially after suggest, recommend and insist.',
      },
    ],
    memory: 'So be it. Be can stand in its plain form to express what should happen.',
    traps: [
      [
        'Formal demand',
        'They insist that he to be on time.',
        'They insist that he be on time.',
        'After a demand, formal English can use the plain verb for every person. Even he takes be. An assertion that he is on time has a different meaning.',
      ],
    ],
  },
  c1_08: {
    art: 'people',
    variants: [
      {
        title: 'Overdue',
        roles: ['opening', 'subject', 'past form'],
        parts: ['It’s high time', 'we', 'left.'],
        focus: 2,
        why: 'The train is waiting. The past form after high time expresses impatience about the present.',
        formula: ['it’s high time', 'subject', 'past simple'],
      },
      {
        title: 'Neutral',
        roles: ['opening', 'infinitive', 'detail'],
        parts: ['It’s time', 'to leave', 'now.'],
        focus: 1,
        why: 'A to-infinitive after it’s time states what should happen now without the same suggestion of delay.',
        formula: ['it’s time', 'to', 'base verb'],
      },
    ],
    memory:
      'It’s now or never. «Сейчас или никогда». If the moment is overdue, say “It’s high time we left”.',
    traps: [
      [
        'Overdue',
        'It’s high time we to leave.',
        'It’s high time we left.',
        'The train is waiting. The past form after high time expresses impatience about the present.',
      ],
    ],
  },
  c1_09: {
    art: 'waves',
    variants: [
      {
        title: 'Unreal comparison',
        roles: ['main clause', 'link', 'subject', 'verb phrase'],
        parts: ['He speaks', 'as if', 'he', 'owned the lighthouse.'],
        focus: 3,
        why: 'The past form creates distance from reality. The speaker doubts he owns it. Were can do the same for be.',
      },
      {
        title: 'Open possibility',
        roles: ['main clause', 'link', 'subject', 'verb phrase'],
        parts: ['He speaks', 'as though', 'he', 'knows the keeper.'],
        focus: 3,
        why: 'A present form leaves the comparison open as a real possibility. As though and as if are interchangeable here.',
      },
    ],
    memory: 'As if! The dismissive exclamation helps you remember the doubtful reading.',
    traps: [
      [
        'Unreal comparison',
        'He speaks as if he own the lighthouse.',
        'He speaks as if he owned the lighthouse.',
        'The past form creates distance from reality. The speaker doubts he owns it. Were can do the same for be.',
      ],
    ],
  },
  c1_10: {
    art: 'friends',
    variants: [
      {
        title: 'Positive echo',
        roles: ['agreement', 'auxiliary', 'subject'],
        parts: ['So', 'do', 'I.'],
        focus: 0,
        why: 'After “I love trains”, use so and copy the tense with do. Put the subject last. After “I’m tired”, say “So am I”.',
        formula: ['so', 'auxiliary', 'subject'],
      },
      {
        title: 'Negative echo',
        roles: ['agreement', 'auxiliary', 'subject'],
        parts: ['Neither', 'can', 'I.'],
        focus: 0,
        why: 'After “I can’t drive”, neither carries the negative meaning. Repeat can without another negative.',
        formula: ['neither', 'auxiliary', 'subject'],
      },
    ],
    memory: 'Me too and me neither are informal shortcuts. Expand them to hear the auxiliary.',
    traps: [
      [
        'Positive echo',
        'So do me.',
        'So do I.',
        'After “I love trains”, use so and copy the tense with do. Put the subject last. After “I’m tired”, say “So am I”.',
      ],
    ],
  },
  c1_11: {
    art: 'storm',
    variants: [
      {
        title: 'Hope',
        roles: ['subject', 'verb', 'substitute'],
        parts: ['I', 'hope', 'so.'],
        focus: 2,
        why: 'Will the rain stop? So stands for the entire positive idea. Hope shows a wish, while think gives an opinion.',
      },
      {
        title: 'Fear',
        roles: ['subject', 'verb', 'substitute'],
        parts: ['I', 'am afraid', 'so.'],
        focus: 2,
        why: 'Is the train cancelled? So confirms the idea and “I’m afraid” marks unwelcome news. To deny it, say “I’m afraid not”.',
      },
    ],
    memory: 'I told you so. A single so can stand for a whole earlier claim.',
    traps: [
      [
        'Hope',
        'I hope it so.',
        'I hope so.',
        'Will the rain stop? So stands for the entire positive idea. Hope shows a wish, while think gives an opinion.',
      ],
    ],
  },
  c1_12: {
    art: 'bag',
    variants: [
      {
        title: 'Defining object',
        roles: ['noun', 'relative clause', 'main clause'],
        parts: ['The bag', 'I left here', 'has gone.'],
        focus: 1,
        why: 'The omitted object pronoun is understood after left. You need the clause to identify which bag. You could restore that or which.',
      },
      {
        title: 'Parenthetical',
        roles: ['noun', 'relative clause', 'main clause'],
        parts: ['My bag,', 'which I left here,', 'has gone.'],
        focus: 1,
        why: 'My bag already identifies the item. The extra clause needs a relative pronoun and a pair of commas. Dropping which would break it.',
      },
    ],
    memory: 'By the way… Parenthetical information needs boundaries and its own relative word.',
    traps: [
      [
        'Parenthetical',
        'My bag, I left here, has gone.',
        'My bag, which I left here, has gone.',
        'My bag already identifies the item. The extra clause needs a relative pronoun and a pair of commas. Dropping which would break it.',
      ],
    ],
  },
  c1_13: {
    art: 'platform',
    variants: [
      {
        title: 'Person',
        roles: ['noun', 'preposition + relative', 'subject + verb', 'main clause'],
        parts: ['The guard', 'to whom', 'I spoke', 'was helpful.'],
        focus: 1,
        why: 'Use whom for a person after a fronted preposition in formal writing. In conversation try the guard I spoke to.',
      },
      {
        title: 'Thing',
        roles: ['noun', 'preposition + relative', 'subject + verb', 'main clause'],
        parts: ['The train', 'on which', 'I travelled', 'was full.'],
        focus: 1,
        why: 'Use which for a thing. Choose the preposition from the underlying phrase, here travelled on the train.',
      },
    ],
    memory: 'To whom it may concern. A formal greeting fixes to and whom together.',
    traps: [
      [
        'Person',
        'The guard to who I spoke was helpful.',
        'The guard to whom I spoke was helpful.',
        'Use whom for a person after a fronted preposition in formal writing. In conversation try the guard I spoke to.',
      ],
    ],
  },
  c1_14: {
    art: 'viaduct',
    variants: [
      {
        title: 'Action',
        roles: ['subject', 'verb', 'object'],
        parts: ['The train', 'arrived', 'late.'],
        focus: 1,
        why: 'A verb puts the event in motion. This version tells us what happened directly.',
      },
      {
        title: 'Event as a noun',
        roles: ['possessive', 'noun', 'verb phrase'],
        parts: ['The train’s', 'late arrival', 'caused confusion.'],
        focus: 1,
        why: 'Arrival turns the action into a thing we can discuss as a cause. Late now modifies a noun.',
      },
    ],
    memory: 'Actions speak louder than words. Act becomes action, arrive becomes arrival.',
    traps: [
      [
        'Event as a noun',
        'The train’s late arrive caused confusion.',
        'The train’s late arrival caused confusion.',
        'Arrival turns the action into a thing we can discuss as a cause. Late now modifies a noun.',
      ],
    ],
  },
  c1_15: {
    art: 'coast',
    variants: [
      {
        title: 'Agent visible',
        roles: ['subject', 'verb phrase', 'object'],
        parts: ['Engineers', 'inspected', 'the bridge.'],
        focus: 1,
        why: 'Name the people when responsibility matters. The verb makes the action easy to follow.',
      },
      {
        title: 'Process as topic',
        roles: ['noun phrase', 'verb phrase', 'detail'],
        parts: ['Inspection of the bridge', 'revealed', 'a fault.'],
        focus: 0,
        why: 'A noun phrase lets the process become the topic of the next claim. Restore the verb if a string of nouns hides who did what.',
      },
    ],
    memory: 'Knowledge is power. Know becomes knowledge when the idea itself is the subject.',
    traps: [
      [
        'Process as topic',
        'The inspect of the bridge revealed a fault.',
        'Inspection of the bridge revealed a fault.',
        'A noun phrase lets the process become the topic of the next claim. Restore the verb if a string of nouns hides who did what.',
      ],
    ],
  },
  c1_16: {
    art: 'waves',
    variants: [
      {
        title: 'Same time',
        roles: ['participle clause', 'subject', 'main verb'],
        parts: ['Walking along the cliff,', 'we', 'saw the lighthouse.'],
        focus: 0,
        why: 'We did both actions. A short ing clause can show what was happening at the same time as the main event.',
      },
      {
        title: 'Reason',
        roles: ['participle clause', 'subject', 'main verb'],
        parts: ['Knowing the risks,', 'we', 'stayed back.'],
        focus: 0,
        why: 'The ing clause now gives the reason. Its implied subject must still fit the subject that follows.',
      },
    ],
    memory: 'Seeing is believing. In “Seeing the waves, we stopped”, ask who was seeing them.',
    traps: [
      [
        'Same time',
        'Walking along the cliff, the lighthouse came into view.',
        'Walking along the cliff, we saw the lighthouse.',
        'We did both actions. A short ing clause can show what was happening at the same time as the main event.',
      ],
    ],
  },
  c1_17: {
    art: 'storm',
    variants: [
      {
        title: 'Passive meaning',
        roles: ['participle clause', 'subject', 'main verb'],
        parts: ['Delayed by the storm,', 'we', 'waited inside.'],
        focus: 0,
        why: 'We experienced the delay. A past participle clause can shorten a passive description. Put the people affected immediately after it.',
      },
      {
        title: 'Earlier action',
        roles: ['participle clause', 'subject', 'main verb'],
        parts: ['Having checked the forecast,', 'we', 'stayed inside.'],
        focus: 0,
        why: 'Having plus a participle shows that the same people completed the check before making the decision.',
      },
    ],
    memory: 'Once bitten, twice shy. Bitten describes the person affected.',
    traps: [
      [
        'Earlier action',
        'Having check the forecast, we stayed inside.',
        'Having checked the forecast, we stayed inside.',
        'Having plus a participle shows that the same people completed the check before making the decision.',
      ],
    ],
  },
  c2_01: {
    art: 'storm',
    variants: [
      {
        title: 'Exception',
        roles: ['main clause', 'link', 'condition'],
        parts: ['We’ll sail', 'unless', 'it rains.'],
        focus: 1,
        why: 'Unless introduces an exception. We will sail if it does not rain. A second negative would change the meaning.',
      },
      {
        title: 'Requirement',
        roles: ['main clause', 'link', 'condition'],
        parts: ['We’ll sail', 'provided', 'the sea is calm.'],
        focus: 1,
        why: 'Provided, as long as and on condition that introduce requirements. Here calm water is required. The condition takes a present form.',
      },
    ],
    memory:
      'No strings attached. When there is a condition, provided introduces it and unless names an exception.',
    traps: [
      [
        'Exception',
        'We’ll sail unless it will rain.',
        'We’ll sail unless it rains.',
        'Unless introduces an exception. We will sail if it does not rain. A second negative would change the meaning.',
      ],
    ],
  },
  c2_02: {
    art: 'viaduct',
    variants: [
      {
        title: 'Live possibility',
        roles: ['opening', 'subject', 'verb phrase'],
        parts: ['What if', 'we', 'miss the train?'],
        focus: 2,
        why: 'The present treats a missed connection as a genuine possibility ahead. The listener is invited to consider a response.',
      },
      {
        title: 'Counterfactual',
        roles: ['opening', 'subject', 'verb phrase'],
        parts: ['Suppose', 'we', 'had missed the train.'],
        focus: 2,
        why: 'The past perfect asks the listener to rewrite a past that is already settled. With missed alone, the situation could be hypothetical now.',
      },
    ],
    memory:
      'What if…? Move from miss to missed to had missed as you step away from the actual situation.',
    traps: [
      [
        'Live possibility',
        'What if we will missed the train?',
        'What if we miss the train?',
        'The present treats a missed connection as a genuine possibility ahead. The listener is invited to consider a response.',
      ],
    ],
  },
  c2_03: {
    art: 'platform',
    variants: [
      {
        title: 'Restricted time',
        roles: ['opening', 'auxiliary', 'subject', 'verb phrase'],
        parts: ['Only then', 'did', 'we', 'see the sign.'],
        focus: 0,
        why: 'Only then restricts the time. Invert the main clause, adding did and using see. After only when, leave the time clause itself in ordinary order.',
      },
      {
        title: 'Restricted subject',
        roles: ['subject', 'verb', 'object'],
        parts: ['Only we', 'saw', 'the sign.'],
        focus: 0,
        why: 'Only modifies the subject. There is no initial restrictive adverbial here, so no inversion follows.',
      },
    ],
    memory: 'Only time will tell. Only modifies the subject time, so will stays after it.',
    traps: [
      [
        'Restricted time',
        'Only then we saw the sign.',
        'Only then did we see the sign.',
        'Only then restricts the time. Invert the main clause, adding did and using see. After only when, leave the time clause itself in ordinary order.',
      ],
    ],
  },
  c2_04: {
    art: 'waves',
    variants: [
      {
        title: 'Literary',
        roles: ['so + adjective', 'be', 'subject', 'result'],
        parts: ['So high', 'were', 'the waves', 'that we turned back.'],
        focus: 0,
        why: 'Fronting so and a degree adjective produces literary emphasis. Put were before the subject. With an adverb, use an auxiliary, as in so fast did it rise.',
      },
      {
        title: 'Neutral',
        roles: ['subject', 'be', 'degree', 'result'],
        parts: ['The waves', 'were', 'so high', 'that we turned back.'],
        focus: 2,
        why: 'The everyday version leaves the subject first. The same that clause expresses the consequence.',
      },
    ],
    memory: 'So far, so good. For dramatic effect put so high first, then move the verb.',
    traps: [
      [
        'Literary',
        'So high the waves were that we turned back.',
        'So high were the waves that we turned back.',
        'Fronting so and a degree adjective produces literary emphasis. Put were before the subject. With an adverb, use an auxiliary, as in so fast did it rise.',
      ],
    ],
  },
  c2_05: {
    art: 'storm',
    variants: [
      {
        title: 'Firm claim',
        roles: ['subject', 'past verb', 'object'],
        parts: ['The storm', 'caused', 'the delay.'],
        why: 'Use a direct statement when you can support the causal link. You’re committing yourself to this explanation.',
        formula: ['subject', 'past verb', 'object'],
        caption: 'A confirmed cause',
        focus: 1,
        hints: [
          '“The storm” is the possible cause, and it’s singular.',
          '“Caused” presents the link as a fact.',
          '“The delay” is the outcome being explained.',
        ],
        headline: 'The storm <mark>caused</mark> the delay.',
      },
      {
        title: 'Tentative claim',
        roles: ['subject', 'hedge', 'perfect infinitive', 'object'],
        parts: ['The storm', 'appears', 'to have caused', 'the delay.'],
        why: '“Appears” signals a judgement based on what you know now. “To have caused” places the possible cause in the past.',
        formula: ['subject', 'appears to have', 'past participle'],
        caption: 'A likely explanation',
        focus: 1,
        hints: [
          '“The storm” is the possible cause, and it’s singular.',
          '“Appears” signals that you are drawing an inference from evidence.',
          'The perfect infinitive points back to an event before the present judgement.',
          '“The delay” is what the storm may have caused.',
        ],
        headline: 'The storm <mark>appears to have caused</mark> the delay.',
      },
    ],
    memory:
      'Looks can be deceiving. Use appears to when the evidence suggests a conclusion but leaves room for doubt.',
    traps: [
      [
        'Past infinitive',
        'The storm appears to caused the delay.',
        'The storm appears to have caused the delay.',
        'To refer to a past event after “appears”, use the perfect infinitive “to have” plus the past participle.',
        '“Appear” is present, but the suspected event is earlier. Use “to have” plus the participle.',
      ],
      [
        'Missing “to”',
        'The fault seems have spread.',
        'The fault seems to have spread.',
        '“Seem” takes a to-infinitive in this construction. Keep “to” before “have”.',
        'Read it aloud as “seems to have”.',
      ],
      [
        'Two subjects',
        'It appears the storm to have passed.',
        'It appears that the storm has passed.',
        'Choose an impersonal clause with “that” or make “the storm” the subject of “appears”.',
        'The other pattern is “The storm appears to have passed”.',
      ],
    ],
    deep: {
      title: 'How strong is your evidence?',
      lead: 'A hedge tells the reader how firmly you stand behind a claim. “Appears” signals an inference. The perfect infinitive “to have caused” places the suspected cause before the present judgement.',
      points: [
        [
          'What changes when I remove “have”?',
          '“Appears to cause” often describes a recurring relationship. “Appears to have caused” looks back at a particular event.',
          'The fault appears to cause delays. / It appears to have caused yesterday’s delay.',
        ],
        [
          'How can I avoid claiming causation?',
          'If two events happened together but the link is unknown, describe the timing or association. Adding “appears” still suggests a possible causal link.',
          'Delays increased during the storm.',
        ],
        [
          'When is a direct claim clearer?',
          'A confirmed finding often needs a clear statement. Attribute the conclusion to the evidence or to the people who established it.',
          'Investigators confirmed that floodwater damaged the signal.',
        ],
      ],
    },
    quiz: [
      'We’re here at last. No one’s confirmed why we were delayed. What should we tell the others?',
      'The storm seems to have caused the delay.',
      'The storm definitely caused the delay.',
      '“Seems to have” distinguishes a plausible explanation from a confirmed fact.',
      '“Definitely” claims more certainty than the evidence allows.',
      'That sounds fair. We’ll know more tomorrow.',
    ],
  },
  c2_06: {
    art: 'coast',
    variants: [
      {
        title: 'Consequence',
        roles: ['claim', 'link', 'second claim'],
        parts: ['The bridge was damaged.', 'Consequently,', 'services stopped.'],
        focus: 1,
        why: 'Consequently presents what follows as an effect. It commits the writer to a causal connection that the evidence should support.',
      },
      {
        title: 'Concession',
        roles: ['claim', 'link', 'second claim'],
        parts: ['The bridge was damaged.', 'Nevertheless,', 'services continued.'],
        focus: 1,
        why: 'Nevertheless flags an outcome that runs against expectations. Both markers can link independent sentences across a full stop.',
      },
    ],
    memory:
      'That said… signals a turn. Consequently follows the argument, nevertheless turns away.',
    traps: [
      [
        'Consequence',
        'The bridge was damaged, consequently services stopped.',
        'The bridge was damaged. Consequently, services stopped.',
        'Consequently presents what follows as an effect. It commits the writer to a causal connection that the evidence should support.',
      ],
    ],
  },
  c2_07: {
    art: 'bag',
    variants: [
      {
        title: 'Formal',
        roles: ['opening', 'request', 'detail'],
        parts: ['Would you mind', 'carrying', 'my bag?'],
        focus: 0,
        why: 'A longer indirect request gives the listener room to decline. Use an ing form after mind. Politeness also depends on tone and familiarity.',
      },
      {
        title: 'Familiar',
        roles: ['opening', 'request', 'detail'],
        parts: ['Can you', 'grab', 'my bag?'],
        focus: 0,
        why: 'Grab sounds casual and quick. Among friends the shorter request can sound warmer than elaborate formal wording.',
      },
    ],
    memory: 'Give me a hand. For more distance, “Would you mind helping me?”',
    traps: [
      [
        'Formal',
        'Would you mind to carry my bag?',
        'Would you mind carrying my bag?',
        'A longer indirect request gives the listener room to decline. Use an ing form after mind. Politeness also depends on tone and familiarity.',
      ],
    ],
  },
  c2_08: {
    art: 'bag',
    variants: [
      {
        title: 'Approval',
        roles: ['subject', 'be', 'adjective', 'detail'],
        parts: ['She', 'is', 'economical', 'with money.'],
        focus: 2,
        why: 'Economical suggests avoiding waste. It usually presents thrift as a strength.',
      },
      {
        title: 'Disapproval',
        roles: ['subject', 'be', 'adjective', 'detail'],
        parts: ['She', 'is', 'stingy', 'with money.'],
        focus: 2,
        why: 'Stingy suggests an unwillingness to spend or share. The behaviour may be identical, but the speaker’s judgement changes.',
      },
    ],
    memory: 'A penny saved is a penny earned. Thrifty praises saving, stingy criticises it.',
    traps: [
      [
        'Approval',
        'She is economic with money.',
        'She is economical with money.',
        'Economical suggests avoiding waste. It usually presents thrift as a strength.',
      ],
    ],
  },
  c2_09: {
    art: 'friends',
    variants: [
      {
        title: 'Anaphora',
        roles: ['first clause', 'second clause', 'third clause'],
        parts: ['We watched,', 'we waited,', 'we worried.'],
        focus: 0,
        why: 'Repeating we at the beginning of successive units is anaphora. Three parallel units also create a tricolon.',
      },
      {
        title: 'Chiasmus',
        roles: ['first clause', 'second clause', 'third clause'],
        parts: ['We shaped', 'the coast,', 'the coast shaped us.'],
        focus: 2,
        why: 'Reversing the roles in a second balanced clause creates a mirrored pattern. Repeating the same words in reverse is also called antimetabole.',
      },
    ],
    memory: 'All for one, one for all. The second half mirrors the first.',
    traps: [
      [
        'Aim for anaphora',
        'We watched, waited and worried.',
        'We watched, we waited, we worried.',
        'The first version is grammatical and has three parts. For anaphora, repeat we at the start of each part so that the listener hears the same opening three times.',
      ],
    ],
  },
  c2_10: {
    art: 'coast',
    variants: [
      {
        title: 'Evidence',
        roles: ['subject', 'verb', 'object'],
        parts: ['The findings', 'shed light on', 'the delay.'],
        focus: 1,
        why: 'Shed light on means make clearer. It stops short of claiming a complete explanation. Learn the verb and preposition with light.',
      },
      {
        title: 'Implication',
        roles: ['subject', 'verb', 'object'],
        parts: ['The delay', 'raises', 'questions about safety.'],
        focus: 1,
        why: 'Raise a question is a conventional pairing. Rise is intransitive, so it cannot take questions as its direct object.',
      },
    ],
    memory: 'Food for thought. Evidence can shed light on a question or give us food for thought.',
    traps: [
      [
        'Evidence',
        'The findings shed light at the delay.',
        'The findings shed light on the delay.',
        'Shed light on means make clearer. It stops short of claiming a complete explanation. Learn the verb and preposition with light.',
      ],
    ],
  },
  c2_11: {
    art: 'storm',
    variants: [
      {
        title: 'Own subject',
        roles: ['noun', 'participle', 'subject', 'main verb'],
        parts: ['The storm', 'having passed,', 'we', 'set off.'],
        focus: 1,
        why: 'The storm passed and we set off. An absolute clause names its own subject, so it can differ from the main subject.',
      },
      {
        title: 'Background',
        roles: ['noun', 'participle', 'subject', 'main verb'],
        parts: ['The sea', 'still rising,', 'we', 'turned back.'],
        focus: 1,
        why: 'The ing form gives simultaneous background. This compressed style is more at home in literary prose than in conversation.',
      },
    ],
    memory:
      'All things considered, we did well. Things is the subject of the opening absolute construction.',
    traps: [
      [
        'Own subject',
        'The storm passed, we set off.',
        'The storm having passed, we set off.',
        'The storm passed and we set off. An absolute clause names its own subject, so it can differ from the main subject.',
      ],
    ],
  },
  c2_12: {
    art: 'people',
    variants: [
      {
        title: 'Ellipsis',
        roles: ['first clause', 'subject', 'auxiliary'],
        parts: ['Jo can drive, but', 'I', 'can’t.'],
        focus: 2,
        why: 'The listener supplies drive after can’t. Keep the auxiliary that carries tense, agreement or modality.',
      },
      {
        title: 'Substitution',
        roles: ['first clause', 'subject', 'auxiliary'],
        parts: ['Jo bought a ticket and', 'I', 'bought one.'],
        focus: 2,
        why: 'One stands in for a countable noun. It means another ticket. It would refer back to the same ticket.',
      },
    ],
    memory: 'Yes, I can. A short answer works because the listener can supply the missing action.',
    traps: [
      [
        'Ellipsis',
        'Jo can drive, but I don’t can.',
        'Jo can drive, but I can’t.',
        'The listener supplies drive after can’t. Keep the auxiliary that carries tense, agreement or modality.',
      ],
    ],
  },
  c2_13: {
    art: 'bag',
    variants: [
      {
        title: 'Full clause',
        roles: ['subject', 'verb', 'object', 'description'],
        parts: ['She', 'was', 'the first passenger', 'who arrived.'],
        focus: 2,
        why: 'A relative clause can identify the first person in a sequence. It contains a finite verb that locates the arrival in time.',
      },
      {
        title: 'Infinitive',
        roles: ['subject', 'verb', 'object', 'description'],
        parts: ['She', 'was', 'the first passenger', 'to arrive.'],
        focus: 2,
        why: 'After first, last, only or a superlative, a to-infinitive often compresses a relative clause. Here she does the arriving.',
      },
    ],
    memory:
      'First come, first served. In a full description, the first person to arrive is the first to be served.',
    traps: [
      [
        'Infinitive',
        'She was the first passenger to arrived.',
        'She was the first passenger to arrive.',
        'After first, last, only or a superlative, a to-infinitive often compresses a relative clause. Here she does the arriving.',
      ],
    ],
  },
  c2_14: {
    art: 'coast',
    variants: [
      {
        title: 'Duration',
        roles: ['deadline', 'subject', 'future perfect continuous', 'duration'],
        parts: ['By six,', 'we', 'will have been travelling', 'for hours.'],
        focus: 2,
        why: 'Look back from six at the length of an ongoing journey. Will have been plus the ing form foregrounds the activity.',
        formula: ['by + deadline', 'will have been', 'verb-ing', 'duration'],
      },
      {
        title: 'Result',
        roles: ['deadline', 'subject', 'future perfect', 'object'],
        parts: ['By six,', 'we', 'will have crossed', 'three bridges.'],
        focus: 2,
        why: 'A completed count favours the simple perfect. Here it is the number of bridges that matters at the future checkpoint.',
        formula: ['by + deadline', 'will have', 'past participle'],
      },
    ],
    memory: 'Time flies. Fast-forward to six and ask “How long will we have been travelling?”',
    traps: [
      [
        'Duration',
        'By six, we will have travelling for hours.',
        'By six, we will have been travelling for hours.',
        'Look back from six at the length of an ongoing journey. Will have been plus the ing form foregrounds the activity.',
      ],
    ],
  },
  c2_15: {
    art: 'platform',
    variants: [
      {
        title: 'Earlier than report',
        roles: ['report', 'subject', 'verb phrase'],
        parts: ['She said', 'the train', 'had left.'],
        focus: 2,
        why: 'The departure preceded her past statement. The past perfect makes the earlier event explicit, even when context would allow a simple past.',
      },
      {
        title: 'Later than report',
        roles: ['report', 'subject', 'verb phrase'],
        parts: ['She said', 'the train', 'would leave.'],
        focus: 2,
        why: 'Would points forward from a past report. It tells us what was expected then, without confirming the outcome.',
      },
    ],
    memory:
      'Hindsight is twenty-twenty. From a past viewpoint, had looks back and would looks ahead.',
    traps: [
      [
        'Earlier than report',
        'She said the train had leave.',
        'She said the train had left.',
        'The departure preceded her past statement. The past perfect makes the earlier event explicit, even when context would allow a simple past.',
      ],
    ],
  },
  c2_16: {
    art: 'storm',
    variants: [
      {
        title: 'Unexpected turn',
        roles: ['clause', 'coordinator', 'clause'],
        parts: ['It was raining,', 'yet', 'we went out.'],
        focus: 1,
        why: 'Yet joins two complete clauses and signals a surprising contrast. A comma helps the reader see where the second clause starts.',
      },
      {
        title: 'Consequence',
        roles: ['clause', 'coordinator', 'clause'],
        parts: ['It was raining,', 'so', 'we stayed in.'],
        focus: 1,
        why: 'So introduces the result. Both clauses remain independent. Choose the coordinator according to the relationship you mean.',
      },
    ],
    memory: 'Remember FANBOYS. For, and, nor, but, or, yet, so. Choose one connection at a time.',
    traps: [
      [
        'Unexpected turn',
        'It was raining, yet but we went out.',
        'It was raining, yet we went out.',
        'Yet joins two complete clauses and signals a surprising contrast. A comma helps the reader see where the second clause starts.',
      ],
    ],
  },
  c2_17: {
    art: 'storm',
    variants: [
      {
        title: 'Concession',
        roles: ['subordinator', 'dependent clause', 'main clause'],
        parts: ['Although', 'it was raining,', 'we went out.'],
        focus: 0,
        why: 'Although makes the first idea dependent and signals an unexpected outcome. The main clause carries the assertion.',
      },
      {
        title: 'Reason',
        roles: ['subordinator', 'dependent clause', 'main clause'],
        parts: ['Because', 'the rain had stopped,', 'we went out.'],
        focus: 0,
        why: 'Because marks a cause. When the dependent clause comes first, a comma usually separates it from the main clause.',
      },
    ],
    memory:
      'Rain or shine. Although introduces the obstacle. The main clause tells us what happened anyway.',
    traps: [
      [
        'Concession',
        'Although it was raining, but we went out.',
        'Although it was raining, we went out.',
        'Although makes the first idea dependent and signals an unexpected outcome. The main clause carries the assertion.',
      ],
    ],
  },
  c2_18: {
    art: 'platform',
    variants: [
      {
        title: 'Related claims',
        roles: ['first clause', 'second clause'],
        parts: ['The train was late;', 'we waited.'],
        focus: 1,
        why: 'A semicolon can join closely related independent clauses. A comma alone normally needs a coordinating conjunction here.',
      },
      {
        title: 'Explanation',
        roles: ['first clause', 'second clause'],
        parts: ['There was one problem:', 'we were late.'],
        focus: 1,
        why: 'A colon promises an explanation, list or expansion. The words before this colon form a complete thought.',
      },
    ],
    memory:
      'Two sides of the same coin. Use a semicolon for two complete thoughts and a colon to reveal an explanation.',
    traps: [
      [
        'Related claims',
        'The train was late, we waited.',
        'The train was late; we waited.',
        'A semicolon can join closely related independent clauses. A comma alone normally needs a coordinating conjunction here.',
      ],
    ],
  },
  c2_19: {
    art: 'bag',
    variants: [
      {
        title: 'Ownership',
        roles: ['owner', 'noun', 'verb phrase'],
        parts: ['Jo’s', 'bag', 'was missing.'],
        focus: 0,
        why: 'The apostrophe marks ownership. Compare the plural bags, which needs no apostrophe. An apostrophe can also mark omitted letters in it’s.',
      },
      {
        title: 'Direct speech',
        roles: ['speaker', 'report', 'direct speech'],
        parts: ['Jo', 'said,', '“It’s gone!”'],
        focus: 2,
        why: 'Quotation marks enclose the exact words. It’s means it is here. A dash inside the quotation could signal an abrupt break.',
      },
    ],
    memory: 'It’s a small world. Expand it’s to it is. Possessive its has no apostrophe.',
    traps: [
      [
        'Ownership',
        'Jos bag was missing.',
        'Jo’s bag was missing.',
        'The apostrophe marks ownership. Compare the plural bags, which needs no apostrophe. An apostrophe can also mark omitted letters in it’s.',
      ],
    ],
  },
  c2_20: {
    art: 'viaduct',
    variants: [
      {
        title: 'Direct question',
        roles: ['question word', 'auxiliary', 'subject', 'base verb'],
        parts: ['Why', 'did', 'the train', 'stop?'],
        focus: 1,
        why: 'A direct information question takes auxiliary–subject order and a question mark. Did carries past tense.',
        formula: ['why', 'did', 'subject', 'base verb?'],
      },
      {
        title: 'Research aim',
        roles: ['report', 'question word', 'subject', 'verb'],
        parts: ['We examined', 'why', 'the train', 'stopped.'],
        focus: 2,
        why: 'A question embedded in a statement takes ordinary subject–verb order. The surrounding statement ends in a full stop.',
        formula: ['statement', 'why', 'subject', 'past verb'],
      },
    ],
    memory: 'That is the question. Once it sits inside “We asked why…”, put the subject first.',
    traps: [
      [
        'Direct question',
        'Why did the train stopped?',
        'Why did the train stop?',
        'A direct information question takes auxiliary–subject order and a question mark. Did carries past tense.',
      ],
    ],
  },
};
