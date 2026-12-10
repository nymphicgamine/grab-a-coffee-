import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import {
  ActionRowBuilder,
  AttachmentBuilder,
  ButtonBuilder,
  ButtonStyle,
  Client,
  EmbedBuilder,
  Events,
  GatewayIntentBits,
  MessageFlags,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
  type ButtonInteraction,
  type ChatInputCommandInteraction,
} from 'discord.js';
import { EMOJI } from './config/emojis';
import { BEANS, BREW_STYLES, getLevelTier, RECIPES } from './data/menu';
import { renderProfileCard, renderReceiptCard } from './services/card';
import { getOrCreateProfile, recordBrew, recordTreat } from './services/db';

interface BrewDraft {
  recipeId: string;
  beanId: string;
  styleId: string;
}

const drafts = new Map<string, BrewDraft>();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

function buildRacikUI(userId: string, userLevel: number) {
  const availableRecipes = RECIPES.filter((r) => r.minLevel <= userLevel);
  const existing = drafts.get(userId);
  const draft: BrewDraft = {
    recipeId: availableRecipes.some((r) => r.id === existing?.recipeId)
      ? existing!.recipeId
      : availableRecipes[0].id,
    beanId: existing?.beanId ?? BEANS[0].id,
    styleId: existing?.styleId ?? BREW_STYLES[0].id,
  };
  drafts.set(userId, draft);

  const selectedRecipe = RECIPES.find((r) => r.id === draft.recipeId) ?? availableRecipes[0];
  const selectedBean = BEANS.find((b) => b.id === draft.beanId) ?? BEANS[0];
  const selectedStyle = BREW_STYLES.find((s) => s.id === draft.styleId) ?? BREW_STYLES[0];
  const estXp = Math.round(selectedRecipe.baseXp * selectedBean.xpMultiplier + selectedStyle.xpBonus);

  const embed = new EmbedBuilder()
    .setColor(0xd98a41)
    .setTitle(EMOJI.coffee + ' meja seduh — grab a coffee')
    .setDescription(
      'pilih racikan kopi lo di bawah, terus klik **mulai seduh** buat lihat proses animasinya~'
    )
    .addFields(
      { name: EMOJI.cup + ' menu', value: '**' + selectedRecipe.name + '** (' + selectedRecipe.ratio + ')', inline: true },
      { name: EMOJI.beans + ' biji kopi', value: selectedBean.label + '\n*' + selectedBean.tastingNote + '*', inline: true },
      { name: EMOJI.sparkle + ' gaya seduh', value: selectedStyle.label + '\nestimasi: **+' + estXp + ' xp**', inline: true }
    )
    .setFooter({ text: 'level barista lo: lv.' + userLevel + ' • resep kebuka: ' + availableRecipes.length + '/' + RECIPES.length });

  const recipeRow = new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId('racik_recipe')
      .setPlaceholder('pilih resep kopi...')
      .addOptions(
        availableRecipes.map((r) =>
          new StringSelectMenuOptionBuilder()
            .setLabel(r.name)
            .setDescription(r.gearRequired + ' • base +' + r.baseXp + ' xp')
            .setValue(r.id)
            .setDefault(r.id === draft.recipeId)
        )
      )
  );

  const beanRow = new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId('racik_bean')
      .setPlaceholder('pilih biji kopi...')
      .addOptions(
        BEANS.map((b) =>
          new StringSelectMenuOptionBuilder()
            .setLabel(b.label)
            .setDescription(b.tastingNote + ' (x' + b.xpMultiplier + ' xp)')
            .setValue(b.id)
            .setDefault(b.id === draft.beanId)
        )
      )
  );

  const styleRow = new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId('racik_style')
      .setPlaceholder('pilih gaya seduh...')
      .addOptions(
        BREW_STYLES.map((s) =>
          new StringSelectMenuOptionBuilder()
            .setLabel(s.label)
            .setDescription(s.note + ' (+' + s.xpBonus + ' xp)')
            .setValue(s.id)
            .setDefault(s.id === draft.styleId)
        )
      )
  );

  const buttonRow = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId('btn_start_brew')
      .setLabel('mulai seduh')
      .setEmoji(EMOJI.fire)
      .setStyle(ButtonStyle.Success),
    new ButtonBuilder()
      .setCustomId('btn_random_brew')
      .setLabel('racik acak')
      .setEmoji(EMOJI.dice)
      .setStyle(ButtonStyle.Primary),
    new ButtonBuilder()
      .setCustomId('btn_view_profile')
      .setLabel('kartu barista')
      .setEmoji(EMOJI.card)
      .setStyle(ButtonStyle.Secondary)
  );

  return { embeds: [embed], components: [recipeRow, beanRow, styleRow, buttonRow] };
}

