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
import {book, canStore, persist, received} from './utils/storage'
import {decode} from './utils/relay'
import {activeTheme} from './data/campaign'
import {CURATED_RECIPES} from './data/recipes'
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
  const [mode, setMode] = useState<FlavorMode>(decode(received)?.mode||'sweet');
  const [selection, setSelection] = useState<BallSelection>(
    decode(received)?.selection||DEFAULT_SELECTION_BY_MODE.sweet
  );
  const [size, setSize] = useState<BallSize>(decode(received)?.size||40);
  const [count, setCount] = useState<number>(2);

  const [fridgeBalls, setFridgeBalls] = useState<ChilledBall[]>(() =>
    book.balls
  );
  const [tastingLogs, setTastingLogs] = useState<TastingLog[]>(() =>
    book.logs
  );
  const [toast, setToast] = useState<string | null>(null);

  const [storageError,setStorageError]=useState(!canStore)
  const [codeBox,setCodeBox]=useState(false), [code,setCode]=useState('')
  const [round,setRound]=useState(0)
  const [base,setBase]=useState(received)
  const theme=activeTheme()
  const [joined,setJoined]=useState('')
  const enter=(id:string)=>{
    const item=decode(id)
    if(!item)return
    setMode(item.mode);setSize(item.size);setSelection(item.selection)
    setBase(id);setJoined('');setRound(r=>r+1);setView('make');setCodeBox(false);setCode('')
    window.scrollTo(0,0)
  }
  useEffect(()=>{
    if(fridgeBalls===book.balls&&tastingLogs===book.logs)return
    let current=true
    persist({balls:fridgeBalls,logs:tastingLogs}).then(ok=>{if(current)setStorageError(!ok)})
    return ()=>{current=false}
  },[fridgeBalls,tastingLogs])
  useEffect(()=>{window.scrollTo(0,0)},[view])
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
    setMode(nextMode);setBase('');setJoined('');
    setSelection(DEFAULT_SELECTION_BY_MODE[nextMode]);
  };

  const handleApplyPreset = (recipe: CuratedRecipe) => {
    setBase('');setJoined('');setMode(recipe.mode);
    setSelection({ ...recipe.selection });
    setSize(recipe.recommendedOatGrams);
    setView('make');
    notify(`已载入「${recipe.title}」`);
  };

  const handleAddToFridge = ({
    name,
    chillHours,
    moodNote,
  }: {
    name: string;
    chillHours: number;
    moodNote: string;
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
    };
    setFridgeBalls((prev) => [newBatch, ...prev]);
    setView('fridge');
    notify("已放入冰箱");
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
    notify('已跳过模拟计时');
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
    notify("已记录本次评分");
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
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

          <button className="code-button" onClick={()=>setCodeBox(true)}>输配方码</button>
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
        {storageError && view==='fridge' && <p className="warning">本机未确认保存，请先截图。退出可能丢失本次改动。</p>}
        {view === 'make' && (
          <MakeView key={round} base={base} onResetBase={()=>setBase('')}
            activity={joined===theme?.id?theme:null}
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
            onReplay={enter}
            onDeleteLog={id=>setTastingLogs(prev=>prev.filter(x=>x.id!==id))}
            onGoToMake={() => setView('make')}
          />
        )}

        {view === 'menu' && <>
        {theme && <button className="event" onClick={()=>{
          const r=CURATED_RECIPES.find(a=>a.id===theme.recipeId)
          if(r){handleApplyPreset(r);setJoined(theme.id)}
        }}>广告 · {theme.partner} 联合企划<br/>{theme.title} →</button>}
        <MenuView mode={mode} onPickRecipe={handleApplyPreset} /></>}
      </main>

      <footer className="hidden md:block py-6 text-center text-xs text-[#937684]">
        燕麦球工坊 · 三层搭配模拟 · 效果图为 AI 生成或合成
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

      {codeBox && <div role="dialog" aria-modal="true" className="veil"><div className="paper">
        <div className="bar"><strong>接一颗燕麦球</strong><button onClick={()=>{setCodeBox(false);setCode('')}}>关闭</button></div>
        <p>输入卡片上的四位数字，就能还原三层搭配和单颗燕麦量。</p>
        <input aria-label="四位配方码" autoFocus inputMode="numeric" maxLength={4} placeholder="试试 1213" value={code} onChange={e=>setCode(e.target.value.replace(/[^0-9]/g,''))}/>
        {code.length===4&&!decode(code)&&<p>没找到这一颗，请核对卡片上的数字。</p>}
        <button className="act" disabled={!decode(code)} onClick={()=>enter(code)}>还原配方</button>
      </div></div>}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-18 md:bottom-6 left-1/2 -translate-x-1/2 z-[110] px-4 py-2.5 rounded-full text-white text-xs font-bold shadow-lg whitespace-nowrap animate-salon-in ${
            isSweet ? 'bg-[#723652]' : 'bg-[#2D6E6B]'
          }`}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
