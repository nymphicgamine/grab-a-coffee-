import 'dotenv/config';
import { REST, Routes } from 'discord.js';
import { commands } from './commands';

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;

if (!token || !clientId) {
  throw new Error('discord_token atau discord_client_id belum diisi di .env');
}

const rest = new REST({ version: '10' }).setToken(token);

async function deploy() {
  try {
    console.log('mendaftarkan ' + commands.length + ' global slash commands...');
    await rest.put(Routes.applicationCommands(clientId!), {
      body: commands.map((c) => c.toJSON()),
    });
    console.log('berhasil mendaftarkan global slash commands!');
  } catch (error) {
    console.error('gagal deploy commands:', error);
  }
}

deploy();