function buildResultButtons() {
  return new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId('btn_open_racik')
      .setLabel('seduh lagi')
      .setEmoji(EMOJI.coffee)
      .setStyle(ButtonStyle.Primary),
    new ButtonBuilder()
      .setCustomId('btn_random_brew')
      .setLabel('seduh cepat')
      .setEmoji(EMOJI.bolt)
      .setStyle(ButtonStyle.Success),
    new ButtonBuilder()
      .setCustomId('btn_view_profile')
      .setLabel('kartu barista')
      .setEmoji(EMOJI.card)
      .setStyle(ButtonStyle.Secondary),
    new ButtonBuilder()
      .setCustomId('btn_view_recipes')
      .setLabel('buku resep')
      .setEmoji(EMOJI.book)
      .setStyle(ButtonStyle.Secondary)
  );
}

async function runAnimatedBrew(
  interaction: ButtonInteraction,
  randomize: boolean
) {
  await interaction.deferUpdate();

  const user = interaction.user;
  const uname = user.username.toLowerCase();
  const profileBefore = await getOrCreateProfile(user.id, uname);
  const availableRecipes = RECIPES.filter((r) => r.minLevel <= profileBefore.level);

  let draft = drafts.get(user.id);
  if (randomize || !draft) {
    const r = availableRecipes[Math.floor(Math.random() * availableRecipes.length)];
    const b = BEANS[Math.floor(Math.random() * BEANS.length)];
    const s = BREW_STYLES[Math.floor(Math.random() * BREW_STYLES.length)];
    draft = { recipeId: r.id, beanId: b.id, styleId: s.id };
    drafts.set(user.id, draft);
  }

  const recipe = RECIPES.find((r) => r.id === draft!.recipeId) ?? availableRecipes[0];
  const bean = BEANS.find((b) => b.id === draft!.beanId) ?? BEANS[0];
  const style = BREW_STYLES.find((s) => s.id === draft!.styleId) ?? BREW_STYLES[0];

  const gifPath = path.join(process.cwd(), 'assets', 'brewing.gif');
  const hasGif = fs.existsSync(gifPath);

  const steps = [
    { bar: '■■□□□□□□□□ 20%', status: EMOJI.beans + ' lagi nge-grind biji **' + bean.label + '**...' },
    { bar: '■■■■■■□□□□ 60%', status: EMOJI.steam + ' ekstraksi espresso **' + recipe.name + '** (' + recipe.ratio + ')...' },
    { bar: '■■■■■■■■■□ 90%', status: EMOJI.sparkle + ' finishing gaya **' + style.label + '** + latte art...' },
  ];

  for (let i = 0; i < steps.length; i++) {
    const animEmbed = new EmbedBuilder()
      .setColor(0xe08b46)
      .setTitle(EMOJI.fire + ' bentar ya lagi nyeduh...')
      .setDescription(steps[i].status + '\n\n`[' + steps[i].bar + ']`');

    if (hasGif) {
      animEmbed.setImage('attachment://brewing.gif');
    }

    if (i === 0) {
      await interaction.editReply({
        embeds: [animEmbed],
        components: [],
        attachments: [],
        files: hasGif ? [new AttachmentBuilder(gifPath, { name: 'brewing.gif' })] : [],
      });
    } else {
      await interaction.editReply({
        embeds: [animEmbed],
      });
    }
    await sleep(1250);
  }

  const xpGain = Math.round(recipe.baseXp * bean.xpMultiplier + style.xpBonus);
  const { profile, leveledUp } = await recordBrew(user.id, uname, recipe.id, xpGain);
  const cardBuffer = await renderReceiptCard({
    baristaName: uname,
    recipe,
    bean,
    style,
    xpGain,
    profile,
    leveledUp,
  });

  const receiptFile = new AttachmentBuilder(cardBuffer, { name: 'receipt.png' });
  const finalEmbed = new EmbedBuilder()
    .setColor(leveledUp ? 0xf5b942 : 0x8c4a27)
    .setTitle(
      (leveledUp ? EMOJI.crown + ' level up! ' : EMOJI.check + ' ') +
      recipe.name + ' udah siap nih'
    )
    .setDescription(
      leveledUp
        ? 'gokil **' + uname + '**, lo naik ke **lv.' + profile.level + ' (' + getLevelTier(profile.xp).title + ')** & buka gear baru!'
        : 'pesanan **' + style.label + '** buat **' + uname + '** udah beres diseduh.'
    )
    .setImage('attachment://receipt.png');

  await interaction.editReply({
    embeds: [finalEmbed],
    files: [receiptFile],
    attachments: [],
    components: [buildResultButtons()],
  });
}

