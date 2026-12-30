import matchaBlueberryImg from '../assets/images/oatball_cut_matcha_blueberry_1798546595850.jpg';
import matchaChocolateImg from '../assets/images/oatball_cut_matcha_chocolate_1798546597552.jpg';
import seaweedEggImg from '../assets/images/oatball_cut_seaweed_egg_1798546018128.jpg';

export type ProposalId =
  | 'stripe_pink'
  | 'gingham_pink'
  | 'cocoa_strawberry'
  | 'stripe_sage';

export type SampleRecipeId = '1213' | '1212' | '4222';

export interface SampleLayerRow {
  color: string;
  layer: string;
  name: string;
  border?: string;
}

export interface SampleRecipeSpec {
  id: SampleRecipeId;
  code: string;
  mode: 'sweet' | 'savory';
  label: string;
  shortDesc: string;
  defaultThemeId: ProposalId;
  image: string;
  shot: [number, number, number, string];
  rows: [SampleLayerRow, SampleLayerRow, SampleLayerRow];
}

export const SAMPLE_RECIPES: SampleRecipeSpec[] = [
  {
    id: '1213',
    code: '1213',
    mode: 'sweet',
    label: '1213 · 抹茶酸奶蓝莓（甜 · 默认匹配配色 1）',
    shortDesc: '抹茶燕麦 + 干噎酸奶 + 新鲜蓝莓',
    defaultThemeId: 'stripe_pink',
    image: matchaBlueberryImg,
    shot: [
      159,
      160,
      260,
      'M157 157 C156 102 164 68 108 69 C61 70 30 103 30 163 C30 222 61 251 109 251 C162 252 156 217 157 157Z',
    ],
    rows: [
      { color: '#7e9957', layer: '外皮', name: '抹茶燕麦' },
      { color: '#f7f4ee', layer: '中层', name: '干噎酸奶', border: '#c5bcb2' },
      { color: '#5c618c', layer: '夹心', name: '新鲜蓝莓' },
    ],
  },
  {
    id: '1212',
    code: '1212',
    mode: 'sweet',
    label: '1212 · 抹茶酸奶黑巧（甜 · 默认匹配配色 1）',
    shortDesc: '抹茶燕麦 + 干噎酸奶 + 流心黑巧',
    defaultThemeId: 'stripe_pink',
    image: matchaChocolateImg,
    shot: [
      159,
      158,
      226,
      'M159 157 Q160 78 116 81 C77 82 46 110 46 158 C46 204 77 235 117 235 Q161 236 159 157Z',
    ],
    rows: [
      { color: '#7e9957', layer: '外皮', name: '抹茶燕麦' },
      { color: '#f7f4ee', layer: '中层', name: '干噎酸奶', border: '#c5bcb2' },
      { color: '#4e2a1e', layer: '夹心', name: '流心黑巧' },
    ],
  },
  {
    id: '4222',
    code: '4222',
    mode: 'savory',
    label: '4222 · 海苔肉松溏心蛋（咸 · 默认匹配配色 3-A）',
    shortDesc: '海苔燕麦 + 酥脆肉松 + 溏心蛋',
    defaultThemeId: 'cocoa_strawberry',
    image: seaweedEggImg,
    shot: [
      159,
      161,
      291,
      'M157 166 C158 97 149 59 94 59 C44 60 13 99 13 161 C13 223 43 258 99 262 C153 265 156 231 157 166Z',
    ],
    rows: [
      { color: '#5b6c49', layer: '外皮', name: '海苔燕麦' },
      { color: '#c99145', layer: '中层', name: '酥脆肉松' },
      { color: '#f0a42a', layer: '夹心', name: '溏心蛋' },
    ],
  },
];

export interface ProposalTheme {
  id: ProposalId;
  codeLabel: string;
  title: string;
  subtitle: string;
  pitch: string;
  backdropPath: string;
  aspectNote: string;
  englishSub: string;
  inkPrimary: string;
  inkMuted: string;
  borderTint: string;
  bounceTint: string;
}

