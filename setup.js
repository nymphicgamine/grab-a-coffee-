const fs = require('fs');
const path = require('path');

// Buat struktur folder
const dirs = ['src/commands', 'src/data', 'src/services'];
for (const dir of dirs) {
  fs.mkdirSync(path.join(process.cwd(), dir), { recursive: true });
}

const files = {
  '.gitignore': `node_modules/
.env
dist/
setup.js
setup.ps1
`,

  '.env': `DISCORD_TOKEN=isi_token_bot_discord_lo
DISCORD_CLIENT_ID=isi_application_id_discord_lo
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=isi_service_role_key_supabase_lo
`,

  'package.json': `{
  "name": "barista-bot",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "deploy": "tsx src/deploy-commands.ts",
    "dev": "tsx watch src/index.ts",
    "start": "tsx src/index.ts"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.49.1",
    "discord.js": "^14.18.0",
    "dotenv": "^16.4.7"
  },
  "devDependencies": {
    "@types/node": "^22.10.0",
    "tsx": "^4.19.2",
    "typescript": "^5.7.2"
  }
}
`,

  'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "moduleResolution": "Node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "dist"
  },
  "include": ["src/**/*"]
}
`,

  'src/data/coffeeData.ts': `export interface LevelTier {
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
`,

  'src/services/db.ts': `import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';
import { getLevelTier } from '../data/coffeeData';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib diisi di file .env');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface BaristaProfile {
  user_id: string;
  username: string;
  xp: number;
  level: number;
  brews_count: number;
  treats_given: number;
  treats_received: number;
  unlocked_recipes: string[];
}

