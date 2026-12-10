import { SlashCommandBuilder } from 'discord.js';

export const commands = [
  new SlashCommandBuilder()
    .setName('racik')
    .setDescription('buka bar interaktif & seduh kopi pakai animasi retro'),

  new SlashCommandBuilder()
    .setName('profil')
    .setDescription('cek kartu barista visual, level, gear, dan statistik ngopi lo'),

  new SlashCommandBuilder()
    .setName('resep')
    .setDescription('lihat daftar resep kopi yang udah & belum kebuka'),

  new SlashCommandBuilder()
    .setName('traktir')
    .setDescription('traktir kopi spesial ke teman lengkap pakai struk kafe visual')
    .addUserOption((opt) =>
      opt
        .setName('teman')
        .setDescription('siapa yang mau lo traktir kopi?')
        .setRequired(true)
    ),
];
