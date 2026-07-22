import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, RotateCcw, Zap, Copy, Check, GlassWater, Building2, Flame, Gauge } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/soundEngine';

export const VerdictState = ({
  inputText,
  isHyper,
  onReanalyzeWithAnxiety,
  onReset,
  onOpenCorporate,
  t
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    soundEngine.playVerdict();
    // Confetti pop for absurd dramatic effect
    try {
      confetti({
        particleCount: isHyper ? 80 : 40,
        spread: 70,
        origin: { y: 0.6 },
        colors: isHyper ? ['#ef4444', '#f59e0b', '#dc2626'] : ['#3b82f6', '#10b981', '#6366f1']
      });
    } catch (e) {}
  }, [isHyper]);

  const handleCopyCard = () => {
    soundEngine.playClick();
    const verdictText = isHyper ? t.badgeHyperYes : t.badgeYes;
    const shareText = `🧠 [Am I Overthinking This? Diagnosis]\nText: "${inputText}"\n${verdictText}\nRemedy: ${t.prescribedRemedyText}`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="w-full max-w-3xl mx-auto px-4"
    >
      {/* Screen Alert Pulse Glow */}
      <div className={`neo-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden ${
        isHyper ? 'border-rose-500/60 shadow-[0_0_50px_rgba(239,68,68,0.2)]' : 'border-blue-500/40'
      }`}>
        {/* Background glow radial */}
        <div className={`absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl ${
          isHyper ? 'bg-rose-600/20' : 'bg-blue-600/15'
        }`} />

        {/* Top Header & Badge */}
        <div className="text-center space-y-4 mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full neo-panel-inset text-xs font-mono font-semibold text-zinc-400">
            <AlertTriangle className={`w-3.5 h-3.5 ${isHyper ? 'text-rose-500' : 'text-amber-400'}`} />
            {t.verdictTitle}
          </span>

          {/* GIANT VERDICT BADGE */}
          <div className="py-4">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.1 }}
              className={`inline-block px-6 py-4 rounded-2xl font-black tracking-tight text-2xl sm:text-4xl uppercase border ${
                isHyper
                  ? 'bg-gradient-to-r from-rose-950 via-red-900 to-amber-950 text-rose-300 border-rose-500/80 shadow-[0_0_30px_rgba(239,68,68,0.4)]'
                  : 'bg-gradient-to-r from-zinc-900 via-blue-950 to-zinc-900 text-blue-400 border-blue-500/50 shadow-2xl'
              }`}
            >
              {isHyper ? t.badgeHyperYes : t.badgeYes}
            </motion.div>

            {isHyper && (
              <p className="text-rose-400 font-mono text-xs sm:text-sm mt-3 font-semibold animate-pulse">
                {t.badgeHyperSubtext}
              </p>
            )}
          </div>
        </div>

        {/* Sub-Metrics Telemetry Box */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <div className="neo-panel-inset rounded-xl p-3 text-center">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">{t.metricOverthink}</div>
            <div className="text-lg font-mono font-bold text-rose-400 mt-1">
              {isHyper ? '99.9%' : '98.7%'}
            </div>
          </div>
          <div className="neo-panel-inset rounded-xl p-3 text-center">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">{t.metricReality}</div>
            <div className="text-lg font-mono font-bold text-amber-400 mt-1">0.001%</div>
          </div>
          <div className="neo-panel-inset rounded-xl p-3 text-center">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">{t.metricCpu}</div>
            <div className="text-lg font-mono font-bold text-red-500 mt-1 flex items-center justify-center gap-1">
              <Flame className="w-4 h-4 text-red-500" />
              {isHyper ? '118°C' : '104°C'}
            </div>
          </div>
          <div className="neo-panel-inset rounded-xl p-3 text-center">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">{t.metricWasted}</div>
            <div className="text-lg font-mono font-bold text-blue-400 mt-1">47 Min</div>
          </div>
        </div>

        {/* Prescribed Remedy Card */}
        <div className="neo-panel-inset rounded-2xl p-5 mb-8 border border-emerald-500/20 bg-emerald-950/10">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase mb-2">
            <GlassWater className="w-4 h-4" />
            {t.prescribedRemedyTitle}
          </div>
          <p className="text-zinc-200 text-sm sm:text-base leading-relaxed font-medium">
            "{t.prescribedRemedyText}"
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {/* Re-analyze with 50% More Anxiety Button */}
          {!isHyper && (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundEngine.playGlitchAlarm();
                onReanalyzeWithAnxiety();
              }}
              className="w-full py-4 px-6 rounded-xl font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-rose-700 via-red-600 to-amber-600 hover:from-rose-600 hover:to-amber-500 text-white shadow-[0_4px_20px_rgba(225,29,72,0.4)] border border-rose-400/50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-white" />
              {t.reanalyzeAnxietyBtn}
            </motion.button>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Reset */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onReset();
              }}
              className="neo-button-secondary py-3 px-4 rounded-xl font-semibold text-xs text-zinc-300 hover:text-white flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.resetBtn}
            </button>

            {/* Corporate HR Converter */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenCorporate();
              }}
              className="neo-button-secondary py-3 px-4 rounded-xl font-semibold text-xs text-zinc-300 hover:text-white flex items-center justify-center gap-2"
            >
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              {t.corporateBtn}
            </button>

            {/* Copy Verdict */}
            <button
              onClick={handleCopyCard}
              className="neo-button-secondary py-3 px-4 rounded-xl font-semibold text-xs text-zinc-300 hover:text-white flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-blue-400" />}
              {copied ? t.copiedText : t.copyVerdictBtn}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
