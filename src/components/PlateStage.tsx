import { useEffect, useState } from 'react';
import { Box, Disc } from 'lucide-react';
import { FlavorMode, Ingredient, LayerKey } from '../types';
import { CutPhotoMatch, REAL_PHOTOS } from '../data/recipes';
import { AngelRoseKnife } from './AngelRoseKnife';
import { ExplodedStack3D } from './ExplodedStack3D';
import { FlatIllustratedBall } from './FlatIllustratedBall';
import { HalvedCrossSectionSVG } from './HalvedCrossSectionSVG';
import { PastelStar } from './PixelSwirlDecor';
import { SilverSparkle } from './RibbonBow';
import { RococoPlateHalo } from './RococoReliefFrame';

export type PlatePhase = 'flat' | 'gathering' | 'wrapping' | 'slicing' | 'revealed';
export type StageViewMode = '3d' | 'flat';
export type RevealViewMode = 'photo' | 'exact';

interface PlateStageProps {
  phase: PlatePhase;
  stageMode: StageViewMode;
  onStageModeChange: (next: StageViewMode) => void;
  mode: FlavorMode;
  oatGrams: number;
  outerItem: Ingredient;
  middleItem: Ingredient;
  coreItem: Ingredient;
  photoMatch: CutPhotoMatch;
  displayName: string;
  layerVersions: Record<LayerKey, number>;
  activeLayer: LayerKey;
  onTapLayer: (layer: LayerKey) => void;
}

/**
 * Dual-mode dining stage uniting the user's pink lace plate + fork & knife placemat
 * with couture pearl-beaded framing, satin ribbon accents, and honest reveal views:
 * - Exact 3/3 combo matches open straight to their studio food photograph.
 * - Custom unshot combos default to an accurate color-matched HalvedCrossSectionSVG,
 *   with a clean toggle to inspect the closest studio photo texture.
 */
