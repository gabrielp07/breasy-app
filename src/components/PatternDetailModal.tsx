import React from 'react';
import { BreathingPattern } from '../types';
import { getIcon } from '../utils/iconMap';
import { X, ListOrdered, Sparkles, AlertTriangle, Check, Info, ArrowRight } from 'lucide-react';

interface PatternDetailModalProps {
  pattern: BreathingPattern | null;
  onClose: () => void;
  onStart: (pattern: BreathingPattern) => void;
}

const PatternDetailModal: React.FC<PatternDetailModalProps> = ({ pattern, onClose, onStart }) => {
  if (!pattern) return null;

  const MainIcon = getIcon(pattern.icon);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-md animate-fade-in">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      <div className="bg-surface-dark border border-white/10 rounded-2xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl relative z-10 overflow-hidden animate-slide-up">

        {/* Header */}
        <div className="flex justify-between items-start p-6 md:p-8 border-b border-white/5 bg-white/5">
          <div className="flex gap-4">
            <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shrink-0">
              <MainIcon size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold text-white">{pattern.name}</h3>
                <span className="text-[10px] font-bold tracking-wider uppercase text-primary-light bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                  {pattern.category}
                </span>
              </div>
              <p className="text-gray-400 text-sm">{pattern.description}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors -mr-2 -mt-2 p-2"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar space-y-8">

          {/* Instructions */}
          <section>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <ListOrdered className="text-primary" size={18} />
              How to Practice
            </h4>
            <ol className="space-y-3 relative border-l border-white/10 ml-2 pl-6">
              {pattern.instructions.map((step, idx) => (
                <li key={idx} className="text-gray-300 text-sm leading-relaxed relative">
                  <span className="absolute -left-[31px] top-0 size-5 rounded-full bg-surface-dark border border-white/20 text-[10px] flex items-center justify-center text-gray-500">
                    {idx + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          {/* Benefits */}
          <section>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <Sparkles className="text-primary" size={18} />
              Benefits
            </h4>
            <ul className="grid grid-cols-1 gap-2">
              {pattern.benefits.map((benefit, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-gray-300 bg-white/5 p-3 rounded-lg border border-white/5">
                  <Check className="text-primary-light shrink-0" size={16} />
                  {benefit}
                </li>
              ))}
            </ul>
          </section>

          {/* Precautions */}
          <section>
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <AlertTriangle className="text-orange-400" size={18} />
              Precautions
            </h4>
            <ul className="space-y-2">
              {pattern.precautions.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-gray-400">
                  <Info className="text-orange-400/70 shrink-0" size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer Action */}
        <div className="p-6 border-t border-white/5 bg-black/20 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              onStart(pattern);
              onClose();
            }}
            className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-light text-white text-sm font-bold transition-all shadow-lg hover:shadow-glow flex items-center gap-2"
          >
            <span>Start Session</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatternDetailModal;