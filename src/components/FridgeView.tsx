import {encode} from '../utils/relay'
import {Cut} from './Cut'
function Visual({item,big=false}:{item:ChilledBall|TastingLog;big?:boolean}){
 return <CameoFrame size={big?'lg':'sm'} tone={item.mode}><Cut s={item.selection} mode={item.mode} name={item.name}/></CameoFrame>
}
import { useEffect, useRef, useState } from 'react';
import { FastForward, Plus, Scissors, Star, Trash2, X } from 'lucide-react';
import { ChilledBall, FlavorMode, TastingLog } from '../types';
import { INGREDIENT_MAP } from '../data/ingredients';
import { REAL_PHOTOS } from '../data/recipes';
import { calculateBallMacros, formatCountdown } from '../utils/nutrition';
import { PastelStar } from './PearlDecor';
import { RococoCardFrame } from './RococoReliefFrame';
import { CameoFrame, CameoPhoto } from './SalonFrame';

interface FridgeViewProps {
  onReplay:(id:string)=>void;onDeleteLog:(id:string)=>void;
  mode: FlavorMode;
  balls: ChilledBall[];
  logs: TastingLog[];
  onFastForward: (id: string) => void;
  onRemoveBall: (id: string) => void;
  onEnjoyBall: (ball: ChilledBall, rating: number, note: string) => void;
  onGoToMake: () => void;
}

