import React from 'react';
import { SAFETY_WARNINGS } from '../constants';

interface SafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SafetyModal: React.FC<SafetyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-surface-dark border border-white/10 rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">medical_services</span>
            Safety Guidelines
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
          <p className="text-gray-300 text-sm leading-relaxed">
            While breathing exercises are generally safe, please observe the following precautions to ensure a positive experience.
          </p>
          <ul className="space-y-3">
            {SAFETY_WARNINGS.map((warning, index) => (
              <li key={index} className="flex gap-3 text-sm text-gray-400">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                <span>{warning}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-4 border-t border-white/5 flex justify-end">
            <button
              onClick={onClose}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors text-sm"
            >
              I Understand
            </button>
        </div>
      </div>
    </div>
  );
};

export default SafetyModal;
