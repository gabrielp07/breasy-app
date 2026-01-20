import React from 'react';
import { BreathingPattern } from '../types';
import { Info } from 'lucide-react';
import { getIcon } from '../utils/iconMap';

interface PatternCardProps {
    pattern: BreathingPattern;
    onClick: () => void;
    onInfo: (e: React.MouseEvent) => void;
}

const PatternCard: React.FC<PatternCardProps> = ({ pattern, onClick, onInfo }) => {
    const IconComponent = getIcon(pattern.icon);

    return (
        <div
            onClick={onClick}
            className="group relative flex flex-col p-8 rounded-3xl bg-surface-dark border border-white/5 hover:border-primary/40 transition-all duration-500 hover:shadow-glow cursor-pointer h-full justify-between overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>

            <button
                onClick={onInfo}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-primary text-gray-400 hover:text-white transition-all z-20"
            >
                <Info size={18} />
            </button>

            <div className="relative z-10 flex flex-col gap-6">
                <div className="flex justify-between items-start">
                    <div className="size-14 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 border border-white/5 text-2xl font-display">
                        <IconComponent size={28} strokeWidth={1.5} />
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-bold tracking-widest uppercase text-primary-light/80">
                            {pattern.category}
                        </span>
                        <span className="text-[10px] font-bold tracking-widest uppercase text-gray-600">
                            • {pattern.durationMin} MIN
                        </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                        {pattern.name}
                    </h3>
                    <p className="text-gray-400 font-light mt-2 text-sm leading-relaxed line-clamp-2">
                        {pattern.description}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default PatternCard;
