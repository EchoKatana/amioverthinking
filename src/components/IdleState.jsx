import React from 'react';
import { motion } from 'motion/react';
import { Zap, Sparkles, Building2, AlertCircle } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const IdleState = ({
  inputText,
  setInputText,
  onStartDiagnose,
  onOpenCorporate,
  t
}) => {
  const handlePresetClick = (presetText) => {
    soundEngine.playClick();
    setInputText(presetText);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    soundEngine.playClick();
    onStartDiagnose(inputText);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-3xl mx-auto px-4"
    >
      {/* Hero Header */}
      <div className="text-center mb-8 relative">
        <div className="absolute inset-0 bg-blue-600/10 blur-3xl rounded-full -z-10" />
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3 drop-shadow-md">
          {t.appTitle}
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto font-medium">
          {t.appSubtitle}
        </p>
      </div>

      {/* Main Input Panel - Dark Neo-Skeuomorphic Box */}
      <div className="neo-panel rounded-2xl p-6 relative">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              {t.inputLabel}
            </label>
            <div className="neo-panel-inset rounded-xl p-3 relative focus-within:ring-2 focus-within:ring-blue-500/50 transition-all">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t.inputPlaceholder}
                rows={4}
                className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 text-sm sm:text-base focus:outline-none resize-none"
              />
              {inputText && (
                <button
                  type="button"
                  onClick={() => setInputText('')}
                  className="absolute top-3 right-3 text-xs text-zinc-500 hover:text-zinc-300 font-mono"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Quick Presets */}
          <div>
            <span className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider mb-2">
              {t.presetHeader}
            </span>
            <div className="flex flex-wrap gap-2">
              {t.presets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handlePresetClick(preset.text)}
                  className="neo-button-secondary text-xs px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white transition-all flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={!inputText.trim()}
              className={`w-full sm:flex-1 py-4 px-6 rounded-xl font-bold text-sm tracking-wide uppercase transition-all flex items-center justify-center gap-2 ${
                inputText.trim()
                  ? 'neo-button-primary text-white cursor-pointer'
                  : 'bg-zinc-800 text-zinc-600 cursor-not-allowed border border-zinc-800'
              }`}
            >
              <Zap className="w-4 h-4 fill-white" />
              {t.diagnoseBtn}
            </motion.button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCorporate();
              }}
              className="w-full sm:w-auto neo-button-secondary py-4 px-5 rounded-xl font-semibold text-xs text-zinc-300 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <Building2 className="w-4 h-4 text-emerald-400" />
              {t.corporateBtn}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};
