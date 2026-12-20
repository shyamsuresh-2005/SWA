import {LetterData} from '../types/letter';

export const DEFAULT_LETTER_ID = 'swathi-bday';

export const DEFAULT_LETTER: LetterData = {
  id: DEFAULT_LETTER_ID,
  recipient: 'Swathi',
  sender: 'From a grateful friend',
  title: 'Happiest Birthday Swathi',
  writtenDate: 'December 20, 2026',
  sealMonogram: 'S',
  flower: 'peonies',
  lighting: 'day',
  showPetals: true,
  showButterflies: true,
  salutation: 'Happiest Birthday Swathi ❤️✨',
  paragraphs: [
    "First of all I wish you a life filled with happiness success and everything you've ever wished for.",
    "Eppovume un face la indha beautiful smile irukkanum. Honestly un smile romba special, adha paakumbodhu automatic ah nammalukkum smile varum. Un voice and un pesura way kooda romba unique ah irukku. Sila things namakku yen pudikkumnu explain panna mudiyadhu, but they simply make us happy. You're one such person.",
    "Un kooda pesura small moments kooda sometimes special ah feel aagum. Maybe unakku idhellam theriyama irukkalam, but you're genuinely one of my favourite persons.",
    "Life la evlo challenges vandhaalum adhellam overcome panni nee nenakkura heights ah reach pannanum. Un dreams ellame nijamaaganum. Eppovume confident ah iru, happy ah iru, and most importantly never change that beautiful smile of yours.",
  ],
  closing: 'Stay blessed and keep smiling always ❤️🫶',
  postscript:
    'Have the best birthday and an even better year ahead. Tap Play song at the top for a gentle birthday music-box melody made just for today.',
  reasons: [
    {
      id: 'r1',
      title: 'That special smile',
      note: 'Eppovume un face la indha beautiful smile irukkanum. Adha paakumbodhu automatic ah nammalukkum smile varum.',
    },
    {
      id: 'r2',
      title: 'Your voice & the way you speak',
      note: 'Un voice and un pesura way kooda romba unique ah irukku — it brings calm and warmth into every conversation.',
    },
    {
      id: 'r3',
      title: 'Effortless happiness',
      note: "Sila things namakku yen pudikkumnu explain panna mudiyadhu, but they simply make us happy. You're one such person.",
    },
    {
      id: 'r4',
      title: 'The small moments',
      note: "Un kooda pesura small moments kooda sometimes special ah feel aagum. Even the shortest chats stay with you.",
    },
    {
      id: 'r5',
      title: 'Genuinely one of my favourites',
      note: "Maybe unakku idhellam theriyama irukkalam, but you're genuinely one of my favourite persons.",
    },
    {
      id: 'r6',
      title: 'Never change who you are',
      note: 'Eppovume confident ah iru, happy ah iru, and most importantly never change that beautiful smile of yours.',
    },
  ],
  story: [
    {
      id: 's1',
      date: 'Wish 01',
      title: 'A life filled with happiness & success',
      description:
        "May every morning bring quiet peace, good health, warm laughter, and everything you've ever wished for.",
    },
    {
      id: 's2',
      date: 'Wish 02',
      title: 'Overcoming every challenge',
      description:
        'Life la evlo challenges vandhaalum adhellam grace-oda overcome panni, nee nenakkura heights ah confident ah reach pannanum.',
    },
    {
      id: 's3',
      date: 'Wish 03',
      title: 'Every dream coming true',
      description:
        'Un dreams ellame nijamaaganum — both the big goals you work hard for and the tiny wishes you keep close to your heart.',
    },
    {
      id: 's4',
      date: 'Wish 04',
      title: 'Keep smiling always',
      description:
        'Stay blessed, stay confident, and never lose the kindness and brightness that makes you so genuinely special.',
    },
  ],
  photos: [
    {
      id: 'p1',
      src: '/src/assets/images/swathi_bday_cake_1797787629382.jpg',
      caption: 'Make a wish for everything your heart hopes for this year',
      date: 'December 20, 2026',
      location: 'Birthday Morning',
    },
    {
      id: 'p2',
      src: '/src/assets/images/swathi_bday_bouquet_1797787629878.jpg',
      caption: 'Peonies and sunlight — wishing your year feels just as bright',
      date: 'December 20, 2026',
      location: 'Flowers for Swathi',
    },
    {
      id: 'p3',
      src: '/src/assets/images/swathi_bday_sparkler_1797787631590.jpg',
      caption: 'Here is to the heights you are going to reach ahead',
      date: 'Year Ahead',
      location: 'Under the Evening Sky',
    },
    {
      id: 'p4',
      src: '/src/assets/images/memory_stargazing_night_1797787225951.jpg',
      caption: 'Stay blessed, stay peaceful, and keep shining always',
      date: 'Always',
      location: 'Quiet Lantern Light',
    },
  ],
  anniversaryDate: '2026-12-20',
  anniversaryLabel: "Swathi's Birthday · A brand new year ahead",
  places: [
    {
      id: 'pl1',
      name: 'Quiet Sunrise Coast',
      city: 'Kyoto & Beyond',
      coordinates: '35.0116° N, 135.7681° E',
      lat: 35.0116,
      lng: 135.7681,
      date: 'Wish for 2027',
      note: 'Wishing you peaceful mornings, blossom-lined streets, and days that move softly at your own pace.',
    },
    {
      id: 'pl2',
      name: 'Mountain Light Overlook',
      city: 'Swiss Alps',
      coordinates: '46.4908° N, 9.8355° E',
      lat: 46.4908,
      lng: 9.8355,
      date: 'Heights Ahead',
      note: 'May you climb every peak you dream of and take in the view knowing you earned every single step.',
    },
    {
      id: 'pl3',
      name: 'Home & Warmth',
      city: 'Chennai',
      coordinates: '13.0827° N, 80.2707° E',
      lat: 13.0827,
      lng: 80.2707,
      date: 'Today',
      note: 'Celebrating the city, the people, and the everyday conversations that made your smile unforgettable.',
    },
    {
      id: 'pl4',
      name: 'Golden Hour Terrace',
      city: 'Paris',
      coordinates: '48.8566° N, 2.3522° E',
      lat: 48.8566,
      lng: 2.3522,
      date: 'Someday',
      note: 'For the dream trips, warm coffee stops, and joyful memories still waiting to be written.',
    },
  ],
  dreams: [
    {
      id: 'd1',
      title: 'Reach every height you have been quietly working toward',
      season: 'This Year',
      completed: false,
    },
    {
      id: 'd2',
      title: 'Keep that unmistakable smile through busy and quiet days alike',
      season: 'Always',
      completed: true,
    },
    {
      id: 'd3',
      title: 'Celebrate a milestone that makes you truly proud of yourself',
      season: '2027',
      completed: false,
    },
    {
      id: 'd4',
      title: 'Take a trip somewhere new simply because it makes you happy',
      season: 'Coming Soon',
      completed: false,
    },
    {
      id: 'd5',
      title: 'Stay surrounded by people who appreciate your voice and warmth',
      season: 'Every Season',
      completed: false,
    },
  ],
  songTitle: 'Happy Birthday (Music Box)',
  songArtist: 'For Swathi · December 20',
  songDedication:
    'A soft music-box arrangement built right into this birthday letter — press play and make a wish.',
  songLyricSnippet:
    '“Have the best birthday and an even better year ahead. Stay blessed and keep smiling always.”',
  songUrl: '',
  songMelody: 'birthday',
};

