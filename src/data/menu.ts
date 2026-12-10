export interface LevelTier {
  level: number;
  title: string;
  minXp: number;
  gear: string[];
}

export interface Recipe {
  id: string;
  name: string;
  minLevel: number;
  gearRequired: string;
  ratio: string;
  baseXp: number;
  buff: string;
  lore: string;
  accentColor: string;
}

export interface BeanOption {
  id: string;
  label: string;
  xpMultiplier: number;
  tastingNote: string;
}

export interface BrewStyleOption {
  id: string;
  label: string;
  xpBonus: number;
  note: string;
}

export const LEVELS: LevelTier[] = [
  { level: 1, title: 'anak magang', minXp: 0, gear: ['blade grinder', 'french press'] },
  { level: 2, title: 'junior barista', minXp: 100, gear: ['digital scale 0.1g', 'moka pot'] },
  { level: 3, title: 'peracik kalcer', minXp: 250, gear: ['v60 dripper', 'gooseneck kettle'] },
  { level: 4, title: 'head roaster', minXp: 500, gear: ['espresso machine', 'steamer wand'] },
  { level: 5, title: 'coffee sovereign', minXp: 900, gear: ['la marzocco pixel ed.', 'golden tamper'] },
];

export const RECIPES: Recipe[] = [
  {
    id: 'americano_es',
    name: 'iced americano',
    minLevel: 1,
    gearRequired: 'french press',
    ratio: '1:15',
    baseXp: 25,
    buff: '+15% fokus kerja',
    lore: 'pahit jujur penolak ngantuk jam 2 siang.',
    accentColor: '#c97b3a',
  },
  {
    id: 'kopsu_gula_aren',
    name: 'kopi susu gula aren',
    minLevel: 1,
    gearRequired: 'blade grinder',
    ratio: '1:10',
    baseXp: 30,
    buff: '+20% mood booster',
    lore: 'racikan sejuta umat yang selalu aman di hati.',
    accentColor: '#d9914c',
  },
  {
    id: 'moka_latte',
    name: 'creamy moka latte',
    minLevel: 2,
    gearRequired: 'moka pot',
    ratio: '1:8',
    baseXp: 42,
    buff: '+25% kreativitas',
    lore: 'cokelat hangat ketemu espresso bold, cocok buat lembur.',
    accentColor: '#b86835',
  },
  {
    id: 'v60_japanese',
    name: 'japanese iced v60',
    minLevel: 3,
    gearRequired: 'v60 dripper',
    ratio: '1:14',
    baseXp: 58,
    buff: '+35% kalcer aura',
    lore: 'clean, floral, bikin lo kelihatan ngerti kopi banget.',
    accentColor: '#e08b46',
  },
  {
    id: 'dirty_matcha_espresso',
    name: 'dirty matcha espresso',
    minLevel: 4,
    gearRequired: 'espresso machine',
    ratio: '1:6',
    baseXp: 75,
    buff: '+45% hyperfocus',
    lore: 'layer hijau-cokelat estetik buat para pejuang deadline.',
    accentColor: '#769c5b',
  },
  {
    id: 'golden_geisha_pour',
    name: 'golden geisha reserve',
    minLevel: 5,
    gearRequired: 'la marzocco pixel ed.',
    ratio: '1:16',
    baseXp: 110,
    buff: '+99% barista supreme',
    lore: 'aroma melati & bergamot kelas sultan.',
    accentColor: '#e8b948',
  },
];

export const BEANS: BeanOption[] = [
  { id: 'house_blend', label: 'house blend arabica', xpMultiplier: 1.0, tastingNote: 'nutty & chocolate' },
  { id: 'gayo_wine', label: 'aceh gayo honey', xpMultiplier: 1.2, tastingNote: 'brown sugar & berry' },
  { id: 'toraja_sapan', label: 'toraja sapan', xpMultiplier: 1.3, tastingNote: 'herbal & dark cocoa' },
  { id: 'ethiopia_yirg', label: 'ethiopia yirgacheffe', xpMultiplier: 1.5, tastingNote: 'jasmine & citrus' },
];

export const BREW_STYLES: BrewStyleOption[] = [
  { id: 'hot_cozy', label: 'hot cozy', xpBonus: 5, note: 'hangat menenangkan' },
  { id: 'iced_crisp', label: 'iced crisp', xpBonus: 8, note: 'segar berembun' },
  { id: 'less_sugar', label: 'less sugar', xpBonus: 10, note: 'rasa asli lebih keluar' },
  { id: 'extra_shot', label: 'extra shot', xpBonus: 15, note: 'jantung auto ngebut' },
];

export function getLevelTier(xp: number): LevelTier {
  let current = LEVELS[0];
  for (const tier of LEVELS) {
    if (xp >= tier.minXp) current = tier;
  }
  return current;
}

export function getNextLevelTier(level: number): LevelTier | null {
  return LEVELS.find((t) => t.level === level + 1) ?? null;
}
