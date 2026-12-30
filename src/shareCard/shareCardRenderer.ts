import { INGREDIENT_MAP } from '../data/ingredients';
import { BallSelection, FlavorMode } from '../types';
import { cut, loadImage } from '../components/Cut';

export type ShareTemplateId =
  | 'stripe_pink'
  | 'gingham_pink'
  | 'cocoa_strawberry'
  | 'stripe_sage';

export interface ShareTemplate {
  id: ShareTemplateId;
  label: string;
  backdropPath: string;
  englishSub: string;
  inkPrimary: string;
  inkMuted: string;
  borderTint: string;
  bounceTint: string;
}

/**
 * 4 套最终定稿分享卡底图（1080×1440 WebP）
 * 严格使用明确静态相对路径，供 build.mjs 正确识别与内嵌，并使旧 tables.webp / life.webp 可安全清理。
 */
export const SHARE_BACKGROUNDS = [
  './pantry/share_u1_stripe_pink.webp',
  './pantry/share_u2_gingham_pink.webp',
  './pantry/share_u3a_cocoa_strawberry.webp',
  './pantry/share_u4_stripe_sage.webp',
] as const;

export const SHARE_TEMPLATES: ShareTemplate[] = [
  {
    id: 'stripe_pink',
    label: '晨光粉纹',
    backdropPath: SHARE_BACKGROUNDS[0],
    englishSub: 'With Iced Latte',
    inkPrimary: '#4c313c',
    inkMuted: '#6f4e5b',
    borderTint: 'rgba(138, 92, 108, 0.34)',
    bounceTint: 'rgba(255, 250, 252, 0.04)',
  },
  {
    id: 'gingham_pink',
    label: '宝宝粉格',
    backdropPath: SHARE_BACKGROUNDS[1],
    englishSub: 'With Iced Matcha',
    inkPrimary: '#4e313d',
    inkMuted: '#73505e',
    borderTint: 'rgba(138, 92, 108, 0.36)',
    bounceTint: 'rgba(255, 250, 253, 0.04)',
  },
  {
    id: 'cocoa_strawberry',
    label: '烤饼干奶咖',
    backdropPath: SHARE_BACKGROUNDS[2],
    englishSub: 'With Strawberry Milk',
    inkPrimary: '#2c1911',
    inkMuted: '#4e3123',
    borderTint: 'rgba(94, 59, 41, 0.42)',
    bounceTint: 'rgba(255, 250, 246, 0.04)',
  },
  {
    id: 'stripe_sage',
    label: '鼠尾草绿',
    backdropPath: SHARE_BACKGROUNDS[3],
    englishSub: 'With Iced Matcha',
    inkPrimary: '#2d4131',
    inkMuted: '#4f6853',
    borderTint: 'rgba(79, 104, 83, 0.36)',
    bounceTint: 'rgba(248, 253, 246, 0.04)',
  },
];

export function getDefaultTemplateIndex(mode: FlavorMode): number {
  return mode === 'sweet' ? 0 : 2;
}

export function pickRandomTemplateIndex(currentIndex: number): number {
  const candidates = SHARE_TEMPLATES.map((_, idx) => idx).filter(
    (idx) => idx !== currentIndex,
  );
  return candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
}

const backdropCache: Record<number, Promise<HTMLImageElement> | undefined> = {};

function loadBackdrop(index: number): Promise<HTMLImageElement> {
  const safeIdx =
    index >= 0 && index < SHARE_TEMPLATES.length ? index : 0;
  return (
    backdropCache[safeIdx] ||
    (backdropCache[safeIdx] = loadImage(
      SHARE_TEMPLATES[safeIdx].backdropPath,
    ).catch((err: unknown) => {
      delete backdropCache[safeIdx];
      throw err;
    }))
  );
}

// 固定圆体：英文 Pop / 中文 Round（public/pantry/Pop.woff2、Round.woff2，
// @font-face 在 src/index.css 注册，build 时内嵌）。配方码与生成标识小字用系统 sans-serif。
const SHARE_FONT_FACES: Array<[string, string]> = [
  ['56px "Pop"', "Atelier d'Avoine"],
  ['26px "Pop"', 'With Iced Latte'],
  ['24px "Pop"', 'Recette Couches'],
  ['30px "Round"', '燕麦球工坊今日手作手记'],
  ['28px "Round"', '燕麦皮中层酱主夹心'],
  ['22px "Round"', '外皮中层夹心'],
];

async function waitForShareFonts(): Promise<void> {
  if (!document.fonts) return;
  await Promise.all(
    SHARE_FONT_FACES.map(([face, sample]) =>
      document.fonts.load(face, sample).catch(() => null),
    ),
  );
  await document.fonts.ready.catch(() => null);
}

function drawRule(
  c: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 1.2,
) {
  c.save();
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
  c.restore();
}