const STORAGE_PREFIX = '2luv_swathi_v2_';

export function getLetterIdFromUrl(): string {
  const pathMatch = window.location.pathname.match(/\/letter\/([a-zA-Z0-9_-]+)/);
  if (pathMatch?.[1]) return pathMatch[1];
  const params = new URLSearchParams(window.location.search);
  const paramId = params.get('id');
  if (paramId) return paramId;
  return DEFAULT_LETTER_ID;
}

export function loadLetter(id: string): LetterData {
  try {
    if (window.location.hash.startsWith('#data=')) {
      const encoded = window.location.hash.slice(6);
      const json = decodeURIComponent(escape(atob(decodeURIComponent(encoded))));
      const parsed = JSON.parse(json) as Partial<LetterData>;
      if (parsed && typeof parsed.recipient === 'string') {
        return {...DEFAULT_LETTER, ...parsed, id: parsed.id || id};
      }
    }
    const saved = localStorage.getItem(`${STORAGE_PREFIX}${id}`);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<LetterData>;
      return {...DEFAULT_LETTER, ...parsed, id};
    }
  } catch {
    // Ignore malformed storage or hash
  }
  return {...DEFAULT_LETTER, id};
}

export function saveLetter(letter: LetterData): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${letter.id}`, JSON.stringify(letter));
  } catch {
    // Ignore quota errors
  }
}

export function buildShareUrl(letter: LetterData, includeInlineData: boolean): string {
  const base = `${window.location.origin}/en/letter/${encodeURIComponent(letter.id)}`;
  if (!includeInlineData) return base;
  try {
    const compact: LetterData = {
      ...letter,
      photos: letter.photos.map((p) =>
        p.src.startsWith('data:')
          ? {...p, src: DEFAULT_LETTER.photos[0].src}
          : p
      ),
    };
    const json = JSON.stringify(compact);
    if (json.length > 5500) return base;
    const encoded = encodeURIComponent(btoa(unescape(encodeURIComponent(json))));
    return `${base}#data=${encoded}`;
  } catch {
    return base;
  }
}
