import React, { useEffect, useState } from 'react';
import { BreathingPattern } from '../types';
import { BREATHING_PATTERNS } from '../constants';
import SafetyModal from './SafetyModal';
import PatternDetailModal from './PatternDetailModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Info, Clock, Zap } from 'lucide-react';
import { getTotalMinutes, getStreak } from '../utils/storage';
import PatternCard from './PatternCard';

interface DashboardProps {
  onSelectPattern: (pattern: BreathingPattern) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectPattern }) => {
  const [showSafety, setShowSafety] = useState(false);
  const [selectedInfoPattern, setSelectedInfoPattern] = useState<BreathingPattern | null>(null);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setTotalMinutes(getTotalMinutes());
    setStreak(getStreak());
  }, []);

  const handleInfoClick = (e: React.MouseEvent, pattern: BreathingPattern) => {
    e.stopPropagation();
    setSelectedInfoPattern(pattern);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden">
      {/* Aurora Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] opacity-60 animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[5%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] opacity-40"></div>
      </div>

      <SafetyModal isOpen={showSafety} onClose={() => setShowSafety(false)} />
      <PatternDetailModal
        pattern={selectedInfoPattern}
        onClose={() => setSelectedInfoPattern(null)}
        onStart={onSelectPattern}
      />

      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-6 lg:px-12 w-full max-w-7xl mx-auto z-10">
        <div className="flex items-center gap-3 text-white">
          <div className="flex items-center justify-center size-10 rounded-xl bg-primary/10 text-primary border border-white/5 backdrop-blur-sm">
            <Wind size={20} />
          </div>
          <h2 className="text-white text-xl font-bold tracking-tight">Breasy</h2>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowSafety(true)}
            className="flex items-center justify-center size-10 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-300"
            title="Safety Guidelines"
          >
            <Info size={20} />
          </button>
          {/* Progress Chips */}
          <div className="hidden md:flex items-center gap-3">
            {streak > 0 && (
              <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 rounded-full border border-orange-500/20 text-sm text-orange-200 animate-pulse-slow">
                <Zap size={16} className="text-orange-500" fill="currentColor" />
                <span>{streak} day streak</span>
              </div>
            )}
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5 text-sm text-gray-300">
              <Clock size={16} className="text-primary" />
              <span>{totalMinutes} mins</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 lg:px-20 z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="w-full max-w-6xl flex flex-col gap-12"
        >

          {/* Hero Heading */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4 text-center items-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Find your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-teal-200 to-blue-400">flow</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-lg mt-4">
              Scientific breathing patterns to help you focus, sleep, and restore balance.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BREATHING_PATTERNS.slice(0, 3).map((pattern) => (
              <PatternCard
                key={pattern.id}
                pattern={pattern}
                onClick={() => onSelectPattern(pattern)}
                onInfo={(e) => handleInfoClick(e, pattern)}
              />
            ))}
            {/* Second Row centered if possible or just grid */}
            <div className="md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:w-2/3 lg:mx-auto">
              {BREATHING_PATTERNS.slice(3).map((pattern) => (
                <PatternCard
                  key={pattern.id}
                  pattern={pattern}
                  onClick={() => onSelectPattern(pattern)}
                  onInfo={(e) => handleInfoClick(e, pattern)}
                />
              ))}
            </div>
          </motion.div>

        </motion.div>
      </main>
    </div>
  );
};

// Sub-component for cleaner code

export default Dashboard;