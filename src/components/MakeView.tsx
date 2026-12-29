import {Card,encouragement} from './Card'
import {encode,decode} from '../utils/relay'
import {Campaign} from '../data/campaign'
import {canStore} from '../utils/storage'
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Copy,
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
import { PastelStar } from './PearlDecor';
import { PlatePhase, PlateStage, StageViewMode } from './PlateStage';
import { PearlGarland } from './PearlDecor';
import { CameoPhoto, SalonCard } from './SalonFrame';

interface MakeViewProps {
  base:string;onResetBase:()=>void;activity:Campaign|null;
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
  }) => void;
  onNotify: (msg: string) => void;
}

const OAT_GRAM_SIZES: BallSize[] = [35, 40, 50];
let lastFace=0
const CHILL_CHOICES = [6, 8, 12];

export function MakeView({
  base,onResetBase,activity,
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
  const [uiFace,setUiFace]=useState(()=>lastFace)
  const [card,setCard]=useState(false)
  const [cheer,setCheer]=useState(false)
  function support(){encouragement.shown=true;setCheer(true);setCard(true)}
  const [picker,setPicker]=useState(false)
  const [localBase,setLocalBase]=useState('')
  const source=localBase||base
  const current=encode(mode,selection,size)
  const origin=decode(source)
  const swaps=origin?LAYER_META.filter(x=>origin.selection[x.key]!==selection[x.key]).length:0
  const parent=origin&&origin.mode===mode&&origin.size===size&&swaps===1?source:''
  function pick(k:LayerKey){
    if(isAnimating)return
    setActiveLayer(k);setPicker(true)
  }
  function clearRelay(){setLocalBase('');onResetBase()}
  const [phase, setPhase] = useState<PlatePhase>('flat');
  const [stageMode, setStageMode] = useState<StageViewMode>('3d');
  const [layerVersions, setLayerVersions] = useState<Record<LayerKey, number>>({
    outer: 0,
    middle: 0,
    core: 0,
  });
  const [statusHint, setStatusHint] = useState('点食材换一层，切开看里面');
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


  const layerOptions = useMemo(
    () => getIngredientsByLayer(activeLayer, mode),
    [activeLayer, mode]
  );

  const outerItem = INGREDIENT_MAP[selection.outer];
  const middleItem = INGREDIENT_MAP[selection.middle];
  const coreItem = INGREDIENT_MAP[selection.core];

  const isAnimating =
    phase === 'gathering' || phase === 'wrapping' || phase === 'slicing';

  useEffect(()=>{
    if(phase!=='revealed'||encouragement.shown)return
    encouragement.recipes.add([selection.outer,selection.middle,selection.core].join('/'))
    if(encouragement.recipes.size<2||card||picker||showPrepModal||showChillModal)return
    // Show only while the result is undisturbed. Never interrupt another action.
    const timer=window.setTimeout(()=>{
      if(!encouragement.shown&&!document.hidden&&!document.querySelector('[role=dialog]')&&window.scrollY<48)support()
    },2600)
    const stop=()=>window.clearTimeout(timer)
    window.addEventListener('pointerdown',stop,{once:true});window.addEventListener('keydown',stop,{once:true})
    return ()=>{stop();window.removeEventListener('pointerdown',stop);window.removeEventListener('keydown',stop)}
  },[phase,current])
  const resetToFlat = (hint?: string) => {
    clearTimers();
    setPhase('flat');
    if (hint) setStatusHint(hint);
  };

  const handleSelectIngredient = (layer: LayerKey, id: string) => {
    setPicker(false)
    const item = INGREDIENT_MAP[id];
    if(phase==='revealed')setLocalBase(current)
    window.scrollTo(0,0)
    onSelectionChange({ ...selection, [layer]: id });
    setLayerVersions((prev) => ({ ...prev, [layer]: prev[layer] + 1 }));
    resetToFlat(`已换上「${item?.shortName}」`);
  };

  const handleCarouselStep = (delta: number) => {
    const base = matchedPresetIndex >= 0 ? matchedPresetIndex : (mode==="sweet"?0:6) - (delta>0?1:0);
    const nextIdx = (base + delta + CURATED_RECIPES.length) % CURATED_RECIPES.length;
    const target = CURATED_RECIPES[nextIdx];
    clearRelay();onApplyPreset(target);
    setLayerVersions((prev) => ({
      outer: prev.outer + 1,
      middle: prev.middle + 1,
      core: prev.core + 1,
    }));
    resetToFlat('三层已摊在盘上');
  };

  const handleModeSwitch = (nextMode: FlavorMode) => {
    if (nextMode === mode) return;
    clearRelay();onModeChange(nextMode);window.scrollTo(0,0)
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
    clearRelay();onSelectionChange(next);window.scrollTo(0,0)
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

    window.scrollTo(0,0);setPhase('gathering');
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setPhase('revealed');setStatusHint('切开效果图');return
    }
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
      setStatusHint('切开效果图');
    }, 2280);

    timersRef.current = [t1, t2, t3];
  };

  const handleCopyChecklist = async () => {
    if(!__MINI__){
      try{await navigator.clipboard.writeText(formatShoppingChecklist(displayName,selection,size,count));onNotify('已复制清单');return}catch{}
    }
    setCopied(!copied)
  }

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
    });
    setShowChillModal(false);
  };

  return (
    <div data-face={uiFace} className="maker grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      <SalonCard
        tone={mode}
        className="lg:col-span-6"
        innerClassName="inside p-7 sm:p-10 flex flex-col justify-between gap-4"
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
              <p className="text-xs text-[#937684] truncate mt-0.5">{phase==='flat'&&source?(parent?'接力 '+source+' · 换好了一层':swaps>1||size!==origin?.size?'自由搭配 · 已修改原方':'接力 '+source+' · 只换一层试试') : statusHint}</p>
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

          {activity&&<p className="text-center text-xs">广告 · {activity.partner} 联合企划</p>}
          <PlateStage
            phase={phase}
            stageMode={stageMode}
            onStageModeChange={(next) => {
              setStageMode(next);
              setStatusHint(next === '3d' ? '点食材换一层，切开看里面' : '三层已摊在盘上');
            }}
            mode={mode}
            oatGrams={size}
            outerItem={outerItem}
            middleItem={middleItem}
            coreItem={coreItem}

            displayName={displayName}
            layerVersions={layerVersions}
            activeLayer={activeLayer}
            onTapLayer={pick}
          />

          <div className="chips">
            {LAYER_META.map(layer=><button key={layer.key} disabled={isAnimating} onClick={()=>pick(layer.key)}>
              <small>{layer.label} ﹀</small>{INGREDIENT_MAP[selection[layer.key]].shortName}
            </button>)}
          </div>
        </div>
        {phase==='revealed'&&<div className="quick">
          <div className="bar"><button onClick={()=>(setCopied(false),setShowPrepModal(true))}>单颗约 {macros.kcal} kcal · 看用量</button><b>配方码 {current}</b></div>
          <p>{parent?'接力自 '+parent+' · ':''}{photoMatch.isExact?'AI 生成':'AI 素材合成'} · 用量与营养仅供参考</p>
        </div>}
        {/* EXACTLY TWO CLEAN ACTION BUTTONS */}
        <div className="space-y-1.5 pt-1">
          <div className="grid grid-cols-2 gap-3">
            {phase === 'revealed' ? (
              <>
                <button
                  type="button"
                  onClick={openChillModal}
                  className={`h-12 px-4 rounded-full bg-white ${isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'} border-2 ${softBorder} ${accentText} text-sm font-bold flex items-center justify-center gap-1.5 transition-colors`}
                >
                  <Snowflake className="w-4 h-4" />
                  存入冰箱
                </button>
                <button
                  type="button"
                  onClick={()=>setCard(true)}
                  className={`h-12 px-4 rounded-full ${primaryBtn} text-white text-sm font-bold flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98]`}
                >
                  <Copy className="w-4 h-4" />
                  选盘晒图
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => (setCopied(false),setShowPrepModal(true))}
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
                  
                </button>
              </>
            )}
          </div>
          {phase==='revealed'?<div className="extra-row"><button className="again" onClick={()=>{setLocalBase(current);resetToFlat('再换一层试试');pick('core')}}>换一层再切一次 ↻</button><button className="author-link" onClick={support}>♡ 给作者打气</button></div>:
           <p className="text-center text-[11px] text-[#896778]">切开看看，再挑个喜欢的盘子</p>}
        </div>
      </SalonCard>

      {/* Right Panel: Light, Visual, Decluttered */}
      <SalonCard
        tone={mode}
        className="lg:col-span-6"
        innerClassName="inside p-7 sm:p-10 flex flex-col justify-between gap-4"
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
                    className={`ingredient-tab text-left px-3 py-2.5 rounded-2xl border-2 transition-all ${
                      isActive
                        ? activeTabBg
                        : `bg-white/90 ${softBorder} hover:bg-white`
                    }`}
                  >
                    <div className="text-[11px] font-semibold text-[#937684] tabular-nums">
                      {layer.step} {layer.label}
                    </div>
                    <div className="tab-choice mt-0.5 text-sm font-bold text-[#4F3D47] truncate">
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
          <div className="ui-faces" role="group" aria-label="食材字体">
            <small>食材字体</small>
            {['简黑','清宋','圆体','手写'].map((title,i)=><button key={title} type="button" aria-pressed={uiFace===i} style={{fontFamily:['inherit','Print','Round','Ink'][i]}} onClick={()=>{lastFace=i;setUiFace(i)}}>{title}</button>)}
          </div>
        </div>
      </SalonCard>

      {card&&<Card name={displayName} parent={parent} mode={mode} selection={selection} size={size} encourage={cheer} close={()=>{setCard(false);setCheer(false)}}/>}
      {picker&&<div className="veil" role="dialog" aria-modal="true" aria-label="换一层"><div className="paper">
        <div className="bar"><strong>换一层，另外两层不动</strong><button onClick={()=>setPicker(false)}>关闭</button></div>
        <div className="chips">{LAYER_META.map(l=><button key={l.key} aria-pressed={activeLayer===l.key} onClick={()=>setActiveLayer(l.key)}>{l.label}</button>)}</div>
        <div className="choices">{layerOptions.map(item=><button key={item.id} aria-pressed={item.id===selection[activeLayer]} onClick={()=>handleSelectIngredient(activeLayer,item.id)}><MiniIngredientArt item={item}/>{item.shortName}</button>)}</div>
      </div></div>}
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
                  食材清单
                </h3>
                <p className="text-xs text-[#937684] mt-0.5">
                  {displayName} · 燕麦 {size}g × {count} 颗（共约 {macros.kcal * count} kcal）</p><p className="text-xs text-[#937684] mt-1">每颗约 {macros.kcal} kcal · 蛋白约 {macros.protein}g · 水约 {waterMl}ml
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
                  <span className="font-bold text-right tabular-nums shrink-0">共约 {row.totalGrams}g{count>1&&<small className="block text-[#79586a]">每颗约 {row.gramsPerBall}g</small>}</span>
                </div>
              ))}
              <div className={`flex items-baseline text-sm pt-2 border-t ${softBorder}`}>
                <span className={`font-semibold ${accentText}`}>参考开水量（按包装调整）</span>
                <span className={leaderClass} aria-hidden="true" />
                <span className={`font-bold tabular-nums shrink-0 ${accentText}`}>
                  约 {waterMl * count}ml
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#937684] leading-relaxed bg-[#FAF7F9] rounded-xl px-3 py-2 border border-[#EEE2E8]">
              混合燕麦皮仅按干燕麦量估算，调味料未单列。※ 注：克数与热量按常见食材均值粗略估算，仅作搭配参考，实际请以包装营养表与电子秤为准。
            </p>

            <button
              type="button"
              onClick={handleCopyChecklist}
              className={`w-full h-12 rounded-full ${primaryBtn} text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied?'收起文字清单':__MINI__?'查看文字清单 · 可截图':'复制食材清单'}
            </button>{copied&&<pre className="text-xs whitespace-pre-wrap">{formatShoppingChecklist(displayName,selection,size,count)}</pre>}
          </div>
        </div>
      )}

      {/* Save To Fridge Modal */}
      {showChillModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#5A3F4C]/35 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="存入虚拟冰箱"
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
                    存入虚拟冰箱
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
                <div className="text-xs font-bold text-[#937684] mb-1.5">模拟时长 · 仅供体验，不判断食物是否可食用</div>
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
              {canStore?'确认存入冰箱':'仅本次体验，退出不保存'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
