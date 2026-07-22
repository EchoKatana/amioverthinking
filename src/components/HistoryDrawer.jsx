import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, History, CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const HistoryDrawer = ({
  isOpen,
  onClose,
  history,
  onClearHistory,
  onSelectHistoryItem,
  t
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-xs flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="neo-panel w-full max-w-md h-full p-6 flex flex-col justify-between border-l border-zinc-800"
        >
          <div>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
              <div className="flex items-center gap-2 text-blue-400">
                <History className="w-5 h-5" />
                <h3 className="font-mono text-sm font-bold text-white uppercase tracking-wider">
                  {t.history}
                </h3>
              </div>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                className="text-zinc-500 hover:text-zinc-300 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* History List */}
            {history.length === 0 ? (
              <div className="text-center py-12 text-zinc-500 font-mono text-xs">
                No previous overthinking sessions logged yet.
              </div>
            ) : (
              <div className="space-y-3 max-h-[calc(100vh-180px)] overflow-y-auto pr-1">
                {history.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectHistoryItem(item.text);
                      onClose();
                    }}
                    className="neo-panel-inset rounded-xl p-3 hover:border-blue-500/50 cursor-pointer transition-all space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                      <span>{item.date}</span>
                      <span className="text-rose-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        VERDICT: YES
                      </span>
                    </div>
                    <p className="text-xs text-zinc-200 line-clamp-2 font-medium">
                      "{item.text}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Controls */}
          {history.length > 0 && (
            <div className="border-t border-zinc-800 pt-4">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onClearHistory();
                }}
                className="w-full neo-button-secondary py-2.5 px-4 rounded-xl text-xs text-rose-400 hover:text-rose-300 flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Clear History
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
