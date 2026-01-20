import { BreathingPattern } from "../types";

const STORAGE_KEY = 'breasy_history_v1';

export interface SessionRecord {
    id: string;
    date: string; // ISO string
    durationSeconds: number;
    patternId: string;
    patternName: string;
}

export const getStreak = (): number => {
    const streak = localStorage.getItem('breasy_streak');
    return streak ? parseInt(streak, 10) : 0;
};

const updateStreak = () => {
    const lastSessionDate = localStorage.getItem('breasy_last_session_date');
    const today = new Date().toDateString();
    let currentStreak = getStreak();

    if (lastSessionDate === today) {
        // Already practiced today, keep streak
    } else if (lastSessionDate === new Date(Date.now() - 86400000).toDateString()) {
        // Last practice was yesterday, increment
        currentStreak += 1;
    } else {
        // Broken streak (or first time)
        currentStreak = 1;
    }

    localStorage.setItem('breasy_streak', currentStreak.toString());
    localStorage.setItem('breasy_last_session_date', today);
};

export const saveSession = (pattern: BreathingPattern, durationSeconds: number) => {
    try {
        const record: SessionRecord = {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            durationSeconds,
            patternId: pattern.id,
            patternName: pattern.name
        };

        const existing = getHistory();
        const updated = [record, ...existing].slice(0, 50); // Keep last 50
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

        // Update Streak
        updateStreak();

        return record;
    } catch (e) {
        console.error("Failed to save session", e);
        return null;
    }
};

export const getHistory = (): SessionRecord[] => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
};

export const getTotalMinutes = (): number => {
    const history = getHistory();
    const totalSeconds = history.reduce((acc, curr) => acc + curr.durationSeconds, 0);
    return Math.round(totalSeconds / 60);
};
