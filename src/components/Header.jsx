import React from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, History, Globe, Brain } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const Header = ({
  lang,
  setLang,
  isMuted,
  setIsMuted,
  currentState,
  historyCount,
  onOpenHistory,
  t
}) => {
  const handleSoundToggle = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    if (!muted) soundEngine.playClick();
  };

  const handleLangToggle = (newLang) => {
    soundEngine.playClick();
    setLang(newLang);
  };

  // Determine LED Diode State
  let ledClass = 'led-diode-ready';
  let ledLabel = t.ledReady;
  if (currentState === 'SCANNING') {
    ledClass = 'led-diode-scanning animate-pulse';
    ledLabel = t.ledScanning;
  } else if (currentState === 'HYPER_SCANNING' || currentState === 'HYPER_VERDICT') {
    ledClass = 'led-diode-anxiety animate-ping';
    ledLabel = t.ledAnxiety;
  }

  return (
    <header className="w-full max-w-4xl mx-auto mb-8 px-4 pt-6">
      <div className="neo-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Status Diode */}
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-zinc-950 neo-panel-inset text-blue-400">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Am I Overthinking This?
            </h1>
            <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
              <span className={`w-2 h-2 rounded-full ${ledClass}`} />
              <span className="font-mono tracking-wider text-[10px] uppercase font-semibold text-zinc-300">
                {ledLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Controls: Language Switcher, Sound Toggle, History */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div className="neo-panel-inset p-1 rounded-xl flex items-center gap-1 text-xs">
            <button
              onClick={() => handleLangToggle('en')}
              className={`px-2.5 py-1 rounded-lg font-mono font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => handleLangToggle('tr')}
              className={`px-2.5 py-1 rounded-lg font-mono font-semibold transition-all ${
                lang === 'tr'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              TR
            </button>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={handleSoundToggle}
            className="neo-button-secondary p-2.5 rounded-xl text-zinc-300 hover:text-white transition-all flex items-center gap-1.5 text-xs"
            title={isMuted ? t.soundOff : t.soundOn}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-zinc-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* History Drawer Trigger */}
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenHistory();
            }}
            className="neo-button-secondary p-2.5 rounded-xl text-zinc-300 hover:text-white transition-all relative flex items-center gap-1.5 text-xs font-mono"
            title={t.history}
          >
            <History className="w-4 h-4 text-zinc-400" />
            {historyCount > 0 && (
              <span className="bg-blue-600 text-white font-bold text-[10px] px-1.5 py-0.5 rounded-full">
                {historyCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