export async function getOrCreateProfile(
  userId: string,
  username: string
): Promise<BaristaProfile> {
  const { data, error } = await supabase
    .from('barista_profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  if (data) return data as BaristaProfile;

  const newProfile: BaristaProfile = {
    user_id: userId,
    username,
    xp: 0,
    level: 1,
    brews_count: 0,
    treats_given: 0,
    treats_received: 0,
    unlocked_recipes: [],
  };

  const { data: inserted, error: insertError } = await supabase
    .from('barista_profiles')
    .insert(newProfile)
    .select('*')
    .single();

  if (insertError) throw insertError;
  return inserted as BaristaProfile;
}

export async function recordBrew(
  userId: string,
  username: string,
  recipeId: string,
  xpGain: number
): Promise<{ profile: BaristaProfile; leveledUp: boolean; isNewRecipe: boolean }> {
  const current = await getOrCreateProfile(userId, username);
  const nextXp = current.xp + xpGain;
  const nextTier = getLevelTier(nextXp);
  const leveledUp = nextTier.level > current.level;

  const isNewRecipe = !current.unlocked_recipes.includes(recipeId);
  const updatedRecipes = isNewRecipe
    ? [...current.unlocked_recipes, recipeId]
    : current.unlocked_recipes;

  const { data, error } = await supabase
    .from('barista_profiles')
    .update({
      username,
      xp: nextXp,
      level: nextTier.level,
      brews_count: current.brews_count + 1,
      unlocked_recipes: updatedRecipes,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .select('*')
    .single();

  if (error) throw error;
  return {
    profile: data as BaristaProfile,
    leveledUp,
    isNewRecipe,
  };
}

export async function recordTreat(
  giverId: string,
  giverName: string,
  receiverId: string,
  receiverName: string,
  recipeId: string,
  xpGain: number
): Promise<{ giverProfile: BaristaProfile; leveledUp: boolean }> {
  const giver = await getOrCreateProfile(giverId, giverName);
  const receiver = await getOrCreateProfile(receiverId, receiverName);

  const nextXp = giver.xp + xpGain;
  const nextTier = getLevelTier(nextXp);
  const leveledUp = nextTier.level > giver.level;

  const updatedRecipes = giver.unlocked_recipes.includes(recipeId)
    ? giver.unlocked_recipes
    : [...giver.unlocked_recipes, recipeId];

  const { data: updatedGiver, error: giverErr } = await supabase
    .from('barista_profiles')
    .update({
      username: giverName,
      xp: nextXp,
      level: nextTier.level,
      brews_count: giver.brews_count + 1,
      treats_given: giver.treats_given + 1,
      unlocked_recipes: updatedRecipes,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', giverId)
    .select('*')
    .single();

  if (giverErr) throw giverErr;

  const { error: receiverErr } = await supabase
    .from('barista_profiles')
    .update({
      username: receiverName,
      treats_received: receiver.treats_received + 1,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', receiverId);

  if (receiverErr) throw receiverErr;

  return {
    giverProfile: updatedGiver as BaristaProfile,
    leveledUp,
  };
}
`,

  'src/commands/definitions.ts': `import { SlashCommandBuilder } from 'discord.js';
import { BEANS, BREW_STYLES, RECIPES } from '../data/coffeeData';

const recipeChoices = RECIPES.map((r) => ({
  name: 'lv.' + r.minLevel + ' · ' + r.name,
  value: r.id,
}));

const beanChoices = Object.values(BEANS).map((b) => ({
  name: b.label,
  value: b.id,
}));

const styleChoices = Object.values(BREW_STYLES).map((s) => ({
  name: s.label,
  value: s.id,
}));

export const commands = [
  new SlashCommandBuilder()
    .setName('racik')
    .setDescription('seduh kopi sendiri buat dapet xp & buka resep baru')
    .addStringOption((opt) =>
      opt
        .setName('menu')
        .setDescription('pilih menu kopi sesuai level lo')
        .setRequired(true)
        .addChoices(...recipeChoices)
    )
    .addStringOption((opt) =>
      opt
        .setName('biji')
        .setDescription('pilih kesegaran & jenis biji kopi')
        .setRequired(false)
        .addChoices(...beanChoices)
    )
    .addStringOption((opt) =>
      opt
        .setName('gaya')
        .setDescription('atur variabel waktu & agitasi seduhan')
        .setRequired(false)
        .addChoices(...styleChoices)
    ),

  new SlashCommandBuilder()
    .setName('traktir')
    .setDescription('seduhin kopi buat bestie di server (bonus 2x xp)')
    .addUserOption((opt) =>
      opt
        .setName('teman')
        .setDescription('pilih temen yang mau ditraktir')
        .setRequired(true)
    )
    .addStringOption((opt) =>
      opt
        .setName('menu')
        .setDescription('pilih menu kopi yang udah kebuka')
        .setRequired(true)
        .addChoices(...recipeChoices)
    )
    .addStringOption((opt) =>
      opt
        .setName('catatan')
        .setDescription('tulis note gemes di cup (misal: semangat nugasnya bestie)')
        .setRequired(false)
        .setMaxLength(120)
    ),

  new SlashCommandBuilder()
    .setName('profil')
    .setDescription('cek level barista, xp, gear kebuka, & stat traktiran')
    .addUserOption((opt) =>
      opt
        .setName('user')
        .setDescription('intip kartu barista orang lain (opsional)')
        .setRequired(false)
    ),

  new SlashCommandBuilder()
    .setName('buku-resep')
    .setDescription('liat katalog menu kopi & koleksi resep yang udah diracik'),
].map((cmd) => cmd.toJSON());
`,

  'src/deploy-commands.ts': `import { REST, Routes } from 'discord.js';
import 'dotenv/config';
import { commands } from './commands/definitions';

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;

if (!token || !clientId) {
  throw new Error('DISCORD_TOKEN dan DISCORD_CLIENT_ID wajib diisi di file .env');
}

const rest = new REST({ version: '10' }).setToken(token);

async function deploy() {
  try {
    console.log('mendaftarkan ' + commands.length + ' global slash commands...');
    await rest.put(Routes.applicationCommands(clientId!), { body: commands });
    console.log('berhasil deploy semua global slash commands.');
  } catch (error) {
    console.error('gagal deploy commands:', error);
  }
}

deploy();
`,

  'src/index.ts': `import {
  Client,
  EmbedBuilder,
  Events,
  GatewayIntentBits,
  MessageFlags,
  ChatInputCommandInteraction,
} from 'discord.js';
import 'dotenv/config';
import {
  BEANS,
  BREW_STYLES,
  LEVELS,
  RECIPES,
  getLevelTier,
  getNextLevelTier,
  renderProgressBar,
} from './data/coffeeData';
import { getOrCreateProfile, recordBrew, recordTreat } from './services/db';

const COLOR_OAT = 0xd8c3a5;
const COLOR_LATTE = 0xb08968;
const COLOR_SOFT_RED = 0xc97b7b;
const TICK = String.fromCharCode(96);

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log('[online] bot nyala sebagai ' + readyClient.user.tag.toLowerCase());
});

async function handleRacik(interaction: ChatInputCommandInteraction) {
  await interaction.deferReply();

  const username = interaction.user.username.toLowerCase();
  const recipeId = interaction.options.getString('menu', true);
  const beanKey = interaction.options.getString('biji') ?? 'arabica_fresh';
  const styleKey = interaction.options.getString('gaya') ?? 'balanced';

  const recipe = RECIPES.find((r) => r.id === recipeId);
  const bean = BEANS[beanKey] ?? BEANS.arabica_fresh;
  const style = BREW_STYLES[styleKey] ?? BREW_STYLES.balanced;

  if (!recipe) {
    await interaction.editReply('waduh menu kopinya ga ketemu.');
    return;
  }

  const profile = await getOrCreateProfile(interaction.user.id, username);

  if (profile.level < recipe.minLevel) {
    const reqTier = LEVELS.find((l) => l.level === recipe.minLevel);
    const embed = new EmbedBuilder()
      .setColor(COLOR_SOFT_RED)
      .setTitle('menu masih terkunci nih')
      .setDescription(
        '**' + recipe.name + '** butuh **lv.' + recipe.minLevel + ' (' + (reqTier?.title ?? '') + ')**.\\n' +
        'level lo sekarang baru **lv.' + profile.level + '** (' + profile.xp + ' xp).\\n\\n' +
        '╰ *tips: seduh menu awal atau ' + TICK + '/traktir' + TICK + ' temen biar dapet 2x xp.*'
      );
    await interaction.editReply({ embeds: [embed] });
    return;
  }

  const xpGain = Math.round(recipe.baseXp * bean.xpMultiplier) + style.xpBonus;
  const { profile: updated, leveledUp, isNewRecipe } = await recordBrew(
    interaction.user.id,
    username,
    recipe.id,
    xpGain
  );

  const tier = getLevelTier(updated.xp);
  let effectText = recipe.buff;
  if (recipe.isRisky) {
    const unlucky = Math.random() < 0.45;
    effectText = unlucky
      ? 'debuff · bakteri cold brew menyerang -> perut mules (-20 fokus)'
      : 'aman · kebal bakteri -> +20 kafein dingin';
  }

  const notes: string[] = [];
  if (isNewRecipe) {
    notes.push(TICK + 'new' + TICK + ' resep baru tercatat di buku resep');
  }
  if (leveledUp) {
    notes.push(
      TICK + 'level up' + TICK + ' naik ke **lv.' + tier.level + ' · ' + tier.title + '**\\n' +
      '╰ gear kebuka: ' + tier.gear.join(', ') + '\\n' +
      '╰ bahan kebuka: ' + tier.ingredients.join(', ')
    );
  }

  const embed = new EmbedBuilder()
    .setColor(leveledUp ? COLOR_LATTE : COLOR_OAT)
    .setAuthor({ name: 'seduhan hari ini · @' + username })
    .setTitle(recipe.name)
    .setDescription('*' + recipe.lore + '*')
    .addFields(
      { name: 'gear & takaran', value: recipe.gearRequired + '\\n╰ ' + recipe.ratio, inline: false },
      { name: 'biji kopi', value: bean.label + '\\n╰ *' + bean.tastingNote + '*', inline: true },
      { name: 'gaya seduh', value: style.label + '\\n╰ *' + style.note + '*', inline: true },
      { name: 'efek minum', value: TICK + effectText + TICK, inline: false },
      {
        name: 'progres barista',
        value: '+' + xpGain + ' xp · total **' + updated.xp + ' xp** (lv.' + updated.level + ' ' + tier.title + ')',
        inline: false,
      }
    )
    .setFooter({ text: 'mau xp ngebut? coba /traktir @teman buat bonus 2x xp' });

  if (notes.length > 0) {
    embed.addFields({ name: 'pencapaian baru', value: notes.join('\\n\\n'), inline: false });
  }

  await interaction.editReply({ embeds: [embed] });
}

async function handleTraktir(interaction: ChatInputCommandInteraction) {
  await interaction.deferReply();

  const giverName = interaction.user.username.toLowerCase();
  const target = interaction.options.getUser('teman', true);
  const receiverName = target.username.toLowerCase();
  const recipeId = interaction.options.getString('menu', true);
  const note = (
    interaction.options.getString('catatan') ?? 'semangat terus ya hari ini, jangan lupa minum.'
  ).toLowerCase();

  if (target.id === interaction.user.id) {
    await interaction.editReply(
      'gabisa nraktir diri sendiri bestie, pake ' + TICK + '/racik' + TICK + ' aja kalo mau minum sendiri haha.'
    );
    return;
  }

  if (target.bot) {
    await interaction.editReply('bot gabisa minum kopi nanti konslet. tag temen beneran di server.');
    return;
  }

  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!recipe) {
    await interaction.editReply('menu kopinya ga ketemu.');
    return;
  }

  const giverProfile = await getOrCreateProfile(interaction.user.id, giverName);
  if (giverProfile.level < recipe.minLevel) {
    await interaction.editReply(
      '**' + recipe.name + '** belum kebuka nih. butuh **lv.' + recipe.minLevel + '** (level lo sekarang lv.' + giverProfile.level + ').'
    );
    return;
  }

  const xpGain = recipe.baseXp * 2;
  const { giverProfile: updated, leveledUp } = await recordTreat(
    interaction.user.id,
    giverName,
    target.id,
    receiverName,
    recipe.id,
    xpGain
  );

  const tier = getLevelTier(updated.xp);
  let statusLine = recipe.buff;
  if (recipe.isRisky) {
    const unlucky = Math.random() < 0.5;
    statusLine = unlucky
      ? 'prank sukses · @' + receiverName + ' kena bakteri cold brew (sakit perut)'
      : 'yah gagal · lambung @' + receiverName + ' ternyata kebal bakteri';
  }

  const embed = new EmbedBuilder()
    .setColor(COLOR_LATTE)
    .setAuthor({ name: 'coffee delivery · dari @' + giverName })
    .setTitle('segelas ' + recipe.name + ' buat kamu')
    .setDescription(
      '@' + giverName + ' baru aja nyeduhin **' + recipe.name + '** spesial buat ' + target + '.\\n\\n' +
      '> *"' + note + '"*'
    )
    .addFields(
      { name: 'racikan', value: recipe.gearRequired + ' · ' + recipe.ratio, inline: false },
      { name: 'efek', value: TICK + statusLine + TICK, inline: false },
      {
        name: 'bonus traktir (2x xp)',
        value: '+' + xpGain + ' xp buat @' + giverName + ' (total ' + updated.xp + ' xp · lv.' + updated.level + ')',
        inline: false,
      }
    );

  if (leveledUp) {
    embed.addFields({
      name: 'level up · lv.' + tier.level + ' ' + tier.title,
      value: '╰ gear baru: ' + tier.gear.join(', ') + '\\n╰ bahan baru: ' + tier.ingredients.join(', '),
      inline: false,
    });
  }

  await interaction.editReply({ content: '' + target, embeds: [embed] });
}

async function handleProfil(interaction: ChatInputCommandInteraction) {
  await interaction.deferReply();

  const target = interaction.options.getUser('user') ?? interaction.user;
  const targetName = target.username.toLowerCase();
  const profile = await getOrCreateProfile(target.id, targetName);
  const currentTier = getLevelTier(profile.xp);
  const nextTier = getNextLevelTier(currentTier.level);

  const progressText = nextTier
    ? renderProgressBar(profile.xp - currentTier.minXp, nextTier.minXp - currentTier.minXp) + '  ' + profile.xp + '/' + nextTier.minXp + ' xp'
    : renderProgressBar(1, 1) + '  max level (' + profile.xp + ' xp)';

  const unlockedGear = LEVELS.filter((l) => l.level <= profile.level)
    .flatMap((l) => l.gear)
    .join(' · ');

  const embed = new EmbedBuilder()
    .setColor(COLOR_OAT)
    .setAuthor({ name: 'kartu member barista · @' + targetName })
    .setTitle('lv.' + profile.level + ' — ' + currentTier.title)
    .addFields(
      { name: 'progres level', value: TICK + progressText + TICK, inline: false },
      { name: 'total seduh', value: profile.brews_count + ' cup', inline: true },
      { name: 'nraktir', value: profile.treats_given + ' cup', inline: true },
      { name: 'ditraktir', value: profile.treats_received + ' cup', inline: true },
      {
        name: 'koleksi menu',
        value: profile.unlocked_recipes.length + ' dari ' + RECIPES.length + ' resep udah dicobain',
        inline: false,
      },
      { name: 'gear yang kebuka', value: unlockedGear, inline: false }
    );

  await interaction.editReply({ embeds: [embed] });
}

async function handleBukuResep(interaction: ChatInputCommandInteraction) {
  await interaction.deferReply();

  const username = interaction.user.username.toLowerCase();
  const profile = await getOrCreateProfile(interaction.user.id, username);

  const lines = RECIPES.map((r) => {
    const canBrew = profile.level >= r.minLevel;
    const crafted = profile.unlocked_recipes.includes(r.id);

    if (!canBrew) {
      return TICK + 'lv.' + r.minLevel + ' · locked' + TICK + '  ???';
    }
    const statusTag = crafted ? 'unlocked' : 'ready';
    return TICK + statusTag + TICK + '  **' + r.name + '** — ' + r.gearRequired + ' (' + r.baseXp + ' xp)';
  });

  const embed = new EmbedBuilder()
    .setColor(COLOR_OAT)
    .setAuthor({ name: 'katalog resep · @' + username })
    .setTitle('daftar menu kopi')
    .setDescription(lines.join('\\n'))
    .setFooter({
      text: 'lv.' + profile.level + ' · ' + profile.unlocked_recipes.length + '/' + RECIPES.length + ' resep terkumpul',
    });

  await interaction.editReply({ embeds: [embed] });
}

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  try {
    switch (interaction.commandName) {
      case 'racik':
        await handleRacik(interaction);
        break;
      case 'traktir':
        await handleTraktir(interaction);
        break;
      case 'profil':
        await handleProfil(interaction);
        break;
      case 'buku-resep':
        await handleBukuResep(interaction);
        break;
    }
  } catch (error) {
    console.error('error di command /' + interaction.commandName + ':', error);
    const msg = 'waduh lagi ada error pas nyeduh, coba cek terminal bentar.';
    if (interaction.deferred || interaction.replied) {
      await interaction.editReply(msg);
    } else {
      await interaction.reply({ content: msg, flags: MessageFlags.Ephemeral });
    }
  }
});

const token = process.env.DISCORD_TOKEN;
if (!token) {
  throw new Error('DISCORD_TOKEN wajib diisi di file .env');
}

client.login(token);
`,
};

for (const [filePath, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(process.cwd(), filePath), content, 'utf8');
  console.log('created:', filePath);
}

console.log('\nsemua file barista bot berhasil dibuat!');
