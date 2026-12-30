import { BallSelection, ChilledBall, CuratedRecipe, TastingLog } from '../types';

export const REAL_PHOTOS = {
  // Interactive surprise-ritual stages
  wholeRolled: '/src/assets/images/oatball_whole_rolled_1798538329290.jpg',
  wrappedParcel: '/src/assets/images/oatball_wrapped_parcel_1798538330831.jpg',
  // Studio-lit realistic halved cross-section photos (referenced from real oat-ball ratios)
  bananaSesame: '/src/assets/images/oatball_cut_banana_sesame_1798546012737.jpg',
  taroCheese: '/src/assets/images/oatball_cut_taro_cheese_1798546013378.jpg',
  matchaChocolate: '/src/assets/images/oatball_cut_matcha_chocolate_1798546597552.jpg',
  cocoaBanana: '/src/assets/images/oatball_cut_cocoa_banana_1798546015459.jpg',
  matchaBlueberry: '/src/assets/images/oatball_cut_matcha_blueberry_1798546595850.jpg',
  cocoaPumpkinBlueberry: '/src/assets/images/oatball_cut_cocoa_pumpkin_blueberry_1798547216917.jpg',
  sesameBanana: '/src/assets/images/oatball_cut_sesame_banana_1798546055001.jpg',
  tomatoHam: '/src/assets/images/oatball_cut_tomato_ham_1798546019047.jpg',
  spicyTomatoCheese: '/src/assets/images/oatball_cut_spicy_tomato_cheese_1798547219846.jpg',
  seaweedEgg: '/src/assets/images/oatball_cut_seaweed_egg_1798546018128.jpg',
  yolkCheese: '/src/assets/images/oatball_cut_yolk_cheese_1798546054008.jpg',
  sandwichBall: '/src/assets/images/oatball_cut_sandwich_ball_1798546086148.jpg',
  potatoEgg: '/src/assets/images/oatball_cut_potato_egg_1798546085971.jpg',
};

