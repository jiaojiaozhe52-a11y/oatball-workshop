import { CuratedRecipe, FlavorMode } from '../types';
import { CURATED_RECIPES } from '../data/recipes';
import { calculateBallMacros } from '../utils/nutrition';
import { PearlGarland } from './PearlDecor';
import { RococoTileFrame } from './RococoReliefFrame';
import { CameoPhoto, SalonCard } from './SalonFrame';

interface MenuViewProps {
  mode: FlavorMode;
  onPickRecipe: (recipe: CuratedRecipe) => void;
}

export function MenuView({ mode, onPickRecipe }: MenuViewProps) {
  const sweetList = CURATED_RECIPES.filter((r) => r.mode === 'sweet');
  const savoryList = CURATED_RECIPES.filter((r) => r.mode === 'savory');
  const accentText = mode === 'sweet' ? 'text-[#723652]' : 'text-[#2D6E6B]';
  const tileRadius = 'rounded-[22px]';

  return (
    <SalonCard tone={mode} innerClassName="p-8 sm:p-14 space-y-10 animate-salon-in">
      <div className="text-center space-y-2.5 pt-2">
        <p className="text-xs sm:text-sm font-bold tracking-[0.06em] text-[#937684] leading-relaxed">
          今天这颗，我要吃个爽<span className="whitespace-nowrap inline-block">(≧∇≦)</span>
        </p>
        <h1
          className={`text-3xl sm:text-4xl font-bold ${accentText}`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          12 款燕麦球灵感
        </h1>
        <PearlGarland mode={mode} className="max-w-[200px] mx-auto pt-0.5" />
        <p className="text-xs sm:text-sm text-[#937684]">
          点一下就能改配方 · 营养值为估算
        </p>
      </div>

      <section className="space-y-5">
        <div className="pastel-divider">
          <h2
            className="text-lg font-bold text-[#C85586] shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            甜口经典 · 6 款
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sweetList.map((recipe) => {
            const macros = calculateBallMacros(recipe.selection, recipe.recommendedOatGrams);
            return (
              <button
                key={recipe.id}
                type="button"
                onClick={() => onPickRecipe(recipe)}
                className={`relative group text-center flex flex-col items-center gap-3 px-6 py-7 ${tileRadius} bg-[#FFF8FB] hover:bg-[#FCEFF5] border border-[#F2CADB] shadow-[0_6px_18px_rgba(204,122,158,0.1)] transition-all hover:-translate-y-0.5 overflow-hidden`}
              >
                <RococoTileFrame mode="sweet" />
                <div className="relative z-20 transition-transform duration-300 group-hover:scale-105">
                  <CameoPhoto src={recipe.image} alt={recipe.title} size="md" tone="sweet" />
                </div>
                <div className="relative z-20 space-y-1">
                  <div className="text-base font-bold text-[#4F3D47]">{recipe.title}</div>
                  <div className="text-xs font-bold text-[#C85586] tabular-nums">
                    燕麦 {recipe.recommendedOatGrams}g · 约 {macros.kcal} kcal
                  </div>
                  <p className="text-xs text-[#937684] leading-relaxed line-clamp-2 max-w-[205px]">
                    {recipe.story}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-5 pb-2">
        <div className="pastel-divider">
          <h2
            className="text-lg font-bold text-[#3C9E9A] shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            咸口人气 · 6 款
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {savoryList.map((recipe) => {
            const macros = calculateBallMacros(recipe.selection, recipe.recommendedOatGrams);
            return (
              <button
                key={recipe.id}
                type="button"
                onClick={() => onPickRecipe(recipe)}
                className={`relative group text-center flex flex-col items-center gap-3 px-6 py-7 ${tileRadius} bg-[#F5FCFC] hover:bg-[#E8F6F5] border border-[#B4E0DD] shadow-[0_6px_18px_rgba(84,168,164,0.1)] transition-all hover:-translate-y-0.5 overflow-hidden`}
              >
                <RococoTileFrame mode="savory" />
                <div className="relative z-20 transition-transform duration-300 group-hover:scale-105">
                  <CameoPhoto src={recipe.image} alt={recipe.title} size="md" tone="savory" />
                </div>
                <div className="relative z-20 space-y-1">
                  <div className="text-base font-bold text-[#4F3D47]">{recipe.title}</div>
                  <div className="text-xs font-bold text-[#3C9E9A] tabular-nums">
                    燕麦 {recipe.recommendedOatGrams}g · 蛋白约 {macros.protein}g
                  </div>
                  <p className="text-xs text-[#937684] leading-relaxed line-clamp-2 max-w-[205px]">
                    {recipe.story}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </SalonCard>
  );
}
