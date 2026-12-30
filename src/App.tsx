import { useState, useEffect, useCallback } from 'react';
import { Cookie, Snowflake, BookOpen } from 'lucide-react';
import {
  BallSelection,
  BallSize,
  ChilledBall,
  CuratedRecipe,
  FlavorMode,
  MainView,
  TastingLog,
} from './types';
import { DEFAULT_SELECTION_BY_MODE } from './data/ingredients';
import { calculateBallMacros } from './utils/nutrition';
import {
  loadFridgeBalls,
  loadTastingLogs,
  saveFridgeBalls,
  saveTastingLogs,
} from './utils/storage';
import { MakeView } from './components/MakeView';
import { FridgeView } from './components/FridgeView';
import { MenuView } from './components/MenuView';

const NAV_ITEMS: { key: MainView; label: string; icon: typeof Cookie }[] = [
  { key: 'make', label: '做球', icon: Cookie },
  { key: 'fridge', label: '冰箱', icon: Snowflake },
  { key: 'menu', label: '食谱', icon: BookOpen },
];

export default function App() {
  const [view, setView] = useState<MainView>('make');
  const [mode, setMode] = useState<FlavorMode>('sweet');
  const [selection, setSelection] = useState<BallSelection>(
    DEFAULT_SELECTION_BY_MODE.sweet
  );
  const [size, setSize] = useState<BallSize>(40);
  const [count, setCount] = useState<number>(2);

  const [fridgeBalls, setFridgeBalls] = useState<ChilledBall[]>(() =>
    loadFridgeBalls()
  );
  const [tastingLogs, setTastingLogs] = useState<TastingLog[]>(() =>
    loadTastingLogs()
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveFridgeBalls(fridgeBalls);
  }, [fridgeBalls]);

  useEffect(() => {
    saveTastingLogs(tastingLogs);
  }, [tastingLogs]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleModeChange = (nextMode: FlavorMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setSelection(DEFAULT_SELECTION_BY_MODE[nextMode]);
  };

  const handleApplyPreset = (recipe: CuratedRecipe) => {
    setMode(recipe.mode);
    setSelection({ ...recipe.selection });
    setSize(recipe.recommendedOatGrams);
    setView('make');
    notify(`已载入「${recipe.title}」`);
  };

  const handleAddToFridge = ({
    name,
    chillHours,
    moodNote,
    image,
  }: {
    name: string;
    chillHours: number;
    moodNote: string;
    image: string;
  }) => {
    const now = Date.now();
    const newBatch: ChilledBall = {
      id: `ball_${now}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      mode,
      selection: { ...selection },
      size,
      count,
      remainingCount: count,
      createdAt: now,
      readyAt: now + chillHours * 3600 * 1000,
      chillHours,
      moodNote,
      image,
    };
    setFridgeBalls((prev) => [newBatch, ...prev]);
    setView('fridge');
    notify(`「${name}」已存入冰箱`);
  };

  const handleFastForward = (id: string) => {
    const now = Date.now();
    setFridgeBalls((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              createdAt: now - b.chillHours * 3600 * 1000,
              readyAt: now - 1000,
            }
          : b
      )
    );
    notify('已定型好，点开看看实物');
  };

  const handleRemoveBall = (id: string) => {
    setFridgeBalls((prev) => prev.filter((b) => b.id !== id));
    notify('已从冰箱移除');
  };

  const handleEnjoyBall = (ball: ChilledBall, rating: number, note: string) => {
    const macros = calculateBallMacros(ball.selection, ball.size);
    const entry: TastingLog = {
      id: `log_${Date.now()}`,
      name: ball.name,
      mode: ball.mode,
      selection: { ...ball.selection },
      size: ball.size,
      kcal: macros.kcal,
      protein: macros.protein,
      rating,
      note,
      image: ball.image,
      enjoyedAt: Date.now(),
    };
    setTastingLogs((prev) => [entry, ...prev]);
    setFridgeBalls((prev) =>
      prev
        .map((b) =>
          b.id === ball.id ? { ...b, remainingCount: b.remainingCount - 1 } : b
        )
        .filter((b) => b.remainingCount > 0)
    );
    notify(`已记入日记 · +${macros.protein}g 蛋白`);
  };

  const totalBallsInFridge = fridgeBalls.reduce((s, b) => s + b.remainingCount, 0);
  const isSweet = mode === 'sweet';

  return (
    <div
      className={`min-h-screen flex flex-col text-[#4F3D47] transition-all duration-300 ${
        isSweet ? 'theme-backdrop-sweet' : 'theme-backdrop-savory'
      }`}
    >
      <header
        className={`sticky top-0 z-30 bg-white/88 backdrop-blur-md border-b-2 ${
          isSweet ? 'border-[#F5C5D9]' : 'border-[#AEE2DF]'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setView('make')}
            className={`inline-flex items-center gap-1.5 text-xl font-bold tracking-tight whitespace-nowrap shrink-0 ${
              isSweet ? 'text-[#723652]' : 'text-[#2D6E6B]'
            }`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span>燕麦球工坊</span>
            <span
              className={`hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide border whitespace-nowrap ${
                isSweet
                  ? 'bg-[#FFF3F8] text-[#C85586] border-[#F5C5D9]'
                  : 'bg-[#EEF9F8] text-[#3C9E9A] border-[#AEE2DF]'
              }`}
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              今天这颗，我要吃个爽<span className="whitespace-nowrap inline-block">(≧∇≦)</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-bold" aria-label="主导航">
            {NAV_ITEMS.map((item) => {
              const active = view === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setView(item.key)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? isSweet
                        ? 'text-[#C85586] border-[#E676A2]'
                        : 'text-[#3C9E9A] border-[#52B8B4]'
                      : 'text-[#937684] border-transparent hover:text-[#4F3D47]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setView(view === 'fridge' ? 'make' : 'fridge')}
            className={`px-4 py-2 rounded-full text-white text-xs font-bold transition-transform active:scale-95 whitespace-nowrap shrink-0 tabular-nums ${
              isSweet ? 'btn-pastel-pink' : 'btn-pastel-mint'
            }`}
          >
            {view === 'fridge' ? '去做新球' : `冰箱 (${totalBallsInFridge})`}
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-24 md:pb-12">
        {view === 'make' && (
          <MakeView
            mode={mode}
            onModeChange={handleModeChange}
            selection={selection}
            onSelectionChange={setSelection}
            size={size}
            onSizeChange={setSize}
            count={count}
            onCountChange={setCount}
            onApplyPreset={handleApplyPreset}
            onAddToFridge={handleAddToFridge}
            onNotify={notify}
          />
        )}

        {view === 'fridge' && (
          <FridgeView
            mode={mode}
            balls={fridgeBalls}
            logs={tastingLogs}
            onFastForward={handleFastForward}
            onRemoveBall={handleRemoveBall}
            onEnjoyBall={handleEnjoyBall}
            onGoToMake={() => setView('make')}
          />
        )}

        {view === 'menu' && <MenuView mode={mode} onPickRecipe={handleApplyPreset} />}
      </main>

      <footer className="hidden md:block py-6 text-center text-xs text-[#937684]">
        燕麦球工坊 · 三层实拍燕麦球配比与冷藏日记
      </footer>

      <nav
        className={`md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-white/92 backdrop-blur-md border-t-2 grid grid-cols-3 items-center ${
          isSweet ? 'border-[#F5C5D9]' : 'border-[#AEE2DF]'
        }`}
        aria-label="移动端导航"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = view === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setView(item.key)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                active
                  ? isSweet
                    ? 'text-[#C85586]'
                    : 'text-[#3C9E9A]'
                  : 'text-[#937684]'
              }`}
            >
              <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2.3 : 1.75} />
              <span className="text-[11px] font-bold leading-none">
                {item.label}
                {item.key === 'fridge' && totalBallsInFridge > 0
                  ? ` ${totalBallsInFridge}`
                  : ''}
              </span>
            </button>
          );
        })}
      </nav>

      {toast && (
        <div
          role="status"
          className={`fixed bottom-18 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full text-white text-xs font-bold shadow-lg whitespace-nowrap animate-salon-in ${
            isSweet ? 'bg-[#723652]' : 'bg-[#2D6E6B]'
          }`}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
