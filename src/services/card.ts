import fs from 'node:fs';
import path from 'node:path';
import { createCanvas, loadImage, type SKRSContext2D } from '@napi-rs/canvas';
import { getLevelTier, getNextLevelTier, RECIPES, type BeanOption, type BrewStyleOption, type Recipe } from '../data/menu';
import type { BaristaProfile } from './db';

function drawPixelCoffeeCup(ctx: SKRSContext2D, ox: number, oy: number, px: number) {
  const art = [
    '....ss....ss....',
    '...s..s..s..s...',
    '....ss....ss....',
    '................',
    '..bbbbbbbbbbbb..',
    '.bccccccccccccb.',
    '.bccccccccccccbb',
    '.bwwwwwwwwwwwwb.b',
    '.bwwwwwwwwwwwwb.b',
    '.bwwwwwppwwwwwb.b',
    '.bwwwwwwwwwwwwbb',
    '..bwwwwwwwwwwb..',
    '...bwwwwwwwwb...',
    '....bbbbbbbb....',
    '..dddddddddddd..',
    '................',
  ];

  const palette: Record<string, string> = {
    b: '#3d251e',
    w: '#fff5e4',
    c: '#8c4a27',
    s: '#d9c5b2',
    p: '#d96b43',
    d: '#a66b43',
  };

  for (let y = 0; y < art.length; y++) {
    for (let x = 0; x < art[y].length; x++) {
      const ch = art[y][x];
      if (palette[ch]) {
        ctx.fillStyle = palette[ch];
        ctx.fillRect(ox + x * px, oy + y * px, px, px);
      }
    }
  }
}

function drawPixelFrame(
  ctx: SKRSContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  bg: string,
  border: string,
  thickness = 6
) {
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = border;
  ctx.fillRect(x + thickness, y, w - thickness * 2, thickness);
  ctx.fillRect(x + thickness, y + h - thickness, w - thickness * 2, thickness);
  ctx.fillRect(x, y + thickness, thickness, h - thickness * 2);
  ctx.fillRect(x + w - thickness, y + thickness, thickness, h - thickness * 2);
}

function drawPixelProgressBar(
  ctx: SKRSContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  ratio: number,
  fillColor: string
) {
  const clamped = Math.max(0, Math.min(1, ratio));
  ctx.fillStyle = '#3b241b';
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = '#5c3c2e';
  ctx.fillRect(x + 4, y + 4, w - 8, h - 8);

  const innerW = Math.floor((w - 8) * clamped);
  if (innerW > 0) {
    ctx.fillStyle = fillColor;
    ctx.fillRect(x + 4, y + 4, innerW, h - 8);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(x + 4, y + 4, innerW, 5);
  }
}

async function drawMascotOrCup(ctx: SKRSContext2D, x: number, y: number, size: number) {
  const mascotPath = path.join(process.cwd(), 'assets', 'mascot.png');
  drawPixelFrame(ctx, x, y, size, size, '#f3dfc1', '#4a2c20', 6);

  if (fs.existsSync(mascotPath)) {
    const img = await loadImage(mascotPath);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, x + 8, y + 8, size - 16, size - 16);
  } else {
    const px = Math.floor((size - 24) / 16);
    drawPixelCoffeeCup(ctx, x + 12, y + 12, px);
  }
}

export async function renderReceiptCard(params: {
  baristaName: string;
  targetName?: string;
  recipe: Recipe;
  bean: BeanOption;
  style: BrewStyleOption;
  xpGain: number;
  profile: BaristaProfile;
  leveledUp?: boolean;
}): Promise<Buffer> {
  const W = 760;
  const H = 430;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#241611';
  ctx.fillRect(0, 0, W, H);

  for (let x = 0; x < W; x += 16) {
    ctx.fillStyle = (x / 16) % 2 === 0 ? '#5c3724' : '#3d2418';
    ctx.fillRect(x, 0, 16, 12);
    ctx.fillRect(x, H - 12, 16, 12);
  }

  drawPixelFrame(ctx, 24, 24, W - 48, H - 48, '#f7ebd9', '#4a2c20', 6);

  ctx.fillStyle = '#4a2c20';
  ctx.fillRect(36, 36, W - 72, 48);
  ctx.fillStyle = '#f7ebd9';
  ctx.font = 'bold 22px Consolas, "Courier New", monospace';
  const titleText = params.targetName
    ? 'grab a coffee  //  gift receipt'
    : 'grab a coffee  //  brew receipt';
  ctx.fillText(titleText, 54, 68);

  await drawMascotOrCup(ctx, 50, 104, 156);

  ctx.fillStyle = params.recipe.accentColor;
  ctx.fillRect(50, 272, 156, 30);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px Consolas, "Courier New", monospace';
  ctx.fillText('ratio ' + params.recipe.ratio, 74, 292);

  const rx = 232;
  ctx.fillStyle = '#3b2319';
  ctx.font = 'bold 28px Consolas, "Courier New", monospace';
  ctx.fillText(params.recipe.name.toLowerCase(), rx, 132);

  ctx.fillStyle = '#b09174';
  ctx.font = '16px Consolas, "Courier New", monospace';
  ctx.fillText('-------------------------------------------', rx, 156);

  ctx.fillStyle = '#4a2c20';
  ctx.font = 'bold 17px Consolas, "Courier New", monospace';
  ctx.fillText('barista : ' + params.baristaName.toLowerCase().slice(0, 22), rx, 184);
  if (params.targetName) {
    ctx.fillText('untuk   : ' + params.targetName.toLowerCase().slice(0, 22), rx, 210);
  } else {
    ctx.fillText('beans   : ' + params.bean.label.toLowerCase(), rx, 210);
  }
  ctx.fillText('style   : ' + params.style.label.toLowerCase() + ' (' + params.bean.tastingNote.toLowerCase() + ')', rx, 236);
  ctx.fillStyle = '#9e472a';
  ctx.fillText('buff    : ' + params.recipe.buff.toLowerCase(), rx, 262);

  ctx.fillStyle = '#73533d';
  ctx.font = 'italic 15px Consolas, "Courier New", monospace';
  ctx.fillText('"' + params.recipe.lore.toLowerCase() + '"', rx, 294);

  const tier = getLevelTier(params.profile.xp);
  const next = getNextLevelTier(tier.level);
  const barRatio = next
    ? (params.profile.xp - tier.minXp) / (next.minXp - tier.minXp)
    : 1;

  ctx.fillStyle = '#3b2319';
  ctx.font = 'bold 16px Consolas, "Courier New", monospace';
  const lvlLine = 'lv.' + tier.level + ' ' + tier.title.toLowerCase() + '  |  +' + params.xpGain + ' xp' + (params.leveledUp ? '  [level up!]' : '');
  ctx.fillText(lvlLine, 50, 338);

  drawPixelProgressBar(ctx, 50, 348, W - 100, 26, barRatio, '#e08b46');

  ctx.fillStyle = '#fff8ee';
  ctx.font = 'bold 14px Consolas, "Courier New", monospace';
  const xpText = next
    ? params.profile.xp + ' / ' + next.minXp + ' xp'
    : params.profile.xp + ' xp (max level)';
  ctx.fillText(xpText, 64, 366);

  return canvas.toBuffer('image/png');
}

