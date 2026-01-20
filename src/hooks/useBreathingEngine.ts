import { useState, useEffect, useRef, useCallback } from 'react';
import { BreathingPattern, BreathingPhase } from '../types';

export const useBreathingEngine = (pattern: BreathingPattern, isActive: boolean) => {
    const [phase, setPhase] = useState<BreathingPhase>(BreathingPhase.Inhale);
    const [timeLeftInPhase, setTimeLeftInPhase] = useState(pattern.inhale);
    const [totalElapsed, setTotalElapsed] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    // Scale for animation (1.0 = contracted, 1.3 = user expanded)
    const [scale, setScale] = useState(1.0);
    const [duration, setDuration] = useState(pattern.inhale);

    useEffect(() => {
        if (!isActive || isFinished) return;

        const timer = setInterval(() => {
            setTotalElapsed(prev => prev + 1);

            // Check for total session completion
            if (totalElapsed >= pattern.durationMin * 60) {
                setIsFinished(true);
                return;
            }

            setTimeLeftInPhase(prev => {
                if (prev <= 1) {
                    // Transition Logic
                    return handlePhaseTransition();
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isActive, isFinished, phase, pattern, totalElapsed]);

    const handlePhaseTransition = useCallback(() => {
        let nextDuration = 4;

        switch (phase) {
            case BreathingPhase.Inhale:
                if (pattern.holdIn > 0) {
                    setPhase(BreathingPhase.HoldIn);
                    nextDuration = pattern.holdIn;
                    setScale(1.3); // Keep expanded
                } else {
                    setPhase(BreathingPhase.Exhale);
                    nextDuration = pattern.exhale;
                    setScale(1.0); // Contract
                }
                break;
            case BreathingPhase.HoldIn:
                setPhase(BreathingPhase.Exhale);
                nextDuration = pattern.exhale;
                setScale(1.0); // Contract
                break;
            case BreathingPhase.Exhale:
                if (pattern.holdOut > 0) {
                    setPhase(BreathingPhase.HoldOut);
                    nextDuration = pattern.holdOut;
                    setScale(1.0); // Keep contracted
                } else {
                    setPhase(BreathingPhase.Inhale);
                    nextDuration = pattern.inhale;
                    setScale(1.3); // Expand
                }
                break;
            case BreathingPhase.HoldOut:
                setPhase(BreathingPhase.Inhale);
                nextDuration = pattern.inhale;
                setScale(1.3); // Expand
                break;
        }

        setDuration(nextDuration);
        return nextDuration;
    }, [phase, pattern]);

    const reset = () => {
        setPhase(BreathingPhase.Inhale);
        setTimeLeftInPhase(pattern.inhale);
        setTotalElapsed(0);
        setIsFinished(false);
        setScale(1.3); // Start with inhale
        setDuration(pattern.inhale);
    };

    return {
        phase,
        timeLeftInPhase,
        totalElapsed,
        isFinished,
        scale,
        duration, // for CSS transition
        reset
    };
};
