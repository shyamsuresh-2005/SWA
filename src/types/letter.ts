export type FlowerThemeId =
  | 'roses'
  | 'peonies'
  | 'sunflowers'
  | 'lavender'
  | 'sakura';

export type LightingMode = 'night' | 'day';

export type MomentId = 'letter' | 'reasons' | 'story';

export interface StoryEntry {
  id: string;
  date: string;
  title: string;
  description: string;
}

export interface PhotoMemory {
  id: string;
  src: string;
  caption: string;
  date: string;
  location: string;
}

export interface PlaceMemory {
  id: string;
  name: string;
  city: string;
  coordinates: string;
  lat: number;
  lng: number;
  date: string;
  note: string;
}

export interface DreamItem {
  id: string;
  title: string;
  season: string;
  completed: boolean;
}

export interface ReasonItem {
  id: string;
  title: string;
  note: string;
}

export interface LetterData {
  id: string;
  recipient: string;
  sender: string;
  title: string;
  writtenDate: string;
  sealMonogram: string;
  flower: FlowerThemeId;
  lighting: LightingMode;
  showPetals: boolean;
  showButterflies: boolean;
  // 01. The Letter
  salutation: string;
  paragraphs: string[];
  closing: string;
  postscript: string;
  // 02. What I Love About You
  reasons: ReasonItem[];
  // 03. Our Story
  story: StoryEntry[];
  // 04. Our Photos
  photos: PhotoMemory[];
  // 05. Our Date
  anniversaryDate: string; // ISO date string YYYY-MM-DD
  anniversaryLabel: string;
  // 06. Our Places
  places: PlaceMemory[];
  // 07. Our Dreams
  dreams: DreamItem[];
  // 08. Our Song
  songTitle: string;
  songArtist: string;
  songDedication: string;
  songLyricSnippet: string;
  songUrl: string;
  songMelody: 'birthday' | 'nocturne' | 'waltz' | 'lullaby';
}

export interface FlowerPalette {
  id: FlowerThemeId;
  label: string;
  description: string;
  accentDay: string;
  accentNight: string;
  accentSoftDay: string;
  accentSoftNight: string;
  sealLight: string;
  sealDark: string;
  petals: [string, string, string];
  butterflyWing: string;
  backdropFilter: string;
  preferredBackdrop: 'roses' | 'peonies';
}

export const FLOWER_PALETTES: Record<FlowerThemeId, FlowerPalette> = {
  roses: {
    id: 'roses',
    label: 'Roses',
    description: 'Deep velvet crimson garden roses',
    accentDay: '#8A2432',
    accentNight: '#D87582',
    accentSoftDay: 'rgba(138, 36, 50, 0.1)',
    accentSoftNight: 'rgba(216, 117, 130, 0.14)',
    sealLight: '#A83242',
    sealDark: '#59131C',
    petals: ['#8A2432', '#B84A59', '#DFABB2'],
    butterflyWing: '#E5B49A',
    backdropFilter: 'saturate(1.04)',
    preferredBackdrop: 'roses',
  },
  peonies: {
    id: 'peonies',
    label: 'Peonies',
    description: 'Soft blush peonies & ivory buds',
    accentDay: '#9E5466',
    accentNight: '#E2A3B2',
    accentSoftDay: 'rgba(158, 84, 102, 0.1)',
    accentSoftNight: 'rgba(226, 163, 178, 0.14)',
    sealLight: '#BA6C7F',
    sealDark: '#6C3342',
    petals: ['#D48A9B', '#E5B5C0', '#F5DCE2'],
    butterflyWing: '#EED0C8',
    backdropFilter: 'saturate(0.98)',
    preferredBackdrop: 'peonies',
  },
  sunflowers: {
    id: 'sunflowers',
    label: 'Sunflowers',
    description: 'Warm harvest ochre & golden light',
    accentDay: '#8F5E14',
    accentNight: '#E3B462',
    accentSoftDay: 'rgba(143, 94, 20, 0.11)',
    accentSoftNight: 'rgba(227, 180, 98, 0.14)',
    sealLight: '#B87E24',
    sealDark: '#69440D',
    petals: ['#D49B2A', '#E7BC5C', '#F5DCA0'],
    butterflyWing: '#F0CFA0',
    backdropFilter: 'hue-rotate(24deg) saturate(1.06)',
    preferredBackdrop: 'peonies',
  },
  lavender: {
    id: 'lavender',
    label: 'Lavender',
    description: 'Muted Provence violet & dried sage',
    accentDay: '#5C4D73',
    accentNight: '#B6A6CF',
    accentSoftDay: 'rgba(92, 77, 115, 0.11)',
    accentSoftNight: 'rgba(182, 166, 207, 0.14)',
    sealLight: '#766491',
    sealDark: '#3E3252',
    petals: ['#7E6C9B', '#A696C2', '#D4CBE3'],
    butterflyWing: '#D6CCE6',
    backdropFilter: 'hue-rotate(-28deg) saturate(0.88)',
    preferredBackdrop: 'peonies',
  },
  sakura: {
    id: 'sakura',
    label: 'Cherry Blossoms',
    description: 'Delicate spring petals in pale rose',
    accentDay: '#A85769',
    accentNight: '#EDB4C0',
    accentSoftDay: 'rgba(168, 87, 105, 0.1)',
    accentSoftNight: 'rgba(237, 180, 192, 0.14)',
    sealLight: '#C77587',
    sealDark: '#753746',
    petals: ['#E4A6B4', '#F1C6CF', '#FCE8EC'],
    butterflyWing: '#F5D6DC',
    backdropFilter: 'hue-rotate(-8deg) brightness(1.04) saturate(0.95)',
    preferredBackdrop: 'peonies',
  },
};

export interface MomentMeta {
  id: MomentId;
  index: string;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const MOMENTS: MomentMeta[] = [
  {
    id: 'letter',
    index: '01',
    label: 'The Letter',
    shortLabel: 'Letter',
    subtitle: 'Words saved on linen for your birthday and every quiet day after',
  },
  {
    id: 'reasons',
    index: '02',
    label: "Why You're Special",
    shortLabel: 'Special',
    subtitle: 'Little notes on the warmth, smile, and light you bring without trying',
  },
  {
    id: 'story',
    index: '03',
    label: 'Wishes for Your Year',
    shortLabel: 'Wishes',
    subtitle: 'Four gentle chapters hoped for you in the year unfolding ahead',
  },
];

export const BACKDROP_IMAGES = {
  roses: '/src/assets/images/bloom_roses_table_1797787224950.jpg',
  peonies: '/src/assets/images/bloom_peonies_linen_1797787225064.jpg',
};
