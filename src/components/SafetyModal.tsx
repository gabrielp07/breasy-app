import React from 'react';
import { SAFETY_WARNINGS } from '../constants';
import { HeartPulse, X, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SafetyModal: React.FC<SafetyModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-surface-dark border border-white/10 rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative z-10 overflow-hidden"
          >
            {/* Background Accent Gradient */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-[80px] rounded-full" />

            <div className="flex justify-between items-center mb-6 relative">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                <HeartPulse className="w-6 h-6 text-primary" />
                Safety Guidelines
              </h3>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 relative max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              <p className="text-gray-300 text-sm leading-relaxed">
                While breathing exercises are generally safe, please observe the following precautions to ensure a positive experience.
              </p>

              <ul className="space-y-4">
                {SAFETY_WARNINGS.map((warning, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-4 text-sm text-gray-400 group"
                  >
                    <div className="mt-0.5 flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary/70 group-hover:text-primary transition-colors" />
                    </div>
                    <span className="leading-relaxed group-hover:text-gray-200 transition-colors">{warning}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex justify-end relative">
              <button
                onClick={onClose}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-primary/20 active:scale-95 text-sm"
              >
                I Understand
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SafetyModal;