async function sendProfileCard(
  interaction: ChatInputCommandInteraction | ButtonInteraction,
  isFollowUp = false
) {
  const user = interaction.user;
  const uname = user.username.toLowerCase();
  const profile = await getOrCreateProfile(user.id, uname);
  const buffer = await renderProfileCard(profile);
  const file = new AttachmentBuilder(buffer, { name: 'barista-card.png' });

  const embed = new EmbedBuilder()
    .setColor(0xd98a41)
    .setTitle(EMOJI.card + ' kartu barista — ' + uname)
    .setImage('attachment://barista-card.png');

  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId('btn_open_racik')
      .setLabel('seduh kopi')
      .setEmoji(EMOJI.coffee)
      .setStyle(ButtonStyle.Primary),
    new ButtonBuilder()
      .setCustomId('btn_view_recipes')
      .setLabel('buku resep')
      .setEmoji(EMOJI.book)
      .setStyle(ButtonStyle.Secondary)
  );

  if (isFollowUp) {
    await interaction.reply({ embeds: [embed], files: [file], components: [row], flags: MessageFlags.Ephemeral });
  } else {
    await interaction.editReply({ embeds: [embed], files: [file], components: [row] });
  }
}

async function sendRecipesEmbed(
  interaction: ChatInputCommandInteraction | ButtonInteraction,
  ephemeral = false
) {
  const profile = await getOrCreateProfile(interaction.user.id, interaction.user.username.toLowerCase());
  const lines = RECIPES.map((r) => {
    const unlocked = profile.level >= r.minLevel;
    const icon = unlocked ? EMOJI.check : EMOJI.lock;
    return icon + ' **' + r.name + '** *(lv.' + r.minLevel + ')* — ' + r.gearRequired + ' • `' + r.buff + '`';
  });

  const embed = new EmbedBuilder()
    .setColor(0xb86835)
    .setTitle(EMOJI.book + ' buku resep — grab a coffee')
    .setDescription(lines.join('\n'))
    .setFooter({ text: 'naikkin level lewat /racik & /traktir buat buka semua resep!' });

  if (ephemeral) {
    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
  } else {
    await interaction.editReply({ embeds: [embed] });
  }
}

client.once(Events.ClientReady, (c) => {
  console.log('[online] bot nyala sebagai ' + c.user.tag);
});