export async function renderProfileCard(profile: BaristaProfile): Promise<Buffer> {
  const W = 760;
  const H = 380;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1f130f';
  ctx.fillRect(0, 0, W, H);

  for (let x = 0; x < W; x += 16) {
    ctx.fillStyle = (x / 16) % 2 === 0 ? '#d98a41' : '#7a4524';
    ctx.fillRect(x, 0, 16, 10);
    ctx.fillRect(x, H - 10, 16, 10);
  }

  drawPixelFrame(ctx, 22, 22, W - 44, H - 44, '#f6ead7', '#4a2c20', 6);

  ctx.fillStyle = '#4a2c20';
  ctx.fillRect(34, 34, W - 68, 46);
  ctx.fillStyle = '#ffd996';
  ctx.font = 'bold 21px Consolas, "Courier New", monospace';
  ctx.fillText('barista guild id  //  grab a coffee', 52, 64);

  await drawMascotOrCup(ctx, 48, 98, 164);

  const tier = getLevelTier(profile.xp);
  const next = getNextLevelTier(tier.level);

  const rx = 236;
  ctx.fillStyle = '#362017';
  ctx.font = 'bold 28px Consolas, "Courier New", monospace';
  ctx.fillText(profile.username.toLowerCase().slice(0, 20), rx, 128);

  ctx.fillStyle = '#b5522d';
  ctx.font = 'bold 18px Consolas, "Courier New", monospace';
  ctx.fillText('lv.' + tier.level + '  •  ' + tier.title.toLowerCase(), rx, 156);

  const stats = [
    { label: 'seduhan', val: String(profile.brews_count) },
    { label: 'traktir', val: String(profile.treats_given) },
    { label: 'ditraktir', val: String(profile.treats_received) },
    { label: 'resep', val: (profile.unlocked_recipes?.length ?? 0) + '/' + RECIPES.length },
  ];

  stats.forEach((st, idx) => {
    const bx = rx + idx * 120;
    const by = 176;
    drawPixelFrame(ctx, bx, by, 110, 74, '#edd8b9', '#5c3828', 4);
    ctx.fillStyle = '#784e38';
    ctx.font = 'bold 13px Consolas, "Courier New", monospace';
    ctx.fillText(st.label, bx + 12, by + 26);
    ctx.fillStyle = '#2e1a12';
    ctx.font = 'bold 24px Consolas, "Courier New", monospace';
    ctx.fillText(st.val, bx + 12, by + 58);
  });

  const barRatio = next ? (profile.xp - tier.minXp) / (next.minXp - tier.minXp) : 1;
  ctx.fillStyle = '#4a2c20';
  ctx.font = 'bold 15px Consolas, "Courier New", monospace';
  ctx.fillText('gear aktif: ' + tier.gear.join(', ').toLowerCase(), 48, 294);

  drawPixelProgressBar(ctx, 48, 306, W - 96, 28, barRatio, '#e08b46');
  ctx.fillStyle = '#fff9f0';
  ctx.font = 'bold 14px Consolas, "Courier New", monospace';
  const xpLabel = next ? profile.xp + ' / ' + next.minXp + ' xp menuju lv.' + next.level : profile.xp + ' xp (max)';
  ctx.fillText(xpLabel, 62, 325);

  return canvas.toBuffer('image/png');
}
