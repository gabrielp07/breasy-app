import React, { useEffect, useState, useRef } from 'react';
import { BreathingPattern } from '../types';
import { useBreathingEngine } from '../hooks/useBreathingEngine';
import { saveSession } from '../utils/storage';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Pause, Play, RotateCcw, CheckCircle, Home } from 'lucide-react';

interface SessionProps {
  pattern: BreathingPattern;
  onExit: () => void;
}

const Session: React.FC<SessionProps> = ({ pattern, onExit }) => {
  // --- Local UI State ---
  const [isPreparing, setIsPreparing] = useState(true);
  const [countdown, setCountdown] = useState(3); // Shorter countdown
  const [isActive, setIsActive] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // --- Engine Hook ---
  const { phase, timeLeftInPhase, totalElapsed, isFinished, scale, duration, reset } = useBreathingEngine(pattern, isActive && !isPreparing);

  // --- Audio ---
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      if (isActive && !isMuted && !isFinished) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => console.log("Audio autoplay prevented"));
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isActive, isMuted, isFinished]);

  // --- Countdown Logic ---
  useEffect(() => {
    if (isPreparing && countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    } else if (isPreparing && countdown === 0) {
      setIsPreparing(false);
    }
  }, [isPreparing, countdown]);

  // --- Finish Handling ---
  useEffect(() => {
    if (isFinished) {
      setIsActive(false);
      saveSession(pattern, totalElapsed); // Auto-save
    }
  }, [isFinished, pattern, totalElapsed]);


  // --- Helper Functions ---
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPhaseLabel = () => {
    if (phase === 'Hold') return 'HOLD';
    return phase.toUpperCase();
  };

  // --- Render Views ---

  // 1. Summary View (Session Complete)
  if (isFinished) {
    return (
      <div className="fixed inset-0 z-50 bg-background-dark flex flex-col items-center justify-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-8 p-8 max-w-md w-full text-center"
        >
          <div className="size-24 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2 ring-1 ring-primary/50 shadow-glow">
            <CheckCircle size={48} />
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-2">Session Complete</h2>
            <p className="text-white/60">You've just completed a {pattern.name} session.</p>
          </div>

          <div className="flex gap-8 py-6 border-y border-white/5 w-full justify-center">
            <div className="flex flex-col">
              <span className="text-2xl font-light">{formatTime(totalElapsed)}</span>
              <span className="text-xs uppercase tracking-widest text-primary-light">Duration</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-light">{pattern.category}</span>
              <span className="text-xs uppercase tracking-widest text-primary-light">Focus</span>
            </div>
          </div>

          <button
            onClick={onExit}
            className="flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-light text-white rounded-full transition-all hover:scale-105 shadow-glow"
          >
            <Home size={20} />
            <span className="font-semibold">Back to Dashboard</span>
          </button>
        </motion.div>
      </div>
    );
  }

  // 2. Active Session View
  const getPhaseColor = () => {
    if (phase === 'Inhale') return 'from-teal-900/20 to-background-dark';
    if (phase === 'Exhale') return 'from-indigo-900/20 to-background-dark';
    if (phase === 'Hold') return 'from-purple-900/10 to-background-dark';
    return 'from-background-dark to-background-dark';
  };

  return (
    <div className="fixed inset-0 z-50 bg-background-dark text-white font-display flex flex-col overflow-hidden transition-colors duration-1000">
      {/* Dynamic Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getPhaseColor()} transition-all duration-[3000ms] pointer-events-none z-0`}></div>

      <audio ref={audioRef} loop src="https://cdn.pixabay.com/audio/2022/10/05/audio_686144e667.mp3" preload="auto" />

      {/* Header */}
      <header className="absolute top-0 w-full p-8 flex justify-between items-start z-20">
        <div className="w-10"></div>
        <div className="bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/5 text-sm font-light tabular-nums">
          {formatTime(totalElapsed)} / {pattern.durationMin}:00
        </div>
        <button onClick={onExit} className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
          <X size={24} className="text-white/70" />
        </button>
      </header>

      {/* Visualizer */}
      <main className="flex-1 flex flex-col items-center justify-center relative w-full">
        <div className="relative size-[300px] md:size-[400px] flex items-center justify-center">
          {/* Animated Orbs */}
          <div
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={{
              transform: `scale(${isPreparing ? 1.0 : scale})`,
              transition: `transform ${isPreparing ? 0.5 : duration}s cubic-bezier(0.4, 0.0, 0.2, 1)`
            }}
          >
            <div className="absolute w-full h-full bg-[#2A4A45] opacity-50 organic-shape-1 animate-spin-reverse-slow mix-blend-screen blur-[2px]"></div>
            <div className="absolute w-[90%] h-[90%] bg-primary opacity-40 organic-shape-2 animate-spin-slow mix-blend-screen blur-[10px]"></div>
            <div className="absolute w-[70%] h-[70%] bg-teal-300 opacity-20 organic-shape-3 animate-spin-reverse-slow mix-blend-plus-lighter blur-[20px]"></div>
          </div>

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none">
            {isPreparing ? (
              <div className="text-8xl font-thin tracking-tighter animate-pulse">{countdown}</div>
            ) : (
              <>
                <h2 className="text-xs font-bold tracking-[0.3em] uppercase mb-4 text-primary-light/80">
                  {getPhaseLabel()}
                </h2>
                <div className="text-8xl font-thin tracking-tighter leading-none mb-4 tabular-nums">
                  {timeLeftInPhase}
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Footer Controls */}
      <footer className="absolute bottom-0 w-full pb-12 flex justify-center z-20">
        <div className="flex items-center gap-8 bg-black/30 backdrop-blur-xl px-12 py-5 rounded-full border border-white/10 shadow-2xl">
          <button onClick={() => setIsMuted(!isMuted)} className="text-white/50 hover:text-white transition-colors">
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
          </button>

          {!isPreparing && (
            <button onClick={() => setIsActive(!isActive)} className="size-16 rounded-full bg-primary hover:bg-primary-light flex items-center justify-center text-white shadow-glow hover:scale-105 transition-all">
              {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
            </button>
          )}

          <button onClick={reset} disabled={isPreparing} className={`text-white/50 hover:text-white transition-colors ${isPreparing && 'opacity-20'}`}>
            <RotateCcw size={24} />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Session;