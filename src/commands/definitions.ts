import { SlashCommandBuilder } from 'discord.js';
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
