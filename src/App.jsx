import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { IdleState } from './components/IdleState';
import { ScanningState } from './components/ScanningState';
import { VerdictState } from './components/VerdictState';
import { CorporateConverter } from './components/CorporateConverter';
import { LiveCounterBar } from './components/LiveCounterBar';
import { HistoryDrawer } from './components/HistoryDrawer';
import { translations } from './i18n/translations';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isMuted, setIsMuted] = useState(false);
  const [currentState, setCurrentState] = useState('IDLE'); // IDLE, SCANNING, VERDICT, HYPER_SCANNING, HYPER_VERDICT
  const [inputText, setInputText] = useState('');
  const [history, setHistory] = useState([]);
  const [isCorporateOpen, setIsCorporateOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const t = translations[lang] || translations.en;

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('overthink_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {}
  }, []);

  // Save item to history
  const saveToHistory = (text) => {
    if (!text.trim()) return;
    const newItem = {
      text: text.trim(),
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updated = [newItem, ...history.filter(h => h.text !== text).slice(0, 19)];
    setHistory(updated);
    try {
      localStorage.setItem('overthink_history', JSON.stringify(updated));
    } catch (e) {}
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('overthink_history');
    } catch (e) {}
  };

  // State Transitions
  const handleStartDiagnose = (text) => {
    setInputText(text);
    saveToHistory(text);
    setCurrentState('SCANNING');
  };

  const handleScanComplete = () => {
    setCurrentState('VERDICT');
  };

  const handleReanalyzeWithAnxiety = () => {
    setCurrentState('HYPER_SCANNING');
  };

  const handleHyperScanComplete = () => {
    setCurrentState('HYPER_VERDICT');
  };

  const handleReset = () => {
    setCurrentState('IDLE');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between pb-24 selection:bg-blue-600 selection:text-white relative overflow-hidden">
      {/* Background Glow Overlay */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-950/20 via-zinc-900/10 to-transparent blur-3xl opacity-60" />
      </div>

      {/* App Header */}
      <div>
        <Header
          lang={lang}
          setLang={setLang}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
          currentState={currentState}
          historyCount={history.length}
          onOpenHistory={() => setIsHistoryOpen(true)}
          t={t}
        />

        {/* Core State Container */}
        <main className="container mx-auto py-4">
          <AnimatePresence mode="wait">
            {currentState === 'IDLE' && (
              <IdleState
                key="idle"
                inputText={inputText}
                setInputText={setInputText}
                onStartDiagnose={handleStartDiagnose}
                onOpenCorporate={() => setIsCorporateOpen(true)}
                t={t}
              />
            )}

            {currentState === 'SCANNING' && (
              <ScanningState
                key="scanning"
                onComplete={handleScanComplete}
                isHyperAnxiety={false}
                t={t}
              />
            )}

            {currentState === 'VERDICT' && (
              <VerdictState
                key="verdict"
                inputText={inputText}
                isHyper={false}
                onReanalyzeWithAnxiety={handleReanalyzeWithAnxiety}
                onReset={handleReset}
                onOpenCorporate={() => setIsCorporateOpen(true)}
                t={t}
              />
            )}

            {currentState === 'HYPER_SCANNING' && (
              <ScanningState
                key="hyper_scanning"
                onComplete={handleHyperScanComplete}
                isHyperAnxiety={true}
                t={t}
              />
            )}

            {currentState === 'HYPER_VERDICT' && (
              <VerdictState
                key="hyper_verdict"
                inputText={inputText}
                isHyper={true}
                onReanalyzeWithAnxiety={handleReanalyzeWithAnxiety}
                onReset={handleReset}
                onOpenCorporate={() => setIsCorporateOpen(true)}
                t={t}
              />
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Modals & Drawers */}
      <CorporateConverter
        isOpen={isCorporateOpen}
        onClose={() => setIsCorporateOpen(false)}
        rawPanicText={inputText}
        lang={lang}
        t={t}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={handleClearHistory}
        onSelectHistoryItem={(text) => {
          setInputText(text);
          setCurrentState('IDLE');
        }}
        t={t}
      />

      {/* Sticky Bottom Counter Ticker */}
      <LiveCounterBar t={t} />
    </div>
  );
}
