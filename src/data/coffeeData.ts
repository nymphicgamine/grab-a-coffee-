export interface LevelTier {
  level: number;
  title: string;
  minXp: number;
  gear: string[];
  ingredients: string[];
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
  isRisky?: boolean;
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
  {
    level: 1,
    title: 'anak magang',
    minXp: 0,
    gear: ['whirly blade grinder', 'sendok takar', 'drip brewer', 'french press'],
    ingredients: ['biji kopi dasar', 'air panas', 'es batu'],
  },
  {
    level: 2,
    title: 'junior barista',
    minXp: 100,
    gear: ['digital scale 0.1g', 'moka pot'],
    ingredients: ['fresh milk', 'milk foam'],
  },
  {
    level: 3,
    title: 'peracik kalcer',
    minXp: 250,
    gear: ['burr grinder', 'pour-over v60 / chemex'],
    ingredients: ['gula aren', 'caramel syrup', 'vanilla syrup'],
  },
  {
    level: 4,
    title: 'craft barista',
    minXp: 450,
    gear: ['aeropress (normal & inverted)', 'whisk'],
    ingredients: ['oat milk', 'kopi instan', 'whipping cream'],
  },
  {
    level: 5,
    title: 'head barista',
    minXp: 750,
    gear: ['espresso machine (9 bar)', 'commercial blender', 'tin-can pitcher'],
    ingredients: ['double espresso', 'cokelat', 'matcha'],
  },
];

export const BEANS: Record<string, BeanOption> = {
  arabica_fresh: {
    id: 'arabica_fresh',
    label: 'arabica fresh (roast 3-14 hari)',
    xpMultiplier: 1.25,
    tastingNote: 'manis alami, clean banget, zero rasa gosong.',
  },
  robusta: {
    id: 'robusta',
    label: 'robusta high-caffeine',
    xpMultiplier: 1.1,
    tastingNote: 'kafein 2x lipat & crema tebel, ada aftertaste ban karet dikit hehe.',
  },
  dark_stale: {
    id: 'dark_stale',
    label: 'dark roast kedaluwarsa',
    xpMultiplier: 0.75,
    tastingNote: 'berasa minum air arang & abu rokok. bijinya udah lewat masa segar.',
  },
};

export const BREW_STYLES: Record<string, BrewStyleOption> = {
  balanced: {
    id: 'balanced',
    label: 'standar (suhu ~95c, 4-5 menit)',
    xpBonus: 5,
    note: 'ekstraksi pas, aman di lambung dan lidah.',
  },
  fast: {
    id: 'fast',
    label: 'buru-buru / under-extracted',
    xpBonus: 0,
    note: 'seduh kilat, rasanya agak tipis dan asem nyegerin.',
  },
  ufo_stir: {
    id: 'ufo_stir',
    label: 'agitasi ekstrem (stir like a ufo)',
    xpBonus: 10,
    note: 'diaduk brutal biar saripati kopinya keluar maksimal.',
  },
};

export const RECIPES: Recipe[] = [
  {
    id: 'americano',
    name: 'hot americano',
    minLevel: 1,
    gearRequired: 'drip brewer',
    ratio: '60g/l rasio dasar + air panas',
    baseXp: 20,
    buff: '+15 fokus · -10 ngantuk',
    lore: 'kopi item jujur tanpa drama buat nemenin mulai hari.',
  },
  {
    id: 'iced_americano',
    name: 'iced americano',
    minLevel: 1,
    gearRequired: 'drip brewer',
    ratio: 'kopi item pekat + es batu',
    baseXp: 20,
    buff: '+20 melek · +10 fokus',
    lore: 'starter pack wajib pas lagi kejar deadline tengah malem.',
  },
  {
    id: 'french_press',
    name: 'classic french press',
    minLevel: 1,
    gearRequired: 'french press',
    ratio: '60g kopi / 1l air (~95c), seduh 4-6 menit',
    baseXp: 25,
    buff: '+20 stamina · +10 konsistensi',
    lore: 'abis diteken langsung tuang biar ga kelamaan kerendem dan jadi pait.',
  },
  {
    id: 'moka_concentrate',
    name: 'moka pot concentrate',
    minLevel: 2,
    gearRequired: 'moka pot',
    ratio: 'gilingan fine-drip + air mendidih',
    baseXp: 30,
    buff: '+25 energi · +10 tahan begadang',
    lore: 'bukan espresso beneran sih, tapi lumayan nendang buat diseduh di kompor.',
  },
  {
    id: 'caffe_latte',
    name: 'caffe latte',
    minLevel: 2,
    gearRequired: 'moka pot + scale',
    ratio: 'base kopi pekat + fresh milk hangat',
    baseXp: 35,
    buff: '+20 mood · +15 fokus',
    lore: 'susunya udah manis alami, ga perlu ditambah gula lagi.',
  },
  {
    id: 'cappuccino',
    name: 'cappuccino',
    minLevel: 2,
    gearRequired: 'moka pot + scale',
    ratio: 'base kopi + fresh milk + milk foam tebel',
    baseXp: 35,
    buff: '+25 kalem · +15 ide ngalir',
    lore: 'perpaduan pas antara kopi pekat dan busa susu lembut.',
  },
  {
    id: 'v60_pourover',
    name: 'v60 pour-over',
    minLevel: 3,
    gearRequired: 'pour-over + burr grinder',
    ratio: '15g kopi gilingan rata + tuang pelan-pelan',
    baseXp: 45,
    buff: '+30 ketajaman otak',
    lore: 'wajib pake burr grinder biar aliran airnya ga mampet.',
  },
  {
    id: 'japanese_iced',
    name: 'japanese iced coffee',
    minLevel: 3,
    gearRequired: 'pour-over + burr grinder',
    ratio: '18g kopi + 100ml air panas + 100g es batu (bloom 30s)',
    baseXp: 50,
    buff: '+35 seger dingin · +100% higienis',
    lore: 'seduh panas langsung netes ke es batu: wangi, cepet, dan aman.',
  },
  {
    id: 'caramel_macchiato',
    name: 'caramel macchiato',
    minLevel: 3,
    gearRequired: 'moka pot / pour-over',
    ratio: 'base kopi + fresh milk + caramel syrup',
    baseXp: 45,
    buff: '+30 mood booster · +15 energi',
    lore: 'manis karamel berlapis susu buat self-reward abis kelar tugas.',
  },
  {
    id: 'kopsu_gula_aren',
    name: 'kopi susu gula aren',
    minLevel: 3,
    gearRequired: 'moka pot + scale',
    ratio: 'base kopi + fresh milk + gula aren + es batu',
    baseXp: 45,
    buff: '+35 semangat nugas · +20 kalcer',
    lore: 'menu sejuta umat yang paling aman buat ditraktir ke temen.',
  },
  {
    id: 'dalgona_400',
    name: 'dalgona coffee (400 blows)',
    minLevel: 4,
    gearRequired: 'whisk',
    ratio: '2 sdm kopi instan + 2 sdm gula + 2 sdm air + susu es',
    baseXp: 55,
    buff: '+25 otot tangan · +30 manis',
    lore: 'dikocok 400 kali sampe pegel biar jadi foam kental di atas susu dingin.',
  },
  {
    id: 'redneck_latte',
    name: 'aeropress redneck latte',
    minLevel: 4,
    gearRequired: 'aeropress',
    ratio: '17g kopi + 250ml air + steamed milk',
    baseXp: 60,
    buff: '+40 produktif · +20 sat-set',
    lore: 'tekanan 2.5 bar dari tabung suntik raksasa, bersihinnya cuma butuh 5 detik.',
  },
  {
    id: 'cold_brew_trap',
    name: 'overnight cold brew (sus)',
    minLevel: 4,
    gearRequired: 'toples rendaman',
    ratio: 'kopi direndam air dingin semaleman',
    baseXp: 40,
    buff: 'gacha: +20 kafein atau debuff sakit perut',
    lore: 'air dingin ga ngebunuh bakteri. cocok buat iseng nge-prank temen.',
    isRisky: true,
  },
  {
    id: 'canadian_dalgona',
    name: 'canadian dalgona frappe',
    minLevel: 5,
    gearRequired: 'espresso machine (9 bar) + whisk',
    ratio: 'double shot espresso asli + 2 sdm gula + 8oz whipped cream',
    baseXp: 80,
    buff: '+50 aura head barista · +40 fokus',
    lore: 'versi sultan dari dalgona pake espresso 9 bar asli tanpa kopi instan.',
  },
  {
    id: 'frappuccino',
    name: '15.000 rpm frappuccino',
    minLevel: 5,
    gearRequired: 'espresso machine + commercial blender',
    ratio: 'espresso + susu + es batu + gula diblender halus',
    baseXp: 85,
    buff: '+60 sugar rush · memicu 3rd wave barista rage',
    lore: 'dibenci barista puritan, tapi selalu laris manis dan bikin happy.',
  },
];

export function getLevelTier(xp: number): LevelTier {
  let current = LEVELS[0];
  for (const tier of LEVELS) {
    if (xp >= tier.minXp) {
      current = tier;
    }
  }
  return current;
}

export function getNextLevelTier(level: number): LevelTier | null {
  return LEVELS.find((t) => t.level === level + 1) ?? null;
}

export function renderProgressBar(current: number, max: number, size = 12): string {
  const ratio = Math.max(0, Math.min(1, current / max));
  const filled = Math.round(ratio * size);
  const empty = size - filled;
  return '▰'.repeat(filled) + '▱'.repeat(empty);
}