export const CURATED_RECIPES: CuratedRecipe[] = [
  // ========== 甜口经典 6 款 ==========
  {
    id: 'sweet_banana_sesame',
    title: '香蕉黑芝麻燕麦球',
    subtitle: '甜口经典 · 燕麦 40g',
    mode: 'sweet',
    recommendedHours: 8,
    recommendedOatGrams: 40,
    waterMl: 50,
    selection: {
      outer: 'oat_plain_sweet',
      middle: 'mid_sesame_sauce',
      core: 'core_banana',
    },
    image: REAL_PHOTOS.bananaSesame,
    story: '即食燕麦加热水焖软压平，抹上浓香黑芝麻酱再卷入香蕉段，天然清甜不腻口。',
  },
  {
    id: 'sweet_matcha_chocolate',
    title: '抹茶流心黑巧球',
    subtitle: '浓醇流心 · 燕麦 40g',
    mode: 'sweet',
    recommendedHours: 8,
    recommendedOatGrams: 40,
    waterMl: 50,
    selection: {
      outer: 'oat_matcha_skin',
      middle: 'mid_dry_yogurt',
      core: 'core_chocolate',
    },
    image: REAL_PHOTOS.matchaChocolate,
    story: '糯燕麦混抹茶粉焖软，包入无糖干噎酸奶与黑巧克力酱，切开瞬间浓醇流心超治愈。',
    isHighProtein: true,
  },
  {
    id: 'sweet_sesame_yogurt_banana',
    title: '黑芝麻酸奶香蕉球',
    subtitle: '扎实饱腹 · 燕麦 50g',
    mode: 'sweet',
    recommendedHours: 8,
    recommendedOatGrams: 50,
    waterMl: 60,
    selection: {
      outer: 'oat_sesame_skin',
      middle: 'mid_dry_yogurt',
      core: 'core_banana',
    },
    image: REAL_PHOTOS.sesameBanana,
    story: '黑芝麻粉 8g 揉进燕麦皮，内馅用干噎酸奶裹住香蕉，冷藏一夜饱腹感拉满。',
    isHighProtein: true,
  },
  {
    id: 'sweet_matcha_blueberry',
    title: '抹茶酸奶蓝莓球',
    subtitle: '爆汁果香 · 燕麦 50g',
    mode: 'sweet',
    recommendedHours: 6,
    recommendedOatGrams: 50,
    waterMl: 60,
    selection: {
      outer: 'oat_matcha_skin',
      middle: 'mid_dry_yogurt',
      core: 'core_blueberry',
    },
    image: REAL_PHOTOS.matchaBlueberry,
    story: '清爽抹茶皮包着无糖干噎酸奶与整颗新鲜蓝莓，切开果浆微染，酸甜爆汁。',
    isLowCal: true,
  },
  {
    id: 'sweet_cocoa_banana',
    title: '可可香蕉燕麦球',
    subtitle: '浓醇微苦 · 燕麦 35g',
    mode: 'sweet',
    recommendedHours: 8,
    recommendedOatGrams: 35,
    waterMl: 40,
    selection: {
      outer: 'oat_cocoa_skin',
      middle: 'mid_dry_yogurt',
      core: 'core_banana',
    },
    image: REAL_PHOTOS.cocoaBanana,
    story: '可可粉 2g 配奇亚籽 5g 做出微苦外壳，内藏希腊酸奶与软糯香蕉段。',
  },
  {
    id: 'sweet_taro_cheese',
    title: '芋泥奶酪燕麦球',
    subtitle: '流心芋泥 · 燕麦 40g',
    mode: 'sweet',
    recommendedHours: 8,
    recommendedOatGrams: 40,
    waterMl: 50,
    selection: {
      outer: 'oat_plain_sweet',
      middle: 'mid_taro_mash',
      core: 'core_cream_cheese',
    },
    image: REAL_PHOTOS.taroCheese,
    story: '原味燕麦皮包裹绵密芋泥和微咸奶油奶酪，咸甜交织、温柔治愈。',
    isLowCal: true,
  },

  // ========== 咸口人气 6 款 ==========
  {
    id: 'savory_tomato_ham',
    title: '番茄肉松火腿燕麦球',
    subtitle: '咸口人气 · 燕麦 35g',
    mode: 'savory',
    recommendedHours: 6,
    recommendedOatGrams: 35,
    waterMl: 40,
    selection: {
      outer: 'oat_savory_plain',
      middle: 'mid_ketchup',
      core: 'core_ham_floss',
    },
    image: REAL_PHOTOS.tomatoHam,
    story: '依次涂番茄酱、铺酥肉松、加火腿片收紧，像手握低卡咸口披萨饭团。',
    isHighProtein: true,
  },
  {
    id: 'savory_seaweed_egg',
    title: '海苔肉松溏心蛋球',
    subtitle: '金黄流心 · 燕麦 35g',
    mode: 'savory',
    recommendedHours: 6,
    recommendedOatGrams: 35,
    waterMl: 40,
    selection: {
      outer: 'oat_seaweed_skin',
      middle: 'mid_pork_floss_bed',
      core: 'core_soft_egg',
    },
    image: REAL_PHOTOS.seaweedEgg,
    story: '海苔碎拌进燕麦皮，包入整颗溏心蛋和肉松，切开金黄流心超满足。',
    isHighProtein: true,
  },
  {
    id: 'savory_yolk_cheese',
    title: '咸蛋黄肉松芝士球',
    subtitle: '起沙咸香 · 燕麦 35g',
    mode: 'savory',
    recommendedHours: 8,
    recommendedOatGrams: 35,
    waterMl: 40,
    selection: {
      outer: 'oat_yolk_skin',
      middle: 'mid_pork_floss_bed',
      core: 'core_salted_yolk_cheese',
    },
    image: REAL_PHOTOS.yolkCheese,
    story: '咸蛋黄粉 5g 揉皮，内里是肉松、咸蛋黄与半片芝士，沙感香浓。',
    isHighProtein: true,
  },
  {
    id: 'savory_spicy_tomato_cheese',
    title: '番茄辣松奶酪球',
    subtitle: '微辣开胃 · 燕麦 35g',
    mode: 'savory',
    recommendedHours: 6,
    recommendedOatGrams: 35,
    waterMl: 40,
    selection: {
      outer: 'oat_tomato_floss_skin',
      middle: 'mid_cheese_spread',
      core: 'core_ham_floss',
    },
    image: REAL_PHOTOS.spicyTomatoCheese,
    story: '番茄辣松 5g 定风味，配 15g 奶酪与肉松，微辣咸香唤醒早晨。',
    isHighProtein: true,
  },
  {
    id: 'savory_sandwich_ball',
    title: '鸡蛋火腿生菜燕麦球',
    subtitle: '三明治版 · 燕麦 40g',
    mode: 'savory',
    recommendedHours: 6,
    recommendedOatGrams: 40,
    waterMl: 50,
    selection: {
      outer: 'oat_savory_plain',
      middle: 'mid_potato_salad',
      core: 'core_sandwich_mix',
    },
    image: REAL_PHOTOS.sandwichBall,
    story: '把经典三明治馅直接塞进糯燕麦皮里，清爽脆生菜配上鸡蛋火腿。',
    isLowCal: true,
    isHighProtein: true,
  },
  {
    id: 'savory_potato_salad',
    title: '土豆泥沙拉燕麦球',
    subtitle: '温柔顶饿 · 燕麦 40g',
    mode: 'savory',
    recommendedHours: 8,
    recommendedOatGrams: 40,
    waterMl: 50,
    selection: {
      outer: 'oat_savory_plain',
      middle: 'mid_potato_salad',
      core: 'core_soft_egg',
    },
    image: REAL_PHOTOS.potatoEgg,
    story: '用绵软土豆泥替代高热量沙拉酱，裹住一颗鸡蛋，温柔又顶饿。',
    isLowCal: true,
  },
];

