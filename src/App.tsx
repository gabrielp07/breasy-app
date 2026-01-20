import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Session from './components/Session';
import { BreathingPattern } from './types';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [activePattern, setActivePattern] = useState<BreathingPattern | null>(null);

  const handleSelectPattern = (pattern: BreathingPattern) => {
    setActivePattern(pattern);
  };

  const handleExitSession = () => {
    setActivePattern(null);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-white relative">
      {/* Ambient Background Effects (Global) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] opacity-40 mix-blend-screen animate-pulse duration-[8000ms]"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] opacity-30 mix-blend-screen"></div>
      </div>

      <AnimatePresence mode="wait">
        {activePattern ? (
          <motion.div
            key="session"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
          >
            <Session pattern={activePattern} onExit={handleExitSession} />
          </motion.div>
        ) : (
          <motion.div key="dashboard">
            <Dashboard onSelectPattern={handleSelectPattern} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