client.on(Events.InteractionCreate, async (interaction) => {
  try {
    if (interaction.isChatInputCommand()) {
      if (interaction.commandName === 'racik') {
        await interaction.deferReply();
        const profile = await getOrCreateProfile(interaction.user.id, interaction.user.username.toLowerCase());
        await interaction.editReply(buildRacikUI(interaction.user.id, profile.level));
        return;
      }

      if (interaction.commandName === 'profil') {
        await interaction.deferReply();
        await sendProfileCard(interaction, false);
        return;
      }

      if (interaction.commandName === 'resep') {
        await interaction.deferReply();
        await sendRecipesEmbed(interaction, false);
        return;
      }

      if (interaction.commandName === 'traktir') {
        const target = interaction.options.getUser('teman', true);
        const giverName = interaction.user.username.toLowerCase();
        const targetName = target.username.toLowerCase();

        if (target.id === interaction.user.id) {
          await interaction.reply({
            content: 'masa nraktir diri sendiri sih bro, pilih teman lo dong haha',
            flags: MessageFlags.Ephemeral,
          });
          return;
        }

        await interaction.deferReply();
        const gifPath = path.join(process.cwd(), 'assets', 'brewing.gif');
        const hasGif = fs.existsSync(gifPath);

        const prepEmbed = new EmbedBuilder()
          .setColor(0xe08b46)
          .setTitle(EMOJI.gift + ' lagi nyiapin traktiran...')
          .setDescription('**' + giverName + '** lagi nyeduhin kopi spesial buat <@' + target.id + '>...\n\n`[■■■■■□□□□□ 50%]`');
        if (hasGif) prepEmbed.setImage('attachment://brewing.gif');

        await interaction.editReply({
          embeds: [prepEmbed],
          files: hasGif ? [new AttachmentBuilder(gifPath, { name: 'brewing.gif' })] : [],
        });

        await sleep(1600);

        const giverProfile = await getOrCreateProfile(interaction.user.id, giverName);
        const available = RECIPES.filter((r) => r.minLevel <= giverProfile.level);
        const recipe = available[Math.floor(Math.random() * available.length)];
        const bean = BEANS[Math.floor(Math.random() * BEANS.length)];
        const style = BREW_STYLES[Math.floor(Math.random() * BREW_STYLES.length)];
        const xpGain = 35;

        const { giver } = await recordTreat(
          interaction.user.id,
          giverName,
          target.id,
          targetName,
          xpGain
        );

        const cardBuffer = await renderReceiptCard({
          baristaName: giverName,
          targetName,
          recipe,
          bean,
          style,
          xpGain,
          profile: giver,
        });

        const file = new AttachmentBuilder(cardBuffer, { name: 'gift-receipt.png' });
        const doneEmbed = new EmbedBuilder()
          .setColor(0xe8a248)
          .setTitle(EMOJI.gift + ' traktiran kopi terkirim!')
          .setDescription('<@' + target.id + '> dapet segelas **' + recipe.name + '** hangat dari **' + giverName + '**~')
          .setImage('attachment://gift-receipt.png');

        await interaction.editReply({
          embeds: [doneEmbed],
          files: [file],
          attachments: [],
          components: [buildResultButtons()],
        });
        return;
      }
    }

    if (interaction.isStringSelectMenu()) {
      const userId = interaction.user.id;
      const profile = await getOrCreateProfile(userId, interaction.user.username.toLowerCase());
      const current = drafts.get(userId) ?? {
        recipeId: RECIPES[0].id,
        beanId: BEANS[0].id,
        styleId: BREW_STYLES[0].id,
      };

      if (interaction.customId === 'racik_recipe') current.recipeId = interaction.values[0];
      if (interaction.customId === 'racik_bean') current.beanId = interaction.values[0];
      if (interaction.customId === 'racik_style') current.styleId = interaction.values[0];

      drafts.set(userId, current);
      await interaction.update(buildRacikUI(userId, profile.level));
      return;
    }

    if (interaction.isButton()) {
      if (interaction.customId === 'btn_start_brew') {
        await runAnimatedBrew(interaction, false);
        return;
      }
      if (interaction.customId === 'btn_random_brew') {
        await runAnimatedBrew(interaction, true);
        return;
      }
      if (interaction.customId === 'btn_open_racik') {
        await interaction.deferUpdate();
        const profile = await getOrCreateProfile(interaction.user.id, interaction.user.username.toLowerCase());
        await interaction.editReply({
          ...buildRacikUI(interaction.user.id, profile.level),
          files: [],
          attachments: [],
        });
        return;
      }
      if (interaction.customId === 'btn_view_profile') {
        await sendProfileCard(interaction, true);
        return;
      }
      if (interaction.customId === 'btn_view_recipes') {
        await sendRecipesEmbed(interaction, true);
        return;
      }
    }
  } catch (error) {
    console.error('error di interaksi:', error);
    const msg = 'waduh lagi ada error pas nyeduh, coba cek terminal bentar.';
    if (interaction.isRepliable()) {
      if (interaction.deferred || interaction.replied) {
        await interaction.editReply({ content: msg, components: [] }).catch(() => {});
      } else {
        await interaction.reply({ content: msg, flags: MessageFlags.Ephemeral }).catch(() => {});
      }
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