export function PlateStage({
  phase,
  stageMode,
  onStageModeChange,
  mode,
  oatGrams,
  outerItem,
  middleItem,
  coreItem,
  photoMatch,
  displayName,
  layerVersions,
  activeLayer,
  onTapLayer,
}: PlateStageProps) {
  const [revealView, setRevealView] = useState<RevealViewMode>(
    photoMatch.isExact ? 'photo' : 'exact'
  );

  useEffect(() => {
    setRevealView(photoMatch.isExact ? 'photo' : 'exact');
  }, [photoMatch.isExact, photoMatch.image, outerItem.id, middleItem.id, coreItem.id]);

  const isSweet = mode === 'sweet';
  const frameBorder = isSweet ? 'border-[#F5C5D9]' : 'border-[#AEE2DF]';
  const activePill = isSweet ? 'bg-[#E676A2] text-white' : 'bg-[#4AB3AE] text-white';
  const pearlRing = isSweet ? 'pearl-ring-sweet' : 'pearl-ring-savory';
  const showPrepLayers = phase === 'flat' || phase === 'gathering';
  const use3DCanvas = showPrepLayers && stageMode === '3d';

  return (
    <div className="relative w-full aspect-[16/11] max-w-[450px] mx-auto rounded-[24px] overflow-visible">
      <div
        className={`relative w-full h-full rounded-[24px] overflow-hidden border-2 ${frameBorder} shadow-[0_12px_28px_rgba(166,104,132,0.16)] ${
          use3DCanvas
            ? isSweet
              ? 'bg-gradient-to-b from-[#FFF9FC] via-[#FFF1F7] to-[#FADCE9]'
              : 'bg-gradient-to-b from-[#F8FDFD] via-[#ECF8F7] to-[#D4EFED]'
            : 'bg-[#FCEBF2]'
        }`}
      >
        {/* 3D Perspective Pink Lace Plate + Fork & Knife Tabletop Base */}
        {use3DCanvas && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-[-10%] h-[78%] flex items-end justify-center"
            style={{ perspective: '680px' }}
            aria-hidden="true"
          >
            <div
              className="relative w-[96%] aspect-[16/10] rounded-[18px] overflow-hidden border-2 border-white/85 shadow-[0_24px_32px_rgba(128,74,100,0.22)]"
              style={{
                transform: 'rotateX(52deg) scale(1.04)',
                transformOrigin: 'center bottom',
              }}
            >
              <img
                src="/assets/aistudio/____5__65873376.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lace-plate-cool"
              />
              {mode === 'savory' && (
                <div className="absolute inset-0 bg-[#8AD6D2]/18 mix-blend-color" />
              )}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.06) 36%, transparent 56%)',
                }}
              >
                <div className="w-[46%] aspect-square rounded-full border border-white/65 bg-white/12 shadow-[inset_0_0_18px_rgba(255,255,255,0.55)]" />
              </div>
            </div>
          </div>
        )}

        {/* Flat Lace Plate Backdrop (flat mode + wrap/slice/reveal) */}
        {!use3DCanvas && (
          <>
            <img
              src="/assets/aistudio/____5__65873376.jpg"
              alt="白色蕾丝餐盘与刀叉餐垫"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lace-plate-cool select-none pointer-events-none"
            />
            {mode === 'savory' && (
              <div
                className="pointer-events-none absolute inset-0 bg-[#8AD6D2]/18 mix-blend-color"
                aria-hidden="true"
              />
            )}
          </>
        )}

        {/* Compact top-left view switcher while assembling */}
        {showPrepLayers && (
          <div
            className={`absolute top-2.5 left-2.5 z-20 inline-flex p-0.5 rounded-full bg-white/94 backdrop-blur-xs border ${frameBorder} shadow-xs`}
            role="tablist"
            aria-label="展示视角"
          >
            <button
              type="button"
              role="tab"
              aria-selected={stageMode === '3d'}
              onClick={() => onStageModeChange('3d')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors whitespace-nowrap ${
                stageMode === '3d' ? activePill : 'text-[#937684] hover:text-[#4F3D47]'
              }`}
            >
              <Box className="w-3 h-3" />
              3D分层
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={stageMode === 'flat'}
              onClick={() => onStageModeChange('flat')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors whitespace-nowrap ${
                stageMode === 'flat' ? activePill : 'text-[#937684] hover:text-[#4F3D47]'
              }`}
            >
              <Disc className="w-3 h-3" />
              平面盘
            </button>
          </div>
        )}

        {/* Subtle couture sparkle sticker on top-right while assembling */}
        {showPrepLayers && (
          <div
            className="pointer-events-none absolute top-2.5 right-3 z-20 flex items-center gap-1"
            aria-hidden="true"
          >
            <SilverSparkle size={12} color="#FFFFFF" />
            <SilverSparkle size={16} color={isSweet ? '#F29CC0' : '#7AD4D0'} />
          </div>
        )}

        {/* 3D Floating Thin Layers hovering right above the tilted lace plate */}
        {use3DCanvas && (
          <div
            className={`absolute inset-0 z-10 flex items-center justify-center px-1 pt-2 pb-1 ${
              phase === 'gathering' ? 'animate-gather-cinch' : ''
            }`}
          >
            <ExplodedStack3D
              mode={mode}
              outerItem={outerItem}
              middleItem={middleItem}
              coreItem={coreItem}
              oatGrams={oatGrams}
              activeLayer={activeLayer}
              layerVersions={layerVersions}
              onTapLayer={onTapLayer}
              onPlate
            />
          </div>
        )}

        {/* Flat Top-Down Plate View / Wrapped / Sliced / Revealed */}
        {!use3DCanvas && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[56%] aspect-square flex items-center justify-center">
              {showPrepLayers && (
                <div
                  className={`relative w-full h-full flex items-center justify-center ${
                    phase === 'gathering' ? 'animate-gather-cinch' : ''
                  }`}
                >
                  <FlatIllustratedBall
                    outerItem={outerItem}
                    middleItem={middleItem}
                    coreItem={coreItem}
                    activeLayer={activeLayer}
                    layerVersions={layerVersions}
                    onTapLayer={onTapLayer}
                  />
                </div>
              )}

              {(phase === 'wrapping' || phase === 'slicing') && (
                <div className={`relative w-[88%] h-[88%] rounded-full p-[5px] ${pearlRing}`}>
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                    <img
                      src={REAL_PHOTOS.wrappedParcel}
                      alt={`${displayName} 保鲜膜包好`}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        phase === 'wrapping' ? 'animate-wrap-twist' : 'scale-[1.03]'
                      }`}
                    />
                    {phase === 'slicing' && (
                      <>
                        <div
                          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <div className="w-[155%] h-[5px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_22px_6px_rgba(255,255,255,0.96)] animate-seam-flash" />
                        </div>
                        <div
                          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center animate-sparkle-burst"
                          aria-hidden="true"
                        >
                          <SilverSparkle size={26} color="#FFFFFF" className="-translate-x-8 -translate-y-7" />
                          <PastelStar color="#F7B3D0" size={18} className="translate-x-9 -translate-y-4" />
                          <SilverSparkle size={18} color="#9CE4E0" className="translate-x-3 translate-y-9" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_#fff] -translate-x-10 translate-y-6" />
                          <span className="w-2 h-2 rounded-full bg-[#FCE7F0] shadow-[0_0_6px_#fff] translate-x-7 -translate-y-10" />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {phase === 'revealed' && (
                <div
                  key={`${revealView}-${photoMatch.image}-${outerItem.id}-${middleItem.id}-${coreItem.id}`}
                  className="relative w-[96%] h-[96%] flex items-center justify-center animate-cut-reveal"
                >
                  {/* Full 360° embossed white-porcelain Rococo plate halo under revealed photo */}
                  <RococoPlateHalo
                    mode={mode}
                    className="absolute inset-0 w-full h-full scale-[1.16] opacity-95"
                  />
                  <div className={`relative w-[92%] h-[92%] rounded-full p-[5px] ${pearlRing}`}>
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                      {revealView === 'photo' ? (
                        <img
                          src={photoMatch.image}
                          alt={`${displayName} ${photoMatch.isExact ? '同款实拍切面' : '相近口味实拍参考'}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <HalvedCrossSectionSVG
                          mode={mode}
                          outerItem={outerItem}
                          middleItem={middleItem}
                          coreItem={coreItem}
                        />
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quiet status badges */}
        {phase === 'wrapping' && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-white/94 border border-[#F3C0D5] text-[11px] font-bold text-[#723652] whitespace-nowrap shadow-xs animate-salon-in">
            保鲜膜拧紧搓圆中…
          </div>
        )}
        {phase === 'slicing' && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-white/94 border border-[#A8DFDC] text-[11px] font-bold text-[#3C9E9A] whitespace-nowrap shadow-xs">
            天使玫瑰刀落刀中…
          </div>
        )}

        {/* Reveal-mode honest badge & custom combo toggle */}
        {phase === 'revealed' && photoMatch.isExact && (
          <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/94 border border-[#F4C2D7] text-[11px] font-bold text-[#723652] shadow-xs">
            同款实拍
          </div>
        )}
        {phase === 'revealed' && !photoMatch.isExact && (
          <div
            className={`absolute top-2.5 right-2.5 z-20 inline-flex p-0.5 rounded-full bg-white/94 border ${frameBorder} shadow-xs`}
            role="tablist"
            aria-label="切面展示模式"
          >
            <button
              type="button"
              role="tab"
              aria-selected={revealView === 'exact'}
              onClick={() => setRevealView('exact')}
              className={`px-2 py-1 rounded-full text-[10px] font-bold transition-colors whitespace-nowrap ${
                revealView === 'exact' ? activePill : 'text-[#937684]'
              }`}
            >
              精确切面
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={revealView === 'photo'}
              onClick={() => setRevealView('photo')}
              className={`px-2 py-1 rounded-full text-[10px] font-bold transition-colors whitespace-nowrap ${
                revealView === 'photo' ? activePill : 'text-[#937684]'
              }`}
            >
              相近实拍
            </button>
          </div>
        )}
      </div>

      {/* Unclipped ceremonial Angel Rose Knife soaring over the lace plate */}
      {phase === 'slicing' && (
        <div
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-visible"
          aria-hidden="true"
        >
          <div className="w-[74%] max-w-[320px] animate-knife-ceremony">
            <AngelRoseKnife className="w-full h-auto" />
          </div>
        </div>
      )}
    </div>
  );
}