export interface CutPhotoEntry {
  image: string;
  mode: 'sweet' | 'savory';
  selection: BallSelection;
  label: string;
}

export interface CutPhotoMatch {
  image: string;
  label: string;
  isExact: boolean;
  matchedCount: number;
  mismatchedLayers: string[];
}

export const PHOTO_CATALOG: CutPhotoEntry[] = [
  ...CURATED_RECIPES.map((r) => ({
    image: r.image,
    mode: r.mode,
    selection: r.selection,
    label: r.title,
  })),
  {
    image: REAL_PHOTOS.cocoaPumpkinBlueberry,
    mode: 'sweet',
    selection: {
      outer: 'oat_cocoa_skin',
      middle: 'mid_pumpkin_mash',
      core: 'core_blueberry',
    },
    label: '可可南瓜蓝莓燕麦球',
  },
];

/**
 * Honest layer-weighted studio photo matcher:
 * - Returns isExact: true ONLY when outer + middle + core all match 3/3.
 * - Heavily weights middle & core visually so pumpkin/sauce/filling colors stay faithful.
 */
export function matchCutPhoto(selection: BallSelection, mode: 'sweet' | 'savory'): CutPhotoMatch {
  const candidates = PHOTO_CATALOG.filter((entry) => entry.mode === mode);
  let best = candidates[0];
  let bestScore = -1;

  for (const entry of candidates) {
    const outerHit = entry.selection.outer === selection.outer ? 1 : 0;
    const midHit = entry.selection.middle === selection.middle ? 1 : 0;
    const coreHit = entry.selection.core === selection.core ? 1 : 0;
    const score = outerHit * 3 + midHit * 5 + coreHit * 4;
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  const mismatchedLayers: string[] = [];
  if (best.selection.outer !== selection.outer) mismatchedLayers.push('燕麦皮');
  if (best.selection.middle !== selection.middle) mismatchedLayers.push('中层酱');
  if (best.selection.core !== selection.core) mismatchedLayers.push('主夹心');

  return {
    image: best.image,
    label: best.label,
    isExact: mismatchedLayers.length === 0,
    matchedCount: 3 - mismatchedLayers.length,
    mismatchedLayers,
  };
}

export function resolveRealPhoto(selection: BallSelection, mode: 'sweet' | 'savory'): string {
  return matchCutPhoto(selection, mode).image;
}

export function createStarterFridgeBalls(): ChilledBall[] {
  const now = Date.now();
  return [
    {
      id: 'starter_ready_1',
      name: '香蕉黑芝麻燕麦球',
      mode: 'sweet',
      selection: {
        outer: 'oat_plain_sweet',
        middle: 'mid_sesame_sauce',
        core: 'core_banana',
      },
      size: 40,
      count: 2,
      remainingCount: 2,
      createdAt: now - 9.2 * 3600 * 1000,
      readyAt: now - 1.2 * 3600 * 1000,
      chillHours: 8,
      moodNote: '已冷藏定型，点击「立即切开」看横截面',
      image: REAL_PHOTOS.bananaSesame,
    },
    {
      id: 'starter_chilling_2',
      name: '番茄肉松火腿燕麦球',
      mode: 'savory',
      selection: {
        outer: 'oat_savory_plain',
        middle: 'mid_ketchup',
        core: 'core_ham_floss',
      },
      size: 35,
      count: 2,
      remainingCount: 2,
      createdAt: now - 3.2 * 3600 * 1000,
      readyAt: now + 4.8 * 3600 * 1000,
      chillHours: 8,
      moodNote: '配杯热豆浆，慢慢吃',
      image: REAL_PHOTOS.tomatoHam,
    },
  ];
}

export function createStarterTastingLogs(): TastingLog[] {
  const now = Date.now();
  return [
    {
      id: 'log_seed_1',
      name: '抹茶流心黑巧球',
      mode: 'sweet',
      selection: {
        outer: 'oat_matcha_skin',
        middle: 'mid_dry_yogurt',
        core: 'core_chocolate',
      },
      size: 40,
      kcal: 198,
      protein: 8.6,
      rating: 5,
      note: '切开瞬间巧克力浓醇流心，配黑咖啡满分！',
      image: REAL_PHOTOS.matchaChocolate,
      enjoyedAt: now - 26 * 3600 * 1000,
    },
  ];
}
