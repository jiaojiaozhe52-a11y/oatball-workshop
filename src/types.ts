export type FlavorMode = 'sweet' | 'savory';

export type LayerKey = 'outer' | 'middle' | 'core';

export type BallSize = 35 | 40 | 50;

export type MainView = 'make' | 'fridge' | 'menu';

export interface MacroPer100g {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

/**
 * 预留商业合作扩展接口（当前界面不对普通用户展示）：
 * 后续若接入品牌广告（例如在“中层”加入某品牌火腿肠/酸奶），
 * 只需在对应食材配置中填入 sponsored 字段即可，无需改动页面结构。
 */
export interface SponsoredSlotConfig {
  brandName: string;
  badgeText?: string;
  ctaUrl?: string;
}

export interface Ingredient {
  id: string;
  name: string;
  shortName: string;
  layer: LayerKey;
  mode: FlavorMode;
  note: string;
  /** 每 100g 干燕麦对应的推荐开水量（ml），仅外层燕麦皮使用 */
  waterRatio?: number;
  macros: MacroPer100g;
  color: string;
  secondaryColor: string;
  accentColor: string;
  isHighProtein?: boolean;
  isLowCal?: boolean;
  /** 未来商业合作预留字段 */
  sponsored?: SponsoredSlotConfig;
}

export interface BallSelection {
  outer: string;
  middle: string;
  core: string;
}

export interface MacroTotal {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface IngredientAmount {
  layer: LayerKey;
  layerLabel: string;
  ingredient: Ingredient;
  gramsPerBall: number;
  totalGrams: number;
}

export interface CuratedRecipe {
  id: string;
  title: string;
  subtitle: string;
  mode: FlavorMode;
  recommendedHours: number;
  recommendedOatGrams: BallSize;
  waterMl: number;
  selection: BallSelection;
  /** 内置棚拍实拍图路径，后续可按需替换为任意图片或接入实时生图接口 */
  image: string;
  story: string;
  isHighProtein?: boolean;
  isLowCal?: boolean;
}

export interface ChilledBall {
  id: string;
  name: string;
  mode: FlavorMode;
  selection: BallSelection;
  size: BallSize;
  count: number;
  remainingCount: number;
  createdAt: number;
  readyAt: number;
  chillHours: number;
  moodNote: string;
  image: string;
}

export interface TastingLog {
  id: string;
  name: string;
  mode: FlavorMode;
  selection: BallSelection;
  size: BallSize;
  kcal: number;
  protein: number;
  rating: number;
  note: string;
  image: string;
  enjoyedAt: number;
}