export function FridgeView({
  onReplay,onDeleteLog,
  mode,
  balls,
  logs,
  onFastForward,
  onRemoveBall,
  onEnjoyBall,
  onGoToMake,
}: FridgeViewProps) {
  const [now, setNow] = useState(() => Date.now());
  const [openingBall, setOpeningBall] = useState<ChilledBall | null>(null);
  const [isSlicing, setIsSlicing] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState('');
  const sliceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => {
      window.clearInterval(timer);
      if (sliceTimerRef.current !== null) {
        window.clearTimeout(sliceTimerRef.current);
      }
    };
  }, []);

  const isSweet = mode === 'sweet';
  const accentText = isSweet ? 'text-[#723652]' : 'text-[#2D6E6B]';
  const softBg = isSweet ? 'bg-[#FFF3F8]' : 'bg-[#EEF9F8]';
  const softBorder = isSweet ? 'border-[#F5C5D9]' : 'border-[#AEE2DF]';
  const fridgeTrim = isSweet
    ? 'bg-gradient-to-b from-[#FFE4F0] to-[#FBD5E6] border-[#F0B3CD]'
    : 'bg-gradient-to-b from-[#DFF6F5] to-[#CBECEB] border-[#9AD8D5]';
  const primaryBtn = isSweet ? 'btn-pastel-pink' : 'btn-pastel-mint';

  const totalCount = balls.reduce((s, b) => s + b.remainingCount, 0);
  const openModal = (ball: ChilledBall) => {
    if (sliceTimerRef.current !== null) {
      window.clearTimeout(sliceTimerRef.current);
    }
    setOpeningBall(ball);
    setRevealed(false);
    setIsSlicing(true);
    setRating(0);
    setNote('');
    sliceTimerRef.current = window.setTimeout(() => {
      setIsSlicing(false);
      setRevealed(true);
      sliceTimerRef.current = null;
    }, 1120);
  };

  const confirmEnjoy = () => {
    if (!openingBall) return;
    onEnjoyBall(openingBall, rating, note.trim());
    setOpeningBall(null);
  };

  const outerRadius = 'rounded-[34px]';
  const innerRadius = 'rounded-[26px]';

  return (
    <div className="ice relative max-w-4xl mx-auto">
      {/* Cute Retro Mini-Fridge Cabinet Shell */}
      <div
        className={`relative ${outerRadius} border-[3px] ${
          isSweet ? 'border-[#F3C2D6]' : 'border-[#A7DDDA]'
        } bg-white/94 backdrop-blur-[6px] p-2.5 sm:p-3.5 shadow-[0_24px_60px_rgba(140,98,120,0.18)]`}
      >
        {/* Inner Fridge Frame wrapped in full 360° Rococo pattern frame */}
        <div className={`relative ${innerRadius} overflow-hidden border border-[#E5F1F6] bg-gradient-to-b from-[#F8FDFF] via-white to-[#F5FBFD]`}>
          <RococoCardFrame mode={mode} />
          {/* TOP FREEZER / DOOR HEADER STRIP */}
          <div className={`relative z-0 px-7 sm:px-11 pt-10 pb-4 border-b-2 ${fridgeTrim} flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3.5 min-w-0 mx-auto sm:mx-0 text-center sm:text-left">
              {/* Cute Rounded Fridge Magnet Stars */}
              <div className="hidden sm:flex flex-col items-center gap-1 pr-2 border-r border-white/70">
                <PastelStar color={isSweet ? '#FFFFFF' : '#F4A9C7'} size={15} />
                <span className="px-2 py-0.5 rounded-full bg-white/85 text-[10px] font-bold text-[#5D7B88] tabular-nums">
                  模拟
                </span>
              </div>

              <div className="min-w-0">
                <h1
                  className={`text-xl sm:text-2xl font-bold ${accentText} truncate`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  我的小冰箱 · {totalCount} 颗
                </h1>
                <p className="text-xs text-[#7D6874] mt-0.5">
                  仅存本机 · 计时只作模拟
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onGoToMake}
                className={`h-10 px-4 rounded-full ${primaryBtn} text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-transform active:scale-95`}
              >
                <Plus className="w-4 h-4" />
                去做新球
              </button>
              {/* Glossy Retro Chrome Fridge Handle */}
              <div
                className="hidden sm:block w-3 h-14 rounded-full bg-gradient-to-r from-[#DCE3EA] via-white to-[#BCC6D2] shadow-[0_3px_8px_rgba(90,105,120,0.22)] border border-white"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* CHILLED GLASS SHELF COMPARTMENT */}
          <div className="relative z-20 px-7 sm:px-11 pt-6 pb-12 space-y-6">
            {balls.length === 0 ? (
              <div className="py-14 text-center">
                <p
                  className={`text-xl font-bold ${accentText}`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  冷柜空空如也
                </p>
                <p className="text-sm text-[#937684] mt-1">回到做球页摊好一颗放进来冰着吧。</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {balls.map((ball) => {
                    const totalMs = Math.max(1, ball.readyAt - ball.createdAt);
                    const elapsedMs = Math.max(0, now - ball.createdAt);
                    const remainingMs = Math.max(0, ball.readyAt - now);
                    const progress = Math.min(1, elapsedMs / totalMs);
                    const isReady = remainingMs <= 0;
                    const macros = calculateBallMacros(ball.selection, ball.size);

                    return (
                      <div
                        key={ball.id}
                        className={`rounded-2xl bg-white/95 border-2 ${
                          ball.mode === 'sweet' ? 'border-[#F5C5D9]' : 'border-[#AEE2DF]'
                        } p-4 flex flex-col justify-between gap-3.5 shadow-[0_8px_20px_rgba(140,180,198,0.14)]`}
                      >
                        <div className="flex items-center gap-3.5">
                          <CameoPhoto
                            src={REAL_PHOTOS.wrappedParcel}
                            alt={`${ball.name} 保鲜膜封装`}
                            size="md"
                            tone={ball.mode}
                          />

                          <div className="flex-1 min-w-0 space-y-0.5">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span
                                className={`font-bold ${
                                  isReady
                                    ? ball.mode === 'sweet'
                                      ? 'text-[#D95E90]'
                                      : 'text-[#3C9E9A]'
                                    : 'text-[#937684]'
                                }`}
                              >
                                {isReady ? '已计时' : '模拟中'}
                              </span>
                              <span className="text-[#937684] tabular-nums">
                                剩 {ball.remainingCount} 颗
                              </span>
                            </div>

                            <h2 className="text-base font-bold text-[#4F3D47] break-all">
                              {ball.name}
                            </h2>
                            <p className="text-xs text-[#937684] break-all">
                              {INGREDIENT_MAP[ball.selection.outer]?.shortName} ·{' '}
                              {INGREDIENT_MAP[ball.selection.middle]?.shortName} ·{' '}
                              {INGREDIENT_MAP[ball.selection.core]?.shortName}
                            </p>
                            <p className="text-xs font-bold text-[#4F3D47] tabular-nums">
                              约 {macros.kcal} kcal
                            </p>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-[#937684] truncate pr-2">
                              {ball.moodNote || '留给自己的小点心'}
                            </span>
                            <span className="font-bold tabular-nums text-[#4F3D47] shrink-0">
                              {isReady ? '模拟完成' : formatCountdown(remainingMs)}
                            </span>
                          </div>
                          <div
                            className={`h-2 w-full rounded-full ${
                              ball.mode === 'sweet' ? 'bg-[#FCE8F1]' : 'bg-[#E2F4F3]'
                            } overflow-hidden`}
                          >
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${Math.round(progress * 100)}%`,
                                background:
                                  ball.mode === 'sweet'
                                    ? 'linear-gradient(90deg, #F082AE, #D95E90)'
                                    : 'linear-gradient(90deg, #74CFCC, #44A8A4)',
                              }}
                            />
                          </div>
                        </div>

                        <button className="again" onClick={()=>onReplay(encode(ball.mode,ball.selection,ball.size))}>再做这款 · {encode(ball.mode,ball.selection,ball.size)}</button>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openModal(ball)}
                            className={`flex-1 h-10 rounded-full text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] whitespace-nowrap ${
                              ball.mode === 'sweet' ? 'btn-pastel-pink' : 'btn-pastel-mint'
                            }`}
                          >
                            <Scissors className="w-3.5 h-3.5" />
                            立即切开
                          </button>

                          {!isReady && (
                            <button
                              type="button"
                              onClick={() => onFastForward(ball.id)}
                              className={`h-10 px-3 rounded-full bg-white ${
                                isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'
                              } border ${softBorder} text-xs font-bold ${accentText} inline-flex items-center gap-1 whitespace-nowrap shrink-0`}
                            >
                              <FastForward className="w-3.5 h-3.5" />
                              快进
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => onRemoveBall(ball.id)}
                            className={`h-10 w-10 rounded-full bg-white ${
                              isSweet ? 'hover:bg-[#FFF3F8]' : 'hover:bg-[#EEF9F8]'
                            } border ${softBorder} text-[#937684] hover:text-[#4F3D47] flex items-center justify-center shrink-0`}
                            aria-label="移除这批"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Realistic Frosted Glass Fridge Shelf Bar */}
                <div
                  className="h-3 w-full rounded-full bg-gradient-to-b from-white/95 via-[#DAEFF6] to-[#BBDCE8] shadow-[0_6px_12px_rgba(120,165,184,0.22)] border border-white"
                  aria-hidden="true"
                />
              </div>
            )}

            {/* BOTTOM CRISPER DRAWER: Tasting Diary */}
            <div className="rounded-[24px] bg-gradient-to-b from-[#EAF6FB]/90 to-white/95 border-2 border-[#CBE5EE] p-5 space-y-3 shadow-[inset_0_2px_8px_rgba(145,190,208,0.18)]">
              {/* Recessed Crisper Drawer Handle */}
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-20 h-2 rounded-full bg-white border border-[#BFDDE8] shadow-inner"
                  aria-hidden="true"
                />
                <div className="w-full flex items-center justify-between">
                  <h2
                    className={`text-base font-bold ${accentText}`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    保鲜抽屉 · 品尝日记
                  </h2>
                  <span className="text-xs font-semibold text-[#7A94A0] tabular-nums">
                    共 {logs.length} 次
                  </span>
                </div>
              </div>

              {logs.length === 0 ? (
                <p className="text-sm text-[#8B9EA6] text-center py-4">
                  试做后可给搭配打分，记下下次想改的地方。
                </p>
              ) : (
                <div className="divide-y divide-[#DFEEF4]">
                  {logs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between gap-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <button aria-label="从日记再做这款" onClick={()=>onReplay(encode(log.mode,log.selection,log.size))}><Visual item={log}/></button>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#4F3D47] truncate">
                            {log.name}
                          </div>
                          <div className="text-xs text-[#937684] break-all">
                            {log.note || `约 ${log.kcal} kcal`}
                          </div>
                        </div>
                      </div>
                      <div
                        className="flex items-center gap-0.5 shrink-0"
                        aria-label={`评分 ${log.rating} 星`}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`w-3.5 h-3.5 ${
                              n <= log.rating
                                ? 'fill-[#EC7FA9] text-[#EC7FA9]'
                                : 'text-[#DCE9EF]'
                            }`}
                          />
                        ))}
                        <button className="p-1" aria-label="删除日记" onClick={()=>onDeleteLog(log.id)}><Trash2 size={16}/></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cute Retro Fridge Feet */}
        <div
          className="flex justify-between px-10 pt-1.5 pb-0.5"
          aria-hidden="true"
        >
          <span className="w-10 h-2 rounded-full bg-[#D7DCE2]" />
          <span className="w-10 h-2 rounded-full bg-[#D7DCE2]" />
        </div>
      </div>

      {/* Ceremonial AngelRoseKnife Slice Modal */}
      {openingBall && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#5A3F4C]/38 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="切面模拟"
        >
          <div className={`w-full sm:max-w-sm bg-white rounded-t-[28px] sm:rounded-[28px] border-2 ${softBorder} p-6 space-y-5 shadow-[0_24px_60px_rgba(120,76,98,0.24)] animate-salon-in`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#937684]">专属开封时刻 · 切面示意</p>
                <h3
                  className={`text-lg font-bold ${accentText}`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {openingBall.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpeningBall(null)}
                className={`w-8 h-8 rounded-full ${softBg} border ${softBorder} ${accentText} flex items-center justify-center`}
                aria-label="关闭"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col items-center gap-4">
              {!revealed ? (
                <CameoFrame size="lg" tone={openingBall.mode} slicing={isSlicing}>
                  <img
                    src={REAL_PHOTOS.wrappedParcel}
                    alt={`${openingBall.name} 自动切开中`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-[1.03]"
                  />
                </CameoFrame>
              ) : (
                <Visual item={openingBall} big/>
              )}

              {revealed && (
                <div className="w-full space-y-3 pt-4 animate-salon-in">
                  <div className="flex items-center justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        className="p-1"
                        aria-label={`给 ${n} 星`}
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            n <= rating
                              ? 'fill-[#EC7FA9] text-[#EC7FA9]'
                              : 'text-[#EBD4DF]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    maxLength={40}
                    placeholder="记一句口感心得..."
                    className={`w-full h-11 px-4 rounded-2xl border ${softBorder} ${softBg} text-sm text-[#4F3D47] focus:outline-none`}
                  />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={confirmEnjoy}
              disabled={!revealed||!rating}
              className={`w-full h-12 rounded-full ${primaryBtn} text-white text-sm font-bold transition-colors disabled:opacity-65`}
            >
              {rating?'记下评分 · 减少 1 颗':'先点星星给这颗打分'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
