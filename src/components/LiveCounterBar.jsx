import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Zap, Activity } from 'lucide-react';

export const LiveCounterBar = ({ t }) => {
  const [count, setCount] = useState(14802);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const delta = Math.floor(Math.random() * 4) + 1;
      setCount((prev) => prev + delta);
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 300);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-3 inset-x-0 z-40 px-4 pointer-events-none">
      <div className="max-w-2xl mx-auto neo-panel rounded-2xl p-3 flex items-center justify-between pointer-events-auto border-zinc-800 backdrop-blur-md shadow-2xl">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
          </span>
          <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-300">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <motion.span
              key={count}
              initial={{ scale: 1.2, color: '#f59e0b' }}
              animate={{ scale: 1, color: '#ffffff' }}
              transition={{ duration: 0.3 }}
              className="font-bold text-white text-sm"
            >
              {count.toLocaleString()}
            </motion.span>
            <span>{t.liveTicker}</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 uppercase">
          <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
          <span>{t.liveTickerRate}</span>
        </div>
      </div>
    </div>
  );
};
