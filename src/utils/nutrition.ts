import { BallSelection, BallSize, IngredientAmount, MacroTotal } from '../types';
import { INGREDIENT_MAP, LAYER_META } from '../data/ingredients';

/**
 * Real Xiaohongshu oat ball formula:
 * - Outer oat skin = 35g / 40g / 50g dry oats (+ boiling water ~1.15–1.3x to soften)
 * - Middle spread layer ≈ 45% of dry oat weight (e.g. ~18g for 40g oats)
 * - Core filling ≈ 65% of dry oat weight (e.g. ~26g for 40g oats, e.g. half banana / egg / ham+floss)
 */
export function calculateWaterMl(selection: BallSelection, oatGrams: BallSize): number {
  const outer = INGREDIENT_MAP[selection.outer];
  const ratio = outer?.waterRatio ?? 125;
  return Math.round((oatGrams * ratio) / 100 / 5) * 5;
}

export function calculateIngredientsAmount(
  selection: BallSelection,
  oatGrams: BallSize,
  count: number
): IngredientAmount[] {
  const gramMap = {
    outer: oatGrams,
    middle: Math.round(oatGrams * 0.45),
    core: Math.round(oatGrams * 0.65),
  };
  return LAYER_META.map((layer) => {
    const ingredient = INGREDIENT_MAP[selection[layer.key]];
    const gramsPerBall = gramMap[layer.key];
    return {
      layer: layer.key,
      layerLabel: layer.label,
      ingredient,
      gramsPerBall,
      totalGrams: gramsPerBall * count,
    };
  });
}

export function calculateFinishedWeight(oatGrams: BallSize, selection: BallSelection): number {
  const water = calculateWaterMl(selection, oatGrams);
  return oatGrams + water + Math.round(oatGrams * 0.45) + Math.round(oatGrams * 0.65);
}

export function calculateBallMacros(
  selection: BallSelection,
  oatGrams: BallSize
): MacroTotal {
  const amounts = calculateIngredientsAmount(selection, oatGrams, 1);
  const totals = amounts.reduce<MacroTotal>(
    (acc, item) => {
      if (!item.ingredient) return acc;
      const factor = item.gramsPerBall / 100;
      return {
        kcal: acc.kcal + item.ingredient.macros.kcal * factor,
        protein: acc.protein + item.ingredient.macros.protein * factor,
        carbs: acc.carbs + item.ingredient.macros.carbs * factor,
        fat: acc.fat + item.ingredient.macros.fat * factor,
        fiber: acc.fiber + item.ingredient.macros.fiber * factor,
      };
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  return {
    kcal: Math.round(totals.kcal),
    protein: Math.round(totals.protein * 10) / 10,
    carbs: Math.round(totals.carbs * 10) / 10,
    fat: Math.round(totals.fat * 10) / 10,
    fiber: Math.round(totals.fiber * 10) / 10,
  };
}

export function generateAutoName(selection: BallSelection): string {
  const outer = INGREDIENT_MAP[selection.outer]?.shortName ?? '';
  const mid = INGREDIENT_MAP[selection.middle]?.shortName ?? '';
  const core = INGREDIENT_MAP[selection.core]?.shortName ?? '';
  const cleanOuter = outer.replace(/燕麦|皮/g, '');
  const cleanMid = mid.replace(/酱|泥/g, '');
  const cleanCore = core.replace(/段|块/g, '');
  return `${cleanOuter}${cleanMid}${cleanCore}燕麦球`.slice(0, 12);
}

export function formatShoppingChecklist(
  name: string,
  selection: BallSelection,
  oatGrams: BallSize,
  count: number
): string {
  const macros = calculateBallMacros(selection, oatGrams);
  const waterMl = calculateWaterMl(selection, oatGrams);
  const amounts = calculateIngredientsAmount(selection, oatGrams, count);
  return [
    `燕麦球工坊 · ${name}`,
    `规格：干燕麦 ${oatGrams}g/颗 × ${count} 颗（单颗约 ${macros.kcal} kcal · 蛋白 ${macros.protein}g）`,
    '',
    ...amounts.map(
      (a) => `${a.layerLabel}｜${a.ingredient.name}：${a.totalGrams}g（每颗 ${a.gramsPerBall}g）`
    ),
    `开水｜每颗约 ${waterMl}ml（共 ${waterMl * count}ml，少量多次边加边拌，焖软 5 分钟）`,
    '',
    '做法：碗里铺保鲜膜 → 燕麦皮压成薄饼 → 中间抹酱 → 放上夹心 → 提四角收口捏紧，冷藏半小时或隔夜口感最佳。',
    '※ 注：克数与热量按常见食材均值粗略估算，仅作搭配参考，实际请以包装营养表与电子秤为准。',
  ].join('\n');
}

export function formatCountdown(remainingMs: number): string {
  if (remainingMs <= 0) return '00:00:00';
  const totalSeconds = Math.floor(remainingMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
