import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Rocket, 
  Mountain as MountainIcon, 
  Globe, 
  FlaskConical, 
  Star, 
  Trophy, 
  ChevronLeft, 
  Sparkles, 
  Award,
  Zap,
  Timer,
  Hash,
  BrainCircuit,
  ArrowRight,
  Medal,
  ShieldCheck,
  Lock,
  Lightbulb
} from 'lucide-react';
import { GAME_DATA, World, Difficulty, Question } from './gameData';
import Chinu from './components/Chinu';

// --- Constants ---
const TIMER_MAP: Record<Difficulty, number> = {
  Easy: 30,
  Medium: 20,
  Hard: 15,
  Master: 12,
};

const XP_MAP: Record<Difficulty, number> = {
  Easy: 10,
  Medium: 20,
  Hard: 30,
  Master: 50,
};

const UNLOCK_THRESHOLDS: Record<Difficulty, number> = {
  Easy: 0,
  Medium: 60, // 60% accuracy to unlock
  Hard: 75,   // 75% accuracy to unlock
  Master: 85, // 85% accuracy to unlock
};

// --- Types ---
type GameState = 'start' | 'map' | 'diff_select' | 'world' | 'boss' | 'final' | 'results';
type Expression = 'happy' | 'thinking' | 'excited' | 'oops';

const iconMap: Record<string, any> = {
  Trees: Globe,
  MountainText: MountainIcon,
  Globe,
  FlaskConical,
  BrainCircuit,
  Trophy
};

