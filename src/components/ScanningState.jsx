import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, ShieldAlert, Cpu } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const ScanningState = ({
  onComplete,
  isHyperAnxiety = false,
  t
}) => {
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const [isPausing, setIsPausing] = useState(false);

  const availableLogs = isHyperAnxiety ? t.hyperScanningLogs : t.scanningLogs;

  useEffect(() => {
    let currentLogIndex = 0;
    const logInterval = setInterval(() => {
      if (currentLogIndex < availableLogs.length) {
        const nextLog = availableLogs[currentLogIndex];
        setLogs((prev) => [...prev, nextLog]);
        soundEngine.playScanTick();
        currentLogIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 280);

    return () => clearInterval(logInterval);
  }, [availableLogs]);

  useEffect(() => {
    // Fast fill up to 99%
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 99) {
          const next = prev + Math.floor(Math.random() * 15 + 5);
          return next > 99 ? 99 : next;
        } else {
          clearInterval(progressInterval);
          setIsPausing(true);
          return 99;
        }
      });
    }, 120);

    return () => clearInterval(progressInterval);
  }, []);

  // Handle dramatic 2.0s pause at 99%
  useEffect(() => {
    if (isPausing) {
      const timer = setTimeout(() => {
        setProgress(100);
        setTimeout(() => {
          onComplete();
        }, 300);
      }, 2000); // 2.0s dramatic pause at 99%

      return () => clearTimeout(timer);
    }
  }, [isPausing, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={`w-full max-w-3xl mx-auto px-4 ${isHyperAnxiety ? 'animate-glitch' : ''}`}
    >
      <div className="neo-panel rounded-2xl p-6 border-zinc-800 relative overflow-hidden">
        {/* Header telemetry bar */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Terminal className={`w-5 h-5 ${isHyperAnxiety ? 'text-rose-500 animate-pulse' : 'text-emerald-400'}`} />
            <h3 className="font-mono text-sm font-bold text-white tracking-wider uppercase">
              {t.scanningTitle}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-zinc-500 animate-spin" />
            <span className="font-mono text-xs text-zinc-400">
              {progress}%
            </span>
          </div>
        </div>

        {/* CRT Scanline Screen Container */}
        <div className="neo-panel-inset rounded-xl p-4 min-h-[260px] max-h-[320px] overflow-y-auto crt-scanlines font-mono text-xs sm:text-sm flex flex-col justify-end space-y-2 border border-zinc-900">
          <AnimatePresence>
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className={`flex items-start gap-2 ${
                  log.startsWith('⚠️')
                    ? 'text-rose-400 font-bold'
                    : isHyperAnxiety
                    ? 'text-amber-400'
                    : 'text-emerald-400/90'
                }`}
              >
                <span className="text-zinc-600 select-none">&gt;</span>
                <span>{log}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {isPausing && (
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-amber-400 font-bold flex items-center gap-2 pt-2 border-t border-zinc-900"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>{t.finalizing}</span>
            </motion.div>
          )}
        </div>

        {/* Progress Bar Component */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-xs font-mono text-zinc-400">
            <span>{t.scanningSubtitle}</span>
            <span className="font-bold text-white">{progress}%</span>
          </div>
          <div className="w-full neo-panel-inset h-3 rounded-full overflow-hidden p-0.5">
            <motion.div
              className={`h-full rounded-full transition-all duration-150 ${
                isHyperAnxiety
                  ? 'bg-gradient-to-r from-rose-600 via-amber-500 to-red-600'
                  : 'bg-gradient-to-r from-blue-600 to-emerald-400'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