export const SHARE_PROPOSALS: ProposalTheme[] = [
  {
    id: 'stripe_pink',
    codeLabel: '配色 1 · 粉白细纹（已定稿 · 甜口默认）',
    title: '晨光粉纹 × 冰拿铁',
    subtitle: '粉白竖条纹 × 粉边白瓷盘 × 微侧冰拿铁 × 硫酸纸卡',
    pitch: '法式粉白竖纹桌布配微侧倾竖纹玻璃杯冰拿铁，甜口默认首选，温柔少女感。',
    backdropPath: './pantry/share_u1_stripe_pink.webp',
    aspectNote: '甜口默认首选 · 法式温柔感',
    englishSub: 'With Iced Latte',
    inkPrimary: '#4c313c',
    inkMuted: '#6f4e5b',
    borderTint: 'rgba(138, 92, 108, 0.34)',
    bounceTint: 'rgba(255, 250, 252, 0.04)',
  },
  {
    id: 'gingham_pink',
    codeLabel: '配色 2 · 纯白粉格（已定稿）',
    title: '宝宝粉格 × 冰抹茶拿铁',
    subtitle: '零偏黄白粉格 × 粉边白瓷盘 × 微侧冰抹茶拿铁',
    pitch: '纯白樱花粉格配微侧冰抹茶拿铁，粉绿撞色，小红书信息流非常吸睛。',
    backdropPath: './pantry/share_u2_gingham_pink.webp',
    aspectNote: '粉绿撞色 · 少女高点击款',
    englishSub: 'With Iced Matcha',
    inkPrimary: '#4e313d',
    inkMuted: '#73505e',
    borderTint: 'rgba(138, 92, 108, 0.36)',
    bounceTint: 'rgba(255, 250, 253, 0.04)',
  },
  {
    id: 'cocoa_strawberry',
    codeLabel: '配色 3-A · 浅焦糖奶咖竖纹（已定稿 · 咸口默认）',
    title: '烤饼干竖纹 × 冰草莓牛乳',
    subtitle: '浅焦糖白竖纹 × 深可可细边白瓷盘 × 微侧冰草莓牛乳',
    pitch: '浅焦糖白竖纹拉高字迹对比度，配粉白渐层冰草莓牛乳，暖食烘培诱惑感与咸甜通吃。',
    backdropPath: './pantry/share_u3a_cocoa_strawberry.webp',
    aspectNote: '咸口默认推荐 · 暖食撞莓果粉',
    englishSub: 'With Strawberry Milk',
    inkPrimary: '#2c1911',
    inkMuted: '#4e3123',
    borderTint: 'rgba(94, 59, 41, 0.42)',
    bounceTint: 'rgba(255, 250, 246, 0.04)',
  },
  {
    id: 'stripe_sage',
    codeLabel: '配色 4 · 鼠尾草奶绿（已定稿）',
    title: '鼠尾草细纹 × 深绿描边白瓷盘 × 冰抹茶',
    subtitle: '奶绿竖纹 × 同款法式白瓷盘（深绿细边） × 冰抹茶拿铁',
    pitch: '统一法式白瓷花边盘型，深鼠尾草绿细边清晰跳出奶绿竖纹，日杂植系清爽感。',
    backdropPath: './pantry/share_u4_stripe_sage.webp',
    aspectNote: '日杂植系感 · 清爽不挑味',
    englishSub: 'With Iced Matcha',
    inkPrimary: '#2d4131',
    inkMuted: '#4f6853',
    borderTint: 'rgba(79, 104, 83, 0.36)',
    bounceTint: 'rgba(248, 253, 246, 0.04)',
  },
];

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
}

const sampleFoodCache = new Map<SampleRecipeId, Promise<HTMLCanvasElement>>();