export default function App() {
  // Persistence
  const [gameState, setGameState] = useState<GameState>('start');
  const [xp, setXp] = useState(() => Number(localStorage.getItem('chinu_xp') || 0));
  const [bestStreak, setBestStreak] = useState(() => Number(localStorage.getItem('chinu_best_streak') || 0));
  const [hints, setHints] = useState(() => Number(localStorage.getItem('chinu_hints') || 3));
  const [unlockedDiffs, setUnlockedDiffs] = useState<Difficulty[]>(() => {
    const saved = localStorage.getItem('chinu_unlocked_diffs');
    return saved ? JSON.parse(saved) : ['Easy'];
  });
  const [accuracyHistory, setAccuracyHistory] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('chinu_accuracy');
    return saved ? JSON.parse(saved) : {};
  });
  const [questionHistory, setQuestionHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('chinu_q_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Session State
  const [activeWorld, setActiveWorld] = useState<World | null>(null);
  const [currentDifficulty, setCurrentDifficulty] = useState<Difficulty>('Easy');
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isBonusActive, setIsBonusActive] = useState(false);
  const [timer, setTimer] = useState(30);
  const [expression, setExpression] = useState<Expression>('happy');
  const [message, setMessage] = useState("");
  const [showHint, setShowHint] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const level = useMemo(() => Math.floor(xp / 200) + 1, [xp]);

  // Saving Persistence
  useEffect(() => {
    localStorage.setItem('chinu_xp', xp.toString());
    localStorage.setItem('chinu_best_streak', bestStreak.toString());
    localStorage.setItem('chinu_hints', hints.toString());
    localStorage.setItem('chinu_unlocked_diffs', JSON.stringify(unlockedDiffs));
    localStorage.setItem('chinu_accuracy', JSON.stringify(accuracyHistory));
    localStorage.setItem('chinu_q_history', JSON.stringify(questionHistory.slice(-50))); // Keep last 50
  }, [xp, bestStreak, hints, unlockedDiffs, accuracyHistory, questionHistory]);

  // --- Advanced Dynamic Question Generator ---
  const generateDynamicQuestion = (base: Question): Question => {
    if (!base.isDynamic) return base;

    // Algebra: ax + b = c
    if (base.topic === 'Algebra') {
      const a = Math.floor(Math.random() * 8) + 2; 
      const x = Math.floor(Math.random() * 12) + 1; 
      const b = Math.floor(Math.random() * 25) + 1;
      const c = a * x + b;
      
      const options = [x, x + Math.floor(Math.random()*3)+1, x - Math.floor(Math.random()*3)-1, x + 5]
        .map(v => Math.max(0, v))
        .filter((v, i, a) => a.indexOf(v) === i)
        .slice(0, 4)
        .sort(() => Math.random() - 0.5)
        .map(String);

      if (options.length < 4) options.push(String(x + 10));

      return {
        ...base,
        text: `Solve for x: ${a}x + ${b} = ${c}`,
        options: options.slice(0, 4),
        correctAnswer: String(x),
        hint: `Subtract ${b} from both sides, then divide by ${a}.`
      };
    }

    // Geometry: Area of Rectangle
    if (base.topic === 'Geometry' && base.id.includes('rect')) {
      const l = Math.floor(Math.random() * 15) + 5;
      const w = Math.floor(Math.random() * 10) + 3;
      const area = l * w;
      
      const options = [area, l + w, 2 * (l + w), area + 10]
        .sort(() => Math.random() - 0.5)
        .map(String);

      return {
        ...base,
        text: `Find the area of a rectangle with length ${l}m and width ${w}m.`,
        options,
        correctAnswer: String(area),
        hint: `Area = Length × Width`
      };
    }

    // Physics: Force Calculation
    if (base.topic === 'Physics' && base.id.includes('force')) {
      const m = Math.floor(Math.random() * 10) + 2;
      const a = Math.floor(Math.random() * 5) + 1;
      const f = m * a;
      
      const options = [f, m + a, m / a, f + 5]
        .sort(() => Math.random() - 0.5)
        .map(String);

      return {
        ...base,
        text: `Calculate the force needed to accelerate a ${m}kg mass at ${a}m/s².`,
        options,
        correctAnswer: String(f),
        hint: `Force = Mass × Acceleration (F=ma)`
      };
    }

    // Sequence Generator
    if (base.topic === 'Sequences') {
      const types = ['add', 'multiply', 'squares'];
      const type = types[Math.floor(Math.random() * types.length)];
      let sequence: number[] = [];
      let next: number = 0;
      let hint: string = '';

      if (type === 'add') {
        const start = Math.floor(Math.random() * 20);
        const step = Math.floor(Math.random() * 10) + 1;
        sequence = [start, start + step, start + 2 * step, start + 3 * step];
        next = start + 4 * step;
        hint = `The sequence increases by ${step} each time.`;
      } else if (type === 'multiply') {
        const start = Math.floor(Math.random() * 4) + 1;
        const factor = Math.floor(Math.random() * 2) + 2;
        sequence = [start, start * factor, start * factor * factor, start * factor * factor * factor];
        next = start * Math.pow(factor, 4);
        hint = `Each number is ${factor} times the previous one.`;
      } else {
        const start = Math.floor(Math.random() * 6) + 1;
        sequence = [start ** 2, (start + 1) ** 2, (start + 2) ** 2, (start + 3) ** 2];
        next = (start + 4) ** 2;
        hint = "These are consecutive perfect squares.";
      }

      const options = [next, next + 2, Math.max(0, next - 4), next + 10]
        .filter((v, i, a) => a.indexOf(v) === i)
        .sort(() => Math.random() - 0.5)
        .map(String);

      return {
        ...base,
        text: `What comes next in this sequence: ${sequence.join(', ')}, ...?`,
        options: options.slice(0, 4),
        correctAnswer: String(next),
        hint
      };
    }

    return base;
  };

  // --- Question Picker Logic (70/20/10 Rule + Strict Anti-Repeat) ---
  const generateSession = (world: World, targetDifficulty: Difficulty, isBoss = false) => {
    // Marathon Mode: Collective pool from all worlds
    let all = world.id === 'marathon' 
      ? GAME_DATA.flatMap(w => w.questions)
      : world.questions;

    const diffs: Difficulty[] = ['Easy', 'Medium', 'Hard', 'Master'];
    const currentIdx = diffs.indexOf(targetDifficulty);
    
    // Performance based nudge: if accuracy was low (<60%), drop difficulty
    const key = `${world.id}_${targetDifficulty}`;
    const lastAccuracy = accuracyHistory[key] || 100;
    
    let effectiveTarget = targetDifficulty;
    if (lastAccuracy < 60 && currentIdx > 0) {
      effectiveTarget = diffs[currentIdx - 1] as Difficulty;
    }

    const prevDiff = diffs[Math.max(0, diffs.indexOf(effectiveTarget) - 1)];
    const nextDiff = diffs[Math.min(3, diffs.indexOf(effectiveTarget) + 1)];

    const filterBy = (d: Difficulty) => all.filter(q => q.difficulty === d);
    
    // Memory Buffer Logic: Prioritize questions NOT used in the last 50
    const getPool = (pool: Question[], count: number) => {
      // 1. Separate unseen/fresh questions from history
      const unused = pool.filter(q => !questionHistory.includes(q.id));
      
      // 2. Fallback to older ones if needed
      const sourcePool = unused.length >= count ? unused : pool.sort((a, b) => {
        const idxA = questionHistory.indexOf(a.id);
        const idxB = questionHistory.indexOf(b.id);
        return idxA - idxB; 
      });
      
      return [...sourcePool]
        .sort(() => Math.random() - 0.5)
        .slice(0, count)
        .map(q => {
          const qProc = generateDynamicQuestion(q);
          return {
            ...qProc,
            options: [...qProc.options].sort(() => Math.random() - 0.5) 
          };
        });
    };
    
    if (isBoss) {
      const bossPool = [...filterBy('Hard'), ...filterBy('Master')];
      return getPool(bossPool, 5);
    }

    // Marathon Logic: Ensure subject rotation if in marathon mode
    let sessionMix: Question[] = [];
    if (world.id === 'marathon') {
      // Try to get one from each subject
      const subjects = ['Math', 'Science', 'Logic', 'Geography', 'Puzzle'];
      subjects.forEach(sub => {
        const subPool = filterBy(effectiveTarget).filter(q => q.subject === sub);
        if (subPool.length > 0) {
          sessionMix.push(...getPool(subPool, 1));
        }
      });
      // Fill the rest
      const remaining = 10 - sessionMix.length;
      sessionMix.push(...getPool(filterBy(effectiveTarget), remaining));
    } else {
      sessionMix = [
        ...getPool(filterBy(effectiveTarget), 7),
        ...getPool(filterBy(prevDiff as Difficulty), 2),
        ...getPool(filterBy(nextDiff as Difficulty), 1),
      ];
    }

    sessionMix = sessionMix.sort(() => Math.random() - 0.5);

    // Final Padding
    if (sessionMix.length < 10) {
      const usedIds = new Set(sessionMix.map(q => q.id));
      const remainingAll = all.filter(q => !usedIds.has(q.id));
      const filler = getPool(remainingAll, 10 - sessionMix.length);
      sessionMix.push(...filler);
    }

    return sessionMix;
  };

  const startSession = (world: World, diff: Difficulty, isBoss = false) => {
    setActiveWorld(world);
    setCurrentDifficulty(diff);
    setSessionQuestions(generateSession(world, diff, isBoss));
    setCurrentQIdx(0);
    setSessionCorrect(0);
    setSessionXP(0);
    setStreak(0);
    
    // Bonus Event Chance (15%)
    const isBonus = !isBoss && Math.random() < 0.15;
    setIsBonusActive(isBonus);
    
    setTimer(isBoss ? 12 : (isBonus ? 8 : TIMER_MAP[diff]));
    setGameState(isBoss ? 'boss' : 'world');
    setExpression(isBonus ? 'excited' : 'happy');
    
    if (isBonus) {
      setMessage("🚀 HYPER DRIVE ACTIVE! Double XP, 8s Timer. GO!");
    } else {
      setMessage(isBoss ? "BOSS CHALLENGE: 5 Questions. No Hints. Go!" : `Targeting ${diff} Excellence 🚀`);
    }
  };

  // Timer Logic
  useEffect(() => {
    if (gameState === 'world' || gameState === 'boss') {
      if (timer > 0) {
        timerRef.current = setTimeout(() => setTimer(t => t - 1), 1000);
      } else {
        handleTimeout();
      }
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [timer, gameState]);

  const handleTimeout = () => {
    setExpression('oops');
    setMessage("Efficiency matters! Time expired.");
    setStreak(0);
    // Track history even on timeout to avoid seeing it again too soon
    if (sessionQuestions[currentQIdx]) {
      setQuestionHistory(prev => [...prev.slice(-49), sessionQuestions[currentQIdx].id]);
    }
    nextQuestion();
  };

  const handleAnswer = (option: string) => {
    const q = sessionQuestions[currentQIdx];
    const isCorrect = option === q.correctAnswer;

    // Track history
    setQuestionHistory(prev => [...prev.slice(-49), q.id]);

    if (isCorrect) {
      let baseXP = XP_MAP[currentDifficulty] || 10;
      const timeBonus = Math.floor(timer / 2);
      const streakBonus = Math.floor(streak / 3) * 10;
      
      // Bonus Multiplier
      if (isBonusActive) {
        baseXP *= 2;
      }
      
      const totalEarned = baseXP + timeBonus + streakBonus;
      setXp(prev => prev + totalEarned);
      setSessionXP(prev => prev + totalEarned);
      setSessionCorrect(prev => prev + 1);
      setStreak(prev => {
        const next = prev + 1;
        if (next > bestStreak) setBestStreak(next);
        // Earn hint every 5 hits
        if (next % 5 === 0) setHints(h => h + 1);
        return next;
      });

      setExpression('excited');
      const bonusText = isBonusActive ? " [HYPER XP! x2]" : "";
      setMessage(streak > 2 ? `${streak + 1}X STREAK! Mastermind.${bonusText}` : `Precise calculation, Aditi!${bonusText}`);
    } else {
      setExpression('oops');
      setMessage("Logical error detected. Refine your process.");
      setStreak(0);
    }

    setTimeout(() => {
      setShowHint(false);
      nextQuestion();
    }, 1200);
  };

  const nextQuestion = () => {
    if (currentQIdx < sessionQuestions.length - 1) {
      setCurrentQIdx(prev => prev + 1);
      setTimer(gameState === 'boss' ? 12 : TIMER_MAP[currentDifficulty]);
      setExpression('happy');
    } else {
      finishSession();
    }
  };

  const finishSession = () => {
    const accuracy = (sessionCorrect / sessionQuestions.length) * 100;
    
    // Update Accuracy History for DDA
    if (activeWorld) {
      const key = `${activeWorld.id}_${currentDifficulty}`;
      setAccuracyHistory(prev => ({ ...prev, [key]: accuracy }));

      // Unlock next difficulty if accuracy threshold met
      const diffs: Difficulty[] = ['Easy', 'Medium', 'Hard', 'Master'];
      const nextIdx = diffs.indexOf(currentDifficulty) + 1;
      if (nextIdx < 4 && accuracy >= UNLOCK_THRESHOLDS[diffs[nextIdx] as Difficulty]) {
        const nextDiff = diffs[nextIdx];
        if (!unlockedDiffs.includes(nextDiff)) {
          setUnlockedDiffs(prev => [...prev, nextDiff]);
          setMessage(`NEW DIFFICULTY UNLOCKED: ${nextDiff}!`);
        }
      }
    }

    // Dynamic Difficulty Adjustment (DDA)
    if (accuracy > 85 && unlockedDiffs.includes(getNextDiff(currentDifficulty))) {
       // Optional: Auto-suggest harder next time
    }

    setGameState('results');
  };

  const getNextDiff = (d: Difficulty): Difficulty => {
    const diffs: Difficulty[] = ['Easy', 'Medium', 'Hard', 'Master'];
    const idx = diffs.indexOf(d);
    return idx < 3 ? diffs[idx + 1] : d;
  };

  const useHint = () => {
    if (hints > 0 && !showHint && gameState !== 'boss' && currentDifficulty !== 'Master') {
      setHints(h => h - 1);
      setShowHint(true);
      setExpression('thinking');
    }
  };

  const getRank = () => {
    if (level < 5) return "Beginner Explorer";
    if (level < 10) return "Smart Learner";
    if (level < 20) return "Logic Architect";
    return "Omniscient Genius";
  };

  return (
    <div className="min-h-screen bg-app-bg font-sans text-app-text selection:bg-primary/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        
        {/* START SCREEN */}
        {gameState === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden bg-app-bg px-6"
          >
            {/* Soft Floating Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-20 left-20 w-32 h-32 bg-secondary/10 rounded-[3rem] blur-xl"
            />
            <motion.div 
              animate={{ y: [0, 30, 0], rotate: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute bottom-20 right-20 w-48 h-48 bg-accent/10 rounded-full blur-xl"
            />
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/5 rounded-[50%_50%_30%_70%/50%_50%_70%_30%] blur-3xl"
            />

            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#A29BFE,transparent_50%)]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/20 rounded-full animate-pulse" />
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="relative z-10 flex flex-col items-center text-center max-w-3xl w-full"
            >
               <Chinu expression="happy" />
               <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter mt-8 md:mt-12 mb-4 md:mb-6 text-app-text uppercase">
                 CHINU <span className="text-primary">DYNAMIC</span>
               </h1>
               <p className="text-lg md:text-xl text-app-text/60 mb-8 md:mb-12 font-medium max-w-lg px-4">
                 Adaptive Academic Adventure for Aditi 🧠 <br className="hidden sm:block" />
                 Dynamic difficulty. Logic-based progression. Pro mindset.
               </p>

               <button
                 onClick={() => setGameState('map')}
                 className="group relative px-8 py-4 md:px-12 md:py-5 bg-primary hover:bg-primary/90 text-white font-black text-xl md:text-2xl rounded-2xl md:rounded-3xl shadow-[0_20px_40px_-10px_rgba(162,155,254,0.4)] transition-all flex items-center gap-4 active:scale-95"
               >
                 <Rocket className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                 INITIATE ENGINE
               </button>

               <div className="mt-12 md:mt-16 flex gap-8 md:gap-12 text-app-text/40 font-bold uppercase tracking-widest text-[10px] md:text-xs">
                 <div className="flex flex-col gap-1">
                   <span>Rank</span>
                   <span className="text-app-text text-lg font-black">{getRank()}</span>
                 </div>
                 <div className="w-px h-10 bg-app-text/10" />
                 <div className="flex flex-col gap-1">
                   <span>Experience</span>
                   <span className="text-app-text text-lg font-black">{xp} XP</span>
                 </div>
               </div>
            </motion.div>
          </motion.div>
        )}

        {/* MAP / SECTOR SELECT */}
        {gameState === 'map' && (
          <motion.div
            key="map"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 md:p-12 max-w-7xl mx-auto min-h-screen relative"
          >
             {/* Decorative Background Elements */}
             <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
             <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

             <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 relative z-10">
                <div>
                   <div className="flex items-center gap-2 text-primary font-black text-xs md:text-sm tracking-widest uppercase mb-2">
                     <Medal className="w-4 h-4" /> Sector Management
                   </div>
                   <h2 className="text-3xl md:text-5xl font-black text-app-text">Choose Sector</h2>
                </div>
                <div className="flex items-center gap-4 md:gap-8 bg-white border-4 border-white soft-shadow p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl w-full md:w-auto overflow-x-auto">
                   <div className="flex items-center gap-3">
                      <Star className="text-accent fill-accent w-5 h-5 md:w-6 md:h-6" />
                      <span className="text-2xl font-black">{xp} XP</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <Lightbulb className="text-accent flex items-center fill-accent w-5 h-5 md:w-6 md:h-6" />
                      <span className="text-2xl font-black">{hints} Hints</span>
                   </div>
                </div>
             </header>

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
               {GAME_DATA.map(world => {
                const WorldIcon = iconMap[world.icon];
                return (
                  <motion.button
                    key={world.id}
                    whileHover={{ scale: 1.02, y: -4 }}
                    onClick={() => { setActiveWorld(world); setGameState('diff_select'); }}
                    className="bg-white border-4 border-white p-6 md:p-10 rounded-3xl md:rounded-5xl text-left group transition-all relative overflow-hidden soft-shadow"
                  >
                    <div className="absolute top-0 right-0 p-6 md:p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                      {WorldIcon && <WorldIcon className="w-16 h-16 md:w-[120px] md:h-[120px]" />}
                    </div>
                    <div className="bg-primary/20 w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-8">
                      {WorldIcon && <WorldIcon className="text-primary w-6 h-6 md:w-8 md:h-8" />}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 group-hover:text-primary transition-colors">{world.name}</h3>
                    <p className="text-app-text/60 text-sm md:text-lg font-medium leading-relaxed">{world.description}</p>
                  </motion.button>
                );
              })}
             </div>
          </motion.div>
        )}

        {/* DIFFICULTY SELECT */}
        {gameState === 'diff_select' && activeWorld && (
          <motion.div
            key="diff"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-app-bg flex flex-col items-center justify-center p-6"
          >
             <button 
               onClick={() => setGameState('map')}
               className="absolute top-10 left-10 text-app-text/40 hover:text-app-text flex items-center gap-2 font-black tracking-widest uppercase text-xs"
             >
               <ChevronLeft className="w-5 h-5" /> Back to Sectors
             </button>

             <div className="text-center mb-8 md:mb-16">
                <h2 className="text-3xl md:text-5xl font-black mb-4">Set Difficulty</h2>
                <p className="text-app-text/40 text-sm md:text-xl font-bold uppercase tracking-wider">Higher difficulty yields more XP</p>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full max-w-6xl">
               {(['Easy', 'Medium', 'Hard', 'Master'] as Difficulty[]).map(d => {
                 const isUnlocked = unlockedDiffs.includes(d);
                 const acc = accuracyHistory[`${activeWorld.id}_${d}`];
                 return (
                   <motion.button
                     key={d}
                     disabled={!isUnlocked}
                     onClick={() => startSession(activeWorld, d)}
                     whileHover={isUnlocked ? { scale: 1.05, y: -5 } : {}}
                     className={`p-6 md:p-8 rounded-3xl md:rounded-5xl border-4 flex flex-col items-center text-center transition-all ${
                       isUnlocked 
                       ? 'bg-white border-white soft-shadow hover:border-primary/20' 
                       : 'bg-white/50 border-white/20 opacity-50 grayscale cursor-not-allowed'
                     }`}
                   >
                      <div className="mb-4 md:mb-6 p-4 md:p-5 bg-app-bg rounded-2xl md:rounded-3xl text-primary">
                        {isUnlocked ? <ShieldCheck size={28} /> : <Lock size={28} />}
                      </div>
                      <h4 className="text-xl md:text-2xl font-black mb-2 uppercase tracking-tighter">{d}</h4>
                      <p className="text-app-text/40 font-black text-[9px] md:text-[10px] tracking-widest mb-4">
                        {TIMER_MAP[d]}s • {XP_MAP[d]} XP
                      </p>
                      {acc !== undefined && (
                        <div className="mt-auto pt-4 w-full border-t border-app-text/5">
                           <span className="text-secondary font-black text-xs uppercase tracking-tighter">Best: {acc.toFixed(0)}%</span>
                        </div>
                      )}
                      {!isUnlocked && (
                        <div className="mt-auto px-4 py-2 bg-app-text/5 rounded-full text-[9px] font-black tracking-widest text-app-text/30 uppercase">
                          Unlock at {UNLOCK_THRESHOLDS[d]}% Accuracy
                        </div>
                      )}
                   </motion.button>
                 );
               })}
             </div>

             {unlockedDiffs.length >= 2 && (
               <button
                 onClick={() => startSession(activeWorld, 'Master', true)}
                 className="mt-12 px-10 py-5 bg-accent/20 border-accent/20 border-4 text-accent font-black text-xl rounded-3xl transition-all flex items-center gap-3 hover:bg-accent/30"
               >
                 <Zap className="fill-accent" /> BOSS SPRINT CHALLENGE
               </button>
             )}
          </motion.div>
        )}

        {/* WORLD VIEW / QUIZ */}
        {(gameState === 'world' || gameState === 'boss') && activeWorld && (
          <motion.div
            key="active"
            className={`fixed inset-0 z-[60] bg-app-bg p-4 md:p-12 flex flex-col overflow-y-auto transition-all ${isBonusActive ? 'border-[16px] border-accent/20' : ''}`}
          >
             <header className="flex justify-between items-center mb-6 md:mb-10 gap-3 max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-2 md:gap-4">
                   <button
                      onClick={() => setGameState('map')}
                      className="bg-white p-3 md:p-4 rounded-2xl md:rounded-3xl soft-shadow border-4 border-white hover:text-primary transition-colors"
                   >
                      <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                   </button>
                   <div className="bg-white p-3 md:p-4 rounded-2xl md:rounded-3xl flex items-center gap-2 md:gap-3 soft-shadow border-4 border-white">
                      <Timer className={`w-5 h-5 md:w-6 md:h-6 ${timer < 6 ? 'text-accent animate-pulse' : 'text-primary'}`} />
                      <span className="text-lg md:text-2xl font-black tabular-nums">{timer}s</span>
                   </div>
                </div>
                <div className="flex items-center gap-2 md:gap-4">
                   <div className="bg-white px-4 py-3 md:px-6 md:py-4 rounded-2xl md:rounded-3xl border-4 border-white soft-shadow flex items-center gap-2 md:gap-3">
                      <Zap className="text-primary fill-primary w-5 h-5 md:w-6 md:h-6" />
                      <span className="font-black text-lg md:text-xl">{streak}X</span>
                   </div>
                   {gameState !== 'boss' && currentDifficulty !== 'Master' && (
                     <button
                        onClick={useHint}
                        disabled={hints === 0 || showHint}
                        className="bg-primary hover:bg-primary/90 text-white disabled:opacity-50 disabled:grayscale px-4 py-3 md:px-8 md:py-4 rounded-2xl md:rounded-3xl font-black flex items-center gap-2 md:gap-3 transition-all shadow-xl shadow-primary/20 text-xs md:text-base"
                     >
                        <Lightbulb className="fill-white w-4 h-4 md:w-6 md:h-6" /> <span className="hidden sm:inline">HINT ({hints})</span><span className="sm:hidden">{hints}</span>
                     </button>
                   )}
                </div>
             </header>

             <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full relative pt-12 md:pt-0">
                <div className="absolute -top-6 md:-top-16 scale-90 md:scale-110 z-10">
                   <Chinu expression={expression} />
                </div>

                <div className="bg-white p-6 md:p-16 rounded-[2.5rem] md:rounded-5xl border-4 border-white soft-shadow w-full text-center relative overflow-hidden">
                   <div className="absolute top-0 left-0 w-full h-1 md:h-2 bg-app-bg">
                      <motion.div 
                        className="h-full bg-primary"
                        initial={{ width: '100%' }}
                        animate={{ width: `${(timer / (gameState === 'boss' ? 12 : TIMER_MAP[currentDifficulty])) * 100}%` }}
                      />
                   </div>

                   <AnimatePresence mode="wait">
                     <motion.div
                       key={message}
                       initial={{ y: 10, opacity: 0 }}
                       animate={{ y: 0, opacity: 1 }}
                       className="inline-block px-4 py-2 md:px-8 md:py-3 bg-primary/10 text-primary rounded-full mb-6 md:mb-10 font-black tracking-widest uppercase text-[10px] md:text-xs"
                     >
                       {message || "...waiting..."}
                     </motion.div>
                   </AnimatePresence>

                   <h3 className="text-xl md:text-5xl font-black mb-8 md:mb-16 leading-tight max-w-3xl mx-auto">
                     {sessionQuestions[currentQIdx].text}
                   </h3>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                     {sessionQuestions[currentQIdx].options.map(opt => (
                       <button
                         key={opt}
                         onClick={() => handleAnswer(opt)}
                         className="bg-app-bg/50 border-4 border-white p-6 md:p-8 rounded-2xl md:rounded-4xl text-base md:text-xl font-bold hover:border-primary/20 hover:bg-white transition-all text-left flex justify-between items-center group text-app-text soft-shadow"
                       >
                         {opt}
                         <Sparkles className="hidden md:block opacity-0 group-hover:opacity-100 text-primary transition-opacity" />
                       </button>
                     ))}
                   </div>

                   {showHint && (
                     <motion.div 
                       initial={{ opacity: 0, scale: 0.95 }}
                       animate={{ opacity: 1, scale: 1 }}
                       className="mt-12 p-8 bg-secondary/10 rounded-4xl border-4 border-white text-secondary font-bold text-lg italic text-center"
                     >
                       <span className="block text-xs uppercase tracking-widest mb-2 font-black opacity-50">Brain Clue</span>
                       {sessionQuestions[currentQIdx].hint}
                     </motion.div>
                   )}
                </div>
             </div>
          </motion.div>
        )}

        {/* RESULTS SCREEN */}
        {gameState === 'results' && (
          <motion.div
            key="results"
            className="fixed inset-0 z-[70] bg-app-bg flex flex-col items-center justify-center p-6 text-center"
          >
             <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
                <Chinu expression={sessionCorrect > 7 ? 'excited' : 'happy'} />
             </motion.div>

             <h2 className="text-4xl md:text-8xl font-black mt-8 md:mt-12 mb-4 uppercase tracking-tighter underline decoration-primary decoration-4 md:decoration-8 underline-offset-8">SCOREBOARD</h2>
             <p className="text-lg md:text-2xl text-app-text/40 font-bold mb-8 md:mb-12">Performance analysis archived, Master Aditi.</p>

             <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full max-w-5xl mb-12 md:mb-16">
                {[
                  { label: 'Accuracy', val: `${((sessionCorrect / sessionQuestions.length) * 100).toFixed(0)}%`, color: 'text-primary' },
                  { label: 'Intelligence', val: `+${sessionXP} XP`, color: 'text-secondary' },
                  { label: 'Momentum', val: `${streak}X`, color: 'text-accent' },
                  { label: 'Hints Left', val: hints.toString(), color: 'text-primary' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white p-4 md:p-8 rounded-2xl md:rounded-5xl border-4 border-white soft-shadow">
                    <span className="block text-[8px] md:text-[10px] font-black text-app-text/30 uppercase tracking-widest mb-1 md:mb-2">{stat.label}</span>
                    <span className={`text-xl md:text-3xl font-black ${stat.color}`}>{stat.val}</span>
                  </div>
                ))}
             </div>

             <div className="flex flex-col sm:flex-row gap-6">
                <button
                   onClick={() => setGameState('map')}
                   className="px-12 py-5 bg-primary text-white font-black text-2xl rounded-3xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/30"
                >
                   DASHBOARD
                </button>
             </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
