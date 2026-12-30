import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Copy,
  RotateCcw,
  Scissors,
  Shuffle,
  Snowflake,
  X,
} from 'lucide-react';
import {
  BallSelection,
  BallSize,
  CuratedRecipe,
  FlavorMode,
  LayerKey,
} from '../types';
import {
  getIngredientsByLayer,
  INGREDIENT_MAP,
  LAYER_META,
} from '../data/ingredients';
import { CURATED_RECIPES, matchCutPhoto, REAL_PHOTOS } from '../data/recipes';
import {
  calculateBallMacros,
  calculateIngredientsAmount,
  calculateWaterMl,
  formatShoppingChecklist,
  generateAutoName,
} from '../utils/nutrition';
import { ExplodedStack3D } from './ExplodedStack3D';
import { MiniIngredientArt } from './FlatIllustratedBall';
import { PastelStar } from './PixelSwirlDecor';
import { PlatePhase, PlateStage, StageViewMode } from './PlateStage';
import { PearlGarland } from './RibbonBow';
import { CameoPhoto, SalonCard } from './SalonFrame';

interface MakeViewProps {
  mode: FlavorMode;
  onModeChange: (mode: FlavorMode) => void;
  selection: BallSelection;
  onSelectionChange: (selection: BallSelection) => void;
  size: BallSize;
  onSizeChange: (size: BallSize) => void;
  count: number;
  onCountChange: (count: number) => void;
  onApplyPreset: (recipe: CuratedRecipe) => void;
  onAddToFridge: (payload: {
    name: string;
    chillHours: number;
    moodNote: string;
    image: string;
  }) => void;
  onNotify: (msg: string) => void;
}

const OAT_GRAM_SIZES: BallSize[] = [35, 40, 50];
const CHILL_CHOICES = [6, 8, 12];