export function extractSampleOatBall(sampleId: SampleRecipeId): Promise<HTMLCanvasElement> {
  const spec = SAMPLE_RECIPES.find((r) => r.id === sampleId) ?? SAMPLE_RECIPES[0];
  const cached = sampleFoodCache.get(spec.id);
  if (cached) return cached;

  const task = loadImage(spec.image)
    .then((crust) => {
      const [cx, cy, span, edge] = spec.shot;
      const canvas = document.createElement('canvas');
      canvas.width = 780;
      canvas.height = 680;
      const c = canvas.getContext('2d')!;

      c.save();
      const seamGrad = c.createRadialGradient(390, 340, 4, 390, 340, 196);
      seamGrad.addColorStop(0, 'rgba(42, 34, 18, 0.72)');
      seamGrad.addColorStop(0.75, 'rgba(42, 34, 18, 0.45)');
      seamGrad.addColorStop(1, 'rgba(42, 34, 18, 0)');
      c.fillStyle = seamGrad;
      c.beginPath();
      c.ellipse(390, 340, 14, 195, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();

      c.save();
      c.translate(390, 340);
      c.scale(738 / span, 738 / span);

      for (const dir of [1, -1] as const) {
        c.save();
        c.scale(dir, 1);
        c.translate(-(cx - 0.5), -cy);

        const rim = new Path2D(edge);
        c.clip(rim);

        if (dir === -1) {
          c.save();
          c.translate(318, 0);
          c.scale(-1, 1);
          c.drawImage(crust, 0, 0, 318, 318);
          c.restore();
        } else {
          c.drawImage(crust, 0, 0, 318, 318);
        }

        c.strokeStyle = 'rgba(38, 30, 16, 0.30)';
        c.lineWidth = 3.5;
        c.stroke(rim);
        c.restore();
      }
      c.restore();

      return canvas;
    })
    .catch((err) => {
      sampleFoodCache.delete(spec.id);
      throw err;
    });

  sampleFoodCache.set(spec.id, task);
  return task;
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

  c.save();
  c.translate(cx + castShadowOffsetX * 0.25, cy + castShadowOffsetY * 0.25);
  c.rotate(rotation);
  const wellGrad = c.createRadialGradient(0, 4, width * 0.22, 0, 4, width * 0.54);
  wellGrad.addColorStop(0, 'rgba(72, 62, 68, 0.12)');
  wellGrad.addColorStop(0.65, 'rgba(72, 62, 68, 0.12)');
  wellGrad.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = wellGrad;
  c.beginPath();
  c.ellipse(0, 4, width * 0.53, drawH * 0.51, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();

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

function drawUnifiedVellumSlip(
  c: CanvasRenderingContext2D,
  theme: ProposalTheme,
  sample: SampleRecipeSpec,
) {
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
  c.font = 'italic 600 21px "ShareSerif", Georgia, serif';
  c.fillText('Recette · 3 Couches', x + 22, y + 34);

  c.textAlign = 'right';
  c.fillStyle = theme.inkPrimary;
  c.font = '600 19px "ShareSans", sans-serif';
  c.fillText(`配方码 ${sample.code}`, x + w - 22, y + 33);

  drawRule(c, x + 20, y + 46, x + w - 20, y + 46, theme.borderTint, 1);

  sample.rows.forEach((row, idx) => {
    const ry = y + 76 + idx * 38;
    c.fillStyle = row.color;
    c.fillRect(x + 22, ry - 15, 28, 17);
    if (row.border) {
      c.strokeStyle = row.border;
      c.lineWidth = 1;
      c.strokeRect(x + 22, ry - 15, 28, 17);
    }

    c.textAlign = 'left';
    c.fillStyle = theme.inkMuted;
    c.font = '500 20px "ShareSans", sans-serif';
    c.fillText(row.layer, x + 60, ry);

    c.fillStyle = theme.inkPrimary;
    c.font = '600 23px "SharePrint", serif';
    c.fillText(row.name, x + 116, ry);
  });

  drawRule(c, x + 20, y + h - 42, x + w - 20, y + h - 42, theme.borderTint, 1);

  c.textAlign = 'left';
  c.fillStyle = theme.inkPrimary;
  c.font = '600 19px "SharePrint", serif';
  c.fillText('燕麦球工坊', x + 22, y + h - 18);

  c.textAlign = 'right';
  c.fillStyle = theme.inkMuted;
  c.font = '400 17px "ShareSans", sans-serif';
  c.fillText('AI 生成示意', x + w - 22, y + h - 18);

  c.restore();
}

async function waitForProposalFonts() {
  if (!document.fonts) return;
  const faces = [
    '82px "Salon"',
    'italic 600 26px "ShareSerif"',
    'italic 600 21px "ShareSerif"',
    '600 25px "SharePrint"',
    '600 23px "SharePrint"',
    '600 19px "SharePrint"',
    '600 19px "ShareSans"',
    '500 20px "ShareSans"',
    '400 17px "ShareSans"',
  ];
  await Promise.all(faces.map((f) => document.fonts.load(f).catch(() => null)));
  await document.fonts.ready.catch(() => null);
}

async function renderUnifiedTemplate(
  food: HTMLCanvasElement,
  theme: ProposalTheme,
  sample: SampleRecipeSpec,
): Promise<string> {
  const bg = await loadImage(theme.backdropPath);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1440;
  const c = canvas.getContext('2d')!;
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = 'high';

  c.drawImage(bg, 0, 0, 1080, 1440);

  drawIntegratedOatBall(c, food, theme.bounceTint);

  // Unified top-right editorial masthead
  c.save();
  c.textAlign = 'center';
  c.shadowColor = 'rgba(255, 254, 254, 0.98)';
  c.shadowBlur = 16;

  c.fillStyle = theme.inkPrimary;
  c.font = '82px "Salon", cursive';
  c.fillText("Atelier d’Avoine", 706, 178);

  c.fillStyle = theme.inkPrimary;
  c.font = '600 25px "SharePrint", serif';
  c.fillText('燕麦球工坊   /   今日手作手记', 706, 232);

  drawRule(c, 530, 254, 882, 254, theme.borderTint, 1.3);

  c.fillStyle = theme.inkMuted;
  c.font = 'italic 600 26px "ShareSerif", Georgia, serif';
  c.fillText(`N° ${sample.code}   ·   ${theme.englishSub}`, 706, 290);
  c.restore();

  // Unified 2-A bottom-left vellum slip
  drawUnifiedVellumSlip(c, theme, sample);

  return canvas.toDataURL('image/jpeg', 0.93);
}

export async function renderAllShareProposals(
  sampleId: SampleRecipeId = '1213',
): Promise<Record<ProposalId, string>> {
  const sample = SAMPLE_RECIPES.find((r) => r.id === sampleId) ?? SAMPLE_RECIPES[0];
  const [food] = await Promise.all([extractSampleOatBall(sample.id), waitForProposalFonts()]);
  const entries = await Promise.all(
    SHARE_PROPOSALS.map(
      async (theme) => [theme.id, await renderUnifiedTemplate(food, theme, sample)] as const,
    ),
  );
  return Object.fromEntries(entries) as Record<ProposalId, string>;
}
