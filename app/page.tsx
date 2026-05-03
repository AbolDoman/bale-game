'use client';

import { useEffect, useState, useRef } from 'react';

type GameState = 'idle' | 'playing' | 'finished';

const GAME_DURATION = 10;

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [clickCount, setClickCount] = useState(0);
  const [pulse, setPulse] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Bale?.WebApp) {
      window.Bale.WebApp.ready();
      window.Bale.WebApp.expand();
    }
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  function startGame() {
    setClickCount(0);
    setTimeLeft(GAME_DURATION);
    setGameState('playing');
    setSubmitted(false);

    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          setGameState('finished');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  function handleTap() {
    if (gameState !== 'playing') return;
    setClickCount((c) => c + 1);
    setPulse(true);
    setTimeout(() => setPulse(false), 80);
  }

  function submitScore() {
    if (typeof window === 'undefined' || !window.Bale?.WebApp) {
      alert('این بازی فقط داخل بله کار می‌کنه.');
      return;
    }
    window.Bale.WebApp.sendData(JSON.stringify({ type: 'score', value: clickCount }));
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
        {gameState === 'idle' && (
          <div className="flex flex-col items-center gap-6 text-center">
            <h1 className="text-4xl font-black">کلیک سریع</h1>
            <p className="text-white/80 leading-relaxed">
              ۱۰ ثانیه فرصت داری.
              <br />
              هرچقدر بیشتر کلیک کنی، امتیازت بیشتره.
            </p>
            <button
              onClick={startGame}
              className="mt-4 px-12 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-black text-xl shadow-xl active:scale-95 transition-transform"
            >
              شروع
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center justify-between w-full text-2xl">
              <div className="flex flex-col items-center">
                <span className="text-sm text-white/60">زمان</span>
                <span className="text-5xl font-black tabular-nums">{timeLeft}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm text-white/60">امتیاز</span>
                <span className="text-5xl font-black tabular-nums">{clickCount}</span>
              </div>
            </div>

            <button
              onClick={handleTap}
              className={`w-48 h-48 rounded-full bg-gradient-to-br from-yellow-400 to-red-500 text-black font-black text-3xl shadow-2xl transition-transform ${
                pulse ? 'scale-95' : 'scale-100'
              }`}
            >
              بزن!
            </button>
          </div>
        )}

        {gameState === 'finished' && (
          <div className="flex flex-col items-center gap-6 text-center">
            <h2 className="text-2xl text-white/80">نتیجه</h2>
            <div className="text-8xl font-black tabular-nums">{clickCount}</div>
            <p className="text-white/70">کلیک در {GAME_DURATION} ثانیه</p>

            <div className="flex flex-col gap-3 w-full mt-4">
              {!submitted ? (
                <button
                  onClick={submitScore}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-black font-bold shadow-lg active:scale-95 transition-transform"
                >
                  ثبت رکورد
                </button>
              ) : (
                <div className="px-6 py-3 rounded-2xl bg-emerald-500/30 border border-emerald-300/50 text-emerald-100 font-bold">
                  ثبت شد ✓
                </div>
              )}
              <button
                onClick={startGame}
                className="px-6 py-3 rounded-2xl bg-white/10 border border-white/20 font-bold active:scale-95 transition-transform"
              >
                بازی دوباره
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