export function MakeView({
  mode,
  onModeChange,
  selection,
  onSelectionChange,
  size,
  onSizeChange,
  count,
  onCountChange,
  onApplyPreset,
  onAddToFridge,
  onNotify,
}: MakeViewProps) {
  const [activeLayer, setActiveLayer] = useState<LayerKey>('outer');
  const [phase, setPhase] = useState<PlatePhase>('flat');
  const [stageMode, setStageMode] = useState<StageViewMode>('3d');
  const [layerVersions, setLayerVersions] = useState<Record<LayerKey, number>>({
    outer: 0,
    middle: 0,
    core: 0,
  });
  const [statusHint, setStatusHint] = useState('3D分层已展开，可切换平面盘');
  const [showPrepModal, setShowPrepModal] = useState(false);
  const [showChillModal, setShowChillModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [batchName, setBatchName] = useState('');
  const [chillHours, setChillHours] = useState(8);
  const [moodNote, setMoodNote] = useState('');

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const isSweet = mode === 'sweet';
  const accentText = isSweet ? 'text-[#723652]' : 'text-[#2D6E6B]';
  const softBg = isSweet ? 'bg-[#FFF3F8]/90' : 'bg-[#EEF9F8]/90';
  const softBorder = isSweet ? 'border-[#F5C5D9]' : 'border-[#AEE2DF]';
  const activeTabBg = isSweet
    ? 'bg-[#FFF3F8] border-[#E676A2]'
    : 'bg-[#EEF9F8] border-[#4AB3AE]';
  const primaryBtn = isSweet ? 'btn-pastel-pink' : 'btn-pastel-mint';
  const leaderClass = isSweet ? 'dotted-leader' : 'dotted-leader-mint';
  const activeChipBg = isSweet
    ? 'bg-[#E676A2] text-white border-[#E676A2]'
    : 'bg-[#4AB3AE] text-white border-[#4AB3AE]';

  const macros = useMemo(() => calculateBallMacros(selection, size), [selection, size]);
  const waterMl = useMemo(() => calculateWaterMl(selection, size), [selection, size]);
  const amounts = useMemo(
    () => calculateIngredientsAmount(selection, size, count),
    [selection, size, count]
  );

  const matchedPresetIndex = useMemo(() => {
    return CURATED_RECIPES.findIndex(
      (r) =>
        r.selection.outer === selection.outer &&
        r.selection.middle === selection.middle &&
        r.selection.core === selection.core
    );
  }, [selection]);

  const matchedPreset = matchedPresetIndex >= 0 ? CURATED_RECIPES[matchedPresetIndex] : null;
  const displayName = matchedPreset ? matchedPreset.title : generateAutoName(selection);
  const photoMatch = useMemo(
    () => matchCutPhoto(selection, mode),
    [selection, mode]
  );
  const realPhoto = photoMatch.image;

  const layerOptions = useMemo(
    () => getIngredientsByLayer(activeLayer, mode),
    [activeLayer, mode]
  );

  const outerItem = INGREDIENT_MAP[selection.outer];
  const middleItem = INGREDIENT_MAP[selection.middle];
  const coreItem = INGREDIENT_MAP[selection.core];

  const isAnimating =
    phase === 'gathering' || phase === 'wrapping' || phase === 'slicing';

  const resetToFlat = (hint?: string) => {
    clearTimers();
    setPhase('flat');
    if (hint) setStatusHint(hint);
  };

  const handleSelectIngredient = (layer: LayerKey, id: string) => {
    const item = INGREDIENT_MAP[id];
    onSelectionChange({ ...selection, [layer]: id });
    setLayerVersions((prev) => ({ ...prev, [layer]: prev[layer] + 1 }));
    resetToFlat(`已换上「${item?.shortName}」`);
  };

  const handleCarouselStep = (delta: number) => {
    const base = matchedPresetIndex >= 0 ? matchedPresetIndex : 0;
    const nextIdx = (base + delta + CURATED_RECIPES.length) % CURATED_RECIPES.length;
    const target = CURATED_RECIPES[nextIdx];
    onApplyPreset(target);
    setLayerVersions((prev) => ({
      outer: prev.outer + 1,
      middle: prev.middle + 1,
      core: prev.core + 1,
    }));
    resetToFlat('三层已摊在盘上');
  };

  const handleModeSwitch = (nextMode: FlavorMode) => {
    if (nextMode === mode) return;
    onModeChange(nextMode);
    setLayerVersions((prev) => ({
      outer: prev.outer + 1,
      middle: prev.middle + 1,
      core: prev.core + 1,
    }));
    resetToFlat(nextMode === 'sweet' ? '甜口 · 粉白条纹' : '咸口 · 薄荷条纹');
  };

  const handleRandomize = () => {
    const next: BallSelection = { ...selection };
    (['outer', 'middle', 'core'] as LayerKey[]).forEach((k) => {
      const list = getIngredientsByLayer(k, mode);
      const pool = list.length > 1 ? list.filter((i) => i.id !== selection[k]) : list;
      next[k] = pool[Math.floor(Math.random() * pool.length)].id;
    });
    onSelectionChange(next);
    setLayerVersions((prev) => ({
      outer: prev.outer + 1,
      middle: prev.middle + 1,
      core: prev.core + 1,
    }));
    resetToFlat('已随机换好三层');
    onNotify('已换上一组新搭配');
  };

  const handleSliceSequence = () => {
    if (isAnimating) return;
    clearTimers();

    setPhase('gathering');
    setStatusHint('收拢成球中…');

    const t1 = window.setTimeout(() => {
      setPhase('wrapping');
      setStatusHint('保鲜膜拧紧搓圆中…');
    }, 420);

    const t2 = window.setTimeout(() => {
      setPhase('slicing');
      setStatusHint('天使玫瑰刀切开中…');
    }, 1160);

    const t3 = window.setTimeout(() => {
      setPhase('revealed');
      setStatusHint(photoMatch.isExact ? '同款实拍切面' : '精确配色切面（可切相近实拍）');
    }, 2280);

    timersRef.current = [t1, t2, t3];
  };

  const handleCopyChecklist = async () => {
    const text = formatShoppingChecklist(displayName, selection, size, count);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onNotify('清单已复制');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('复制失败，请手动选中');
    }
  };

  const openChillModal = () => {
    setBatchName(displayName);
    setChillHours(matchedPreset?.recommendedHours ?? 8);
    setMoodNote(isSweet ? '切开配杯冰美式慢慢吃' : '咸口这一颗，好好犒劳自己');
    setShowChillModal(true);
  };

  const confirmChill = () => {
    onAddToFridge({
      name: batchName.trim() || displayName,
      chillHours,
      moodNote: moodNote.trim(),
      image: realPhoto,
    });
    setShowChillModal(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-salon-in">
      <SalonCard
        tone={mode}
        className="lg:col-span-6"
        innerClassName="p-7 sm:p-10 flex flex-col justify-between gap-4"
      >
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleCarouselStep(-1)}
              className={`w-9 h-9 rounded-full bg-white/95 border ${softBorder} ${accentText} ${isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'} flex items-center justify-center transition-transform active:scale-95 shrink-0`}
              aria-label="上一款配方"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="text-center min-w-0 px-1">
              <h1
                className={`text-xl sm:text-2xl font-bold tracking-tight ${accentText} leading-snug truncate`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {displayName}
              </h1>
              <p className="text-xs text-[#937684] truncate mt-0.5">{statusHint}</p>
            </div>

            <button
              type="button"
              onClick={() => handleCarouselStep(1)}
              className={`w-9 h-9 rounded-full bg-white/95 border ${softBorder} ${accentText} ${isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'} flex items-center justify-center transition-transform active:scale-95 shrink-0`}
              aria-label="下一款配方"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <PlateStage
            phase={phase}
            stageMode={stageMode}
            onStageModeChange={(next) => {
              setStageMode(next);
              setStatusHint(next === '3d' ? '3D分层已展开，可切换平面盘' : '三层已摊在盘上');
            }}
            mode={mode}
            oatGrams={size}
            outerItem={outerItem}
            middleItem={middleItem}
            coreItem={coreItem}
            photoMatch={photoMatch}
            displayName={displayName}
            layerVersions={layerVersions}
            activeLayer={activeLayer}
            onTapLayer={(layer) => {
              setActiveLayer(layer);
              if (phase === 'revealed') {
                resetToFlat(stageMode === '3d' ? '3D分层已展开' : '已重新摊平在盘上');
              }
            }}
          />

          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs text-[#4F3D47]">
            {LAYER_META.map((layer) => {
              const item = INGREDIENT_MAP[selection[layer.key]];
              const isHighlighted = activeLayer === layer.key && phase === 'flat';
              return (
                <button
                  key={`${layer.key}-${layerVersions[layer.key]}`}
                  type="button"
                  onClick={() => {
                    setActiveLayer(layer.key);
                    if (phase === 'revealed') resetToFlat();
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-colors ${
                    isHighlighted
                      ? `${softBg} ${accentText} border ${softBorder}`
                      : 'hover:bg-white/90 border border-transparent'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: item?.color }}
                    aria-hidden="true"
                  />
                  <span className="font-semibold">{item?.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {phase === 'revealed' && (
          <div className={`rounded-2xl ${softBg} border ${softBorder} px-4 py-3 space-y-1.5 text-xs sm:text-[13px] animate-salon-in`}>
            <div className="flex items-baseline">
              <span className="text-[#937684]">干燕麦 + 开水</span>
              <span className={leaderClass} aria-hidden="true" />
              <span className="font-bold tabular-nums text-[#4F3D47]">
                约 {size}g + {waterMl}ml
              </span>
            </div>
            <div className="flex items-baseline">
              <span className="text-[#937684]">热量 / 蛋白质</span>
              <span className={leaderClass} aria-hidden="true" />
              <span className="font-bold tabular-nums text-[#4F3D47]">
                约 {macros.kcal} kcal · {macros.protein}g
              </span>
            </div>
            <p className="text-[11px] text-[#937684] leading-snug pt-1">
              {photoMatch.isExact
                ? '※ 克重与热量为均值粗略估算，切面为同款口味实拍参考图，实际请以包装标注与称重为准。'
                : `※ 该混搭暂未单独拍实拍图，已为你展示精确配色切面；右上角「相近实拍」对应 ${photoMatch.label}（${photoMatch.mismatchedLayers.join('、')}略有不同）。`}
            </p>
          </div>
        )}

        {/* EXACTLY TWO CLEAN ACTION BUTTONS */}
        <div className="space-y-1.5 pt-1">
          <div className="grid grid-cols-2 gap-3">
            {phase === 'revealed' ? (
              <>
                <button
                  type="button"
                  onClick={() => resetToFlat('已摊回盘上')}
                  className={`h-12 px-4 rounded-full bg-white ${isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'} border-2 ${softBorder} ${accentText} text-sm font-bold flex items-center justify-center gap-1.5 transition-colors`}
                >
                  <RotateCcw className="w-4 h-4" />
                  重新摊平
                </button>
                <button
                  type="button"
                  onClick={openChillModal}
                  className={`h-12 px-4 rounded-full ${primaryBtn} text-white text-sm font-bold flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98]`}
                >
                  <Snowflake className="w-4 h-4" />
                  存入冰箱
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setShowPrepModal(true)}
                  className={`h-12 px-4 rounded-full bg-white ${isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'} border-2 ${softBorder} ${accentText} text-sm font-bold flex items-center justify-center gap-1.5 transition-colors`}
                >
                  <ClipboardList className="w-4 h-4" />
                  制作食材
                </button>
                <button
                  type="button"
                  onClick={handleSliceSequence}
                  disabled={isAnimating}
                  className={`h-12 px-3 rounded-full ${primaryBtn} text-white text-sm font-bold flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] disabled:opacity-75`}
                >
                  <Scissors className="w-4 h-4 shrink-0" />
                  <span>{isAnimating ? '切开中…' : '立即切开'}</span>
                  {!isAnimating && (
                    <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-white/25 text-[10px] font-bold leading-none whitespace-nowrap">
                      写实版
                    </span>
                  )}
                </button>
              </>
            )}
          </div>
          {phase !== 'revealed' && (
            <p className="text-right text-[11px] text-[#937684] pr-1">
              点击立即切开，自动包膜并看真实切面
            </p>
          )}
        </div>
      </SalonCard>

      {/* Right Panel: Light, Visual, Decluttered */}
      <SalonCard
        tone={mode}
        className="lg:col-span-6"
        innerClassName="p-7 sm:p-10 flex flex-col justify-between gap-4"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div
              className={`inline-flex p-1 rounded-full ${softBg} border ${softBorder}`}
              role="tablist"
              aria-label="口味模式"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isSweet}
                onClick={() => handleModeSwitch('sweet')}
                className={`px-5 py-1.5 text-sm font-bold rounded-full transition-all whitespace-nowrap shrink-0 ${
                  isSweet
                    ? 'btn-pastel-pink text-white'
                    : 'text-[#937684] hover:text-[#4F3D47]'
                }`}
              >
                甜口
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isSweet}
                onClick={() => handleModeSwitch('savory')}
                className={`px-5 py-1.5 text-sm font-bold rounded-full transition-all whitespace-nowrap shrink-0 ${
                  !isSweet
                    ? 'btn-pastel-mint text-white'
                    : 'text-[#937684] hover:text-[#4F3D47]'
                }`}
              >
                咸口
              </button>
            </div>

            <button
              type="button"
              onClick={handleRandomize}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white ${isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'} border ${softBorder} text-xs font-bold ${accentText} transition-colors whitespace-nowrap shrink-0`}
            >
              <Shuffle className="w-3.5 h-3.5" />
              随机搭
            </button>
          </div>

          <div className="space-y-2.5">
            <PearlGarland mode={mode} className="py-0.5" />
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <div className="flex items-center gap-1.5 shrink-0">
                <PastelStar color={isSweet ? '#F5A5C6' : '#8AD6D2'} size={14} />
                <h2
                  className={`text-sm font-bold ${accentText} whitespace-nowrap`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  选三层食材
                </h2>
              </div>
              <span className="text-[11px] text-[#937684] leading-snug text-left sm:text-right">
                今天这颗，我要吃个爽<span className="whitespace-nowrap inline-block">(≧∇≦)</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {LAYER_META.map((layer) => {
                const chosen = INGREDIENT_MAP[selection[layer.key]];
                const isActive = activeLayer === layer.key;
                return (
                  <button
                    key={layer.key}
                    type="button"
                    onClick={() => setActiveLayer(layer.key)}
                    className={`text-left px-3 py-2.5 rounded-2xl border-2 transition-all ${
                      isActive
                        ? activeTabBg
                        : `bg-white/90 ${softBorder} hover:bg-white`
                    }`}
                  >
                    <div className="text-[11px] font-semibold text-[#937684] tabular-nums">
                      {layer.step} {layer.label}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#4F3D47] truncate">
                      {chosen?.shortName}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual-first compact ingredient tiles (minimal words!) */}
          <div className="grid grid-cols-2 gap-2.5">
            {layerOptions.map((item) => {
              const selected = selection[activeLayer] === item.id;
              const grams =
                activeLayer === 'outer'
                  ? size
                  : activeLayer === 'middle'
                  ? Math.round(size * 0.45)
                  : Math.round(size * 0.65);
              const itemKcal = Math.round((item.macros.kcal * grams) / 100);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectIngredient(activeLayer, item.id)}
                  className={`text-left px-3 py-3 rounded-2xl border-2 transition-all flex items-center gap-2.5 min-h-[66px] ${
                    selected
                      ? activeTabBg
                      : `bg-white/90 ${softBorder} ${isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'}`
                  }`}
                >
                  <MiniIngredientArt item={item} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-bold text-[#4F3D47] truncate">
                        {item.shortName}
                      </span>
                      {selected && (
                        <Check className={`w-3.5 h-3.5 shrink-0 ${accentText}`} strokeWidth={2.5} />
                      )}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#937684] tabular-nums">
                      约 {grams}g · {itemKcal} kcal
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`pt-4 border-t ${softBorder} flex flex-wrap items-center justify-between gap-3`}>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-[#937684] mr-0.5">燕麦</span>
            {OAT_GRAM_SIZES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onSizeChange(s)}
                className={`h-8 px-3 rounded-full text-xs font-bold tabular-nums border transition-colors ${
                  size === s
                    ? activeChipBg
                    : `bg-white text-[#4F3D47] ${softBorder}`
                }`}
              >
                {s}g
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-[#937684]">数量</span>
            <div className={`inline-flex items-center gap-0.5 px-1 h-8 rounded-full ${softBg} border ${softBorder}`}>
              <button
                type="button"
                onClick={() => onCountChange(Math.max(1, count - 1))}
                className={`w-6 h-6 rounded-full hover:bg-white text-sm font-bold ${accentText}`}
                aria-label="减少颗数"
              >
                −
              </button>
              <span className="w-6 text-center text-xs font-bold tabular-nums text-[#4F3D47]">
                {count}
              </span>
              <button
                type="button"
                onClick={() => onCountChange(Math.min(12, count + 1))}
                className={`w-6 h-6 rounded-full hover:bg-white text-sm font-bold ${accentText}`}
                aria-label="增加颗数"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </SalonCard>

      {/* Ingredient Prep Modal */}
      {showPrepModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#5A3F4C]/35 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="制作食材与克重清单"
        >
          <div className={`w-full sm:max-w-md max-h-[90vh] overflow-y-auto no-scrollbar bg-white rounded-t-[28px] sm:rounded-[28px] border-2 ${softBorder} p-6 space-y-4 shadow-[0_20px_50px_rgba(120,76,98,0.22)] animate-salon-in`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  className={`text-xl font-bold ${accentText}`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  制作食材清单
                </h3>
                <p className="text-xs text-[#937684] mt-0.5">
                  {displayName} · 燕麦 {size}g × {count} 颗（约 {macros.kcal * count} kcal）
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPrepModal(false)}
                className={`w-8 h-8 rounded-full ${softBg} border ${softBorder} ${accentText} flex items-center justify-center`}
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className={`rounded-2xl ${softBg} border ${softBorder} px-2 py-2`}>
              <ExplodedStack3D
                mode={mode}
                outerItem={outerItem}
                middleItem={middleItem}
                coreItem={coreItem}
                oatGrams={size}
                compact
              />
            </div>

            <div className={`rounded-2xl ${softBg} border ${softBorder} p-4 space-y-3`}>
              {amounts.map((row) => (
                <div key={row.layer} className="flex items-baseline text-sm text-[#4F3D47]">
                  <span
                    className="w-2.5 h-2.5 rounded-full mr-2 shrink-0 translate-y-[-1px] inline-block"
                    style={{ backgroundColor: row.ingredient.color }}
                    aria-hidden="true"
                  />
                  <span className="font-semibold">
                    {row.layerLabel} · {row.ingredient.name}
                  </span>
                  <span className={leaderClass} aria-hidden="true" />
                  <span className="font-bold tabular-nums shrink-0">约 {row.totalGrams}g</span>
                </div>
              ))}
              <div className={`flex items-baseline text-sm pt-2 border-t ${softBorder}`}>
                <span className={`font-semibold ${accentText}`}>冲泡开水（焖 5 分钟）</span>
                <span className={leaderClass} aria-hidden="true" />
                <span className={`font-bold tabular-nums shrink-0 ${accentText}`}>
                  约 {waterMl * count}ml
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#937684] leading-relaxed bg-[#FAF7F9] rounded-xl px-3 py-2 border border-[#EEE2E8]">
              ※ 说明：以上克重与热量按常见食材均值粗略估算，仅作搭配参考，实际营养请以包装标注与电子秤为准，不构成饮食或医疗建议。
            </p>

            <button
              type="button"
              onClick={handleCopyChecklist}
              className={`w-full h-12 rounded-full ${primaryBtn} text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? '已复制清单' : '一键复制食材清单'}
            </button>
          </div>
        </div>
      )}

      {/* Save To Fridge Modal */}
      {showChillModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#5A3F4C]/35 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="存入冰箱冷藏"
        >
          <div className={`w-full sm:max-w-md bg-white rounded-t-[28px] sm:rounded-[28px] border-2 ${softBorder} p-6 space-y-5 shadow-[0_20px_50px_rgba(120,76,98,0.22)] animate-salon-in`}>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CameoPhoto
                  src={REAL_PHOTOS.wrappedParcel}
                  alt={displayName}
                  size="sm"
                  tone={mode}
                />
                <div>
                  <h3
                    className={`text-lg font-bold ${accentText}`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    存入冰箱冷藏
                  </h3>
                  <p className="text-xs text-[#937684]">
                    {count} 颗 · 燕麦 {size}g/颗
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowChillModal(false)}
                className={`w-8 h-8 rounded-full ${softBg} border ${softBorder} ${accentText} flex items-center justify-center`}
                aria-label="取消"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="batch-name" className="block text-xs font-bold text-[#937684] mb-1.5">
                  名称
                </label>
                <input
                  id="batch-name"
                  type="text"
                  value={batchName}
                  onChange={(e) => setBatchName(e.target.value)}
                  maxLength={16}
                  className={`w-full h-11 px-4 rounded-2xl border ${softBorder} ${softBg} text-sm font-medium text-[#4F3D47] focus:outline-none`}
                />
              </div>

              <div>
                <div className="text-xs font-bold text-[#937684] mb-1.5">冷藏时长</div>
                <div className="grid grid-cols-3 gap-2">
                  {CHILL_CHOICES.map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setChillHours(h)}
                      className={`h-11 rounded-2xl text-sm font-bold tabular-nums border-2 transition-colors ${
                        chillHours === h
                          ? activeChipBg
                          : `bg-white text-[#4F3D47] ${softBorder}`
                      }`}
                    >
                      {h} 小时
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="batch-note" className="block text-xs font-bold text-[#937684] mb-1.5">
                  小纸条
                </label>
                <input
                  id="batch-note"
                  type="text"
                  value={moodNote}
                  onChange={(e) => setMoodNote(e.target.value)}
                  maxLength={36}
                  placeholder="配美式、切开看看..."
                  className={`w-full h-11 px-4 rounded-2xl border ${softBorder} ${softBg} text-sm text-[#4F3D47] focus:outline-none`}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={confirmChill}
              className={`w-full h-12 rounded-full ${primaryBtn} text-white text-sm font-bold transition-colors`}
            >
              确认存入冰箱
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