function drawIntegratedOatBall(
  c: CanvasRenderingContext2D,
  food: HTMLCanvasElement,
  bounceTint: string,
) {
  const cx = 563;
  const cy = 730;
  const width = 416;
  const scaleY = 0.99;
  const rotation = -0.018;
  const castShadowOffsetX = 15;
  const castShadowOffsetY = 17;
  const castShadowBlur = 20;

  const h = (width * food.height) / food.width;
  const drawH = h * scaleY;

  const pad = Math.ceil(Math.max(width, drawH) * 1.45);
  const rotMask = document.createElement('canvas');
  rotMask.width = pad;
  rotMask.height = pad;
  const rc = rotMask.getContext('2d')!;
  rc.translate(pad / 2, pad / 2);
  rc.rotate(rotation);
  rc.drawImage(food, -width / 2, -drawH / 2, width, drawH);
  rc.globalCompositeOperation = 'source-in';
  rc.fillStyle = '#251c18';
  rc.fillRect(-pad / 2, -pad / 2, pad, pad);

  const OFF = 4000;

  // Pass 1: subtle porcelain well grounding gradient
  c.save();
  c.translate(cx + castShadowOffsetX * 0.25, cy + castShadowOffsetY * 0.25);
  c.rotate(rotation);
  const wellGrad = c.createRadialGradient(
    0,
    4,
    width * 0.22,
    0,
    4,
    width * 0.54,
  );
  wellGrad.addColorStop(0, 'rgba(72, 62, 68, 0.12)');
  wellGrad.addColorStop(0.65, 'rgba(72, 62, 68, 0.12)');
  wellGrad.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = wellGrad;
  c.beginPath();
  c.ellipse(0, 4, width * 0.53, drawH * 0.51, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();

  // Pass 2: soft directional daylight cast shadow (offscreen silhouette technique)
  c.save();
  c.shadowColor = 'rgba(68, 56, 62, 0.22)';
  c.shadowBlur = castShadowBlur;
  c.shadowOffsetX = -OFF;
  c.shadowOffsetY = -OFF;
  c.drawImage(
    rotMask,
    OFF + cx + castShadowOffsetX - (pad * 1.01) / 2,
    OFF + cy + castShadowOffsetY - (pad * 0.99) / 2,
    pad * 1.01,
    pad * 0.99,
  );
  c.restore();

  // Pass 3: tight ambient contact occlusion under ball halves
  c.save();
  c.shadowColor = 'rgba(42, 34, 38, 0.38)';
  c.shadowBlur = 7;
  c.shadowOffsetX = -OFF;
  c.shadowOffsetY = -OFF;
  c.drawImage(
    rotMask,
    OFF + cx + castShadowOffsetX * 0.16 - (pad * 0.97) / 2,
    OFF + cy + 5 - (pad * 0.93) / 2,
    pad * 0.97,
    pad * 0.93,
  );
  c.restore();

  // Center crease shadow connecting left/right cut halves seamlessly on plate
  c.save();
  c.translate(cx, cy);
  c.rotate(rotation);
  const seamGrad = c.createRadialGradient(0, 0, 2, 0, 0, drawH * 0.34);
  seamGrad.addColorStop(0, 'rgba(42, 34, 18, 0.68)');
  seamGrad.addColorStop(0.75, 'rgba(42, 34, 18, 0.40)');
  seamGrad.addColorStop(1, 'rgba(42, 34, 18, 0)');
  c.fillStyle = seamGrad;
  c.beginPath();
  c.ellipse(0, 0, 9, drawH * 0.33, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();

  // Pass 4: subtle porcelain bounce light + perimeter wrap lighting
  const coupled = document.createElement('canvas');
  coupled.width = food.width;
  coupled.height = food.height;
  const fc = coupled.getContext('2d')!;
  fc.drawImage(food, 0, 0);

  fc.globalCompositeOperation = 'source-atop';
  fc.fillStyle = bounceTint;
  fc.fillRect(0, 0, coupled.width, coupled.height);

  const wrapGrad = fc.createRadialGradient(
    coupled.width / 2,
    coupled.height / 2,
    coupled.width * 0.3,
    coupled.width / 2,
    coupled.height / 2,
    coupled.width * 0.54,
  );
  wrapGrad.addColorStop(0, 'rgba(255,255,255,0)');
  wrapGrad.addColorStop(1, 'rgba(255, 255, 255, 0.10)');
  fc.fillStyle = wrapGrad;
  fc.fillRect(0, 0, coupled.width, coupled.height);

  c.save();
  c.translate(cx, cy);
  c.rotate(rotation);
  c.drawImage(coupled, -width / 2, -drawH / 2, width, drawH);
  c.restore();
}

function isLightSwatch(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;
  return luma > 215;
}

function drawUnifiedVellumSlip(
  c: CanvasRenderingContext2D,
  theme: ShareTemplate,
  selection: BallSelection,
  code: string,
) {
  const outer = INGREDIENT_MAP[selection.outer];
  const middle = INGREDIENT_MAP[selection.middle];
  const core = INGREDIENT_MAP[selection.core];

  const rows = [
    { layer: '外皮', name: outer?.shortName ?? '燕麦皮', color: outer?.color ?? '#D8C3A0' },
    { layer: '中层', name: middle?.shortName ?? '中层酱', color: middle?.color ?? '#FAF6EE' },
    { layer: '夹心', name: core?.shortName ?? '主夹心', color: core?.color ?? '#4C5A9E' },
  ];

  const x = 74;
  const y = 1118;
  const w = 412;
  const h = 234;

  c.save();
  c.shadowColor = 'rgba(54, 48, 56, 0.12)';
  c.shadowBlur = 18;
  c.shadowOffsetY = 6;
  c.fillStyle = 'rgba(255, 253, 254, 0.93)';
  c.fillRect(x, y, w, h);

  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.strokeStyle = theme.borderTint;
  c.lineWidth = 1.2;
  c.strokeRect(x + 6, y + 6, w - 12, h - 12);

  c.textAlign = 'left';
  c.fillStyle = theme.inkMuted;
  c.font = '24px "Pop", cursive';
  c.fillText('Recette · 3 Couches', x + 22, y + 34);

  c.textAlign = 'right';
  c.fillStyle = theme.inkPrimary;
  c.font = '20px sans-serif';
  c.fillText(`配方码 ${code}`, x + w - 22, y + 33);

  drawRule(c, x + 20, y + 46, x + w - 20, y + 46, theme.borderTint, 1);

  rows.forEach((row, idx) => {
    const ry = y + 76 + idx * 38;
    c.fillStyle = row.color;
    c.fillRect(x + 22, ry - 15, 28, 17);
    if (isLightSwatch(row.color)) {
      c.strokeStyle = '#c5bcb2';
      c.lineWidth = 1;
      c.strokeRect(x + 22, ry - 15, 28, 17);
    }

    c.textAlign = 'left';
    c.fillStyle = theme.inkMuted;
    c.font = '22px "Round", sans-serif';
    c.fillText(row.layer, x + 60, ry);

    c.fillStyle = theme.inkPrimary;
    c.font = '28px "Round", sans-serif';
    c.fillText(row.name, x + 116, ry);
  });

  drawRule(c, x + 20, y + h - 42, x + w - 20, y + h - 42, theme.borderTint, 1);

  c.textAlign = 'left';
  c.fillStyle = theme.inkPrimary;
  c.font = '22px "Round", sans-serif';
  c.fillText('燕麦球工坊', x + 22, y + h - 18);

  c.textAlign = 'right';
  c.fillStyle = theme.inkMuted;
  c.font = '18px sans-serif';
  c.fillText('AI 生成示意', x + w - 22, y + h - 18);

  c.restore();
}

export async function paintShareCard({
  mode,
  selection,
  code,
  templateIndex,
}: {
  mode: FlavorMode;
  selection: BallSelection;
  code: string;
  templateIndex: number;
}): Promise<string> {
  const safeIdx =
    templateIndex >= 0 && templateIndex < SHARE_TEMPLATES.length
      ? templateIndex
      : getDefaultTemplateIndex(mode);
  const theme = SHARE_TEMPLATES[safeIdx];

  const [bg, food] = await Promise.all([
    loadBackdrop(safeIdx),
    cut(selection, mode),
    waitForShareFonts(),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1440;
  const c = canvas.getContext('2d')!;
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = 'high';

  c.drawImage(bg, 0, 0, 1080, 1440);

  drawIntegratedOatBall(c, food, theme.bounceTint);

  // Top-right editorial masthead
  c.save();
  c.textAlign = 'center';
  c.shadowColor = 'rgba(255, 254, 254, 0.98)';
  c.shadowBlur = 16;

  c.fillStyle = theme.inkPrimary;
  c.font = '56px "Pop", cursive';
  c.fillText('Atelier d’Avoine', 706, 178);

  c.fillStyle = theme.inkPrimary;
  c.font = '30px "Round", sans-serif';
  c.fillText('燕麦球工坊   /   今日手作手记', 706, 232);

  drawRule(c, 530, 254, 882, 254, theme.borderTint, 1.3);

  c.fillStyle = theme.inkMuted;
  c.font = '26px "Pop", cursive';
  c.fillText(`N° ${code}   ·   ${theme.englishSub}`, 706, 290);
  c.restore();

  // Bottom-left frosted vellum 3-layer recipe slip (外皮 / 中层 / 夹心)
  drawUnifiedVellumSlip(c, theme, selection, code);

  return canvas.toDataURL('image/jpeg', 0.93);
}
