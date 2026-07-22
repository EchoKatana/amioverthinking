import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Building2, Copy, Check, Mail } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const CorporateConverter = ({
  isOpen,
  onClose,
  rawPanicText,
  lang,
  t
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Corporate Translator Generator
  const generateCorporateEmail = (text, language) => {
    const cleaned = text || (language === 'tr' ? 'Nokta koyup bıraktı.' : 'Left me on read.');

    if (language === 'tr') {
      return `Sayın İlgili,\n\nÖncelikle tarafınıza iletilen konunun takibinde olduğumu bildirmek isterim.\n\nSon iletişimimizdeki "${cleaned}" durumunu değerlendirmiş bulunmaktayız. Ekibimiz olarak süreçte herhangi bir uyumsuzluk yaşanmaması adına durum ile ilgili hizalanmak (sync olmak) isteriz.\n\nKonuyu üst yönetimin ve ortak sinerjimizin gündemine almamız gerekip gerekmediğini teyit etmenizi rica ederim.\n\nİyi çalışmalar,\n[Aşırı Düşünen Profesyonel]`;
    } else {
      return `Dear Colleague,\n\nI hope this email finds you well.\n\nPer my last review regarding "${cleaned}", I wanted to circle back and ensure we are fully aligned on the underlying optics.\n\nI am looping in leadership for visibility to ensure our bandwidth and key deliverables remain uncompromised.\n\nPlease let me know if we need to schedule a quick sync to address any perceived discrepancies.\n\nBest regards,\n[Overthinking Specialist]`;
    }
  };

  const corporateText = generateCorporateEmail(rawPanicText, lang);

  const handleCopy = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(corporateText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="neo-panel w-full max-w-xl rounded-2xl p-6 relative border-zinc-700 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <Building2 className="w-5 h-5" />
              <h3 className="font-mono text-sm font-bold text-white uppercase tracking-wider">
                {t.corporateTitle}
              </h3>
            </div>
            <button
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="text-zinc-500 hover:text-zinc-300 p-1 font-mono text-xs"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-zinc-400 mb-4 font-medium">
            {t.corporateSubtitle}
          </p>

          {/* Raw Panic Input display */}
          <div className="mb-4">
            <span className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">
              {t.rawPanicLabel}
            </span>
            <div className="neo-panel-inset rounded-lg p-2.5 text-xs text-rose-300 font-mono italic">
              "{rawPanicText || t.inputPlaceholder}"
            </div>
          </div>

          {/* Polished Corporate Output */}
          <div className="mb-6">
            <span className="block text-[10px] font-mono text-emerald-400 uppercase mb-1 flex items-center gap-1">
              <Mail className="w-3 h-3" />
              {t.corporateOutputLabel}
            </span>
            <div className="neo-panel-inset rounded-xl p-4 text-xs font-mono text-zinc-200 whitespace-pre-wrap leading-relaxed border border-emerald-500/20">
              {corporateText}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2">
            <button
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="neo-button-secondary py-2.5 px-4 rounded-xl text-xs text-zinc-400 hover:text-white"
            >
              Close
            </button>
            <button
              onClick={handleCopy}
              className="neo-button-primary py-2.5 px-5 rounded-xl text-xs font-bold text-white flex items-center gap-2 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? t.copiedText : t.copyEmailBtn}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
