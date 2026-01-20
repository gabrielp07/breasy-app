export enum BreathingPhase {
  Inhale = 'Inhale',
  HoldIn = 'Hold',
  Exhale = 'Exhale',
  HoldOut = 'Hold',
}

export interface BreathingPattern {
  id: string;
  name: string;
  description: string;
  icon: string; // Material symbol name
  category: 'FOCUS' | 'SLEEP' | 'BALANCE' | 'CALM' | 'ENERGY';
  durationMin: number;
  
  // Detailed Info
  instructions: string[];
  benefits: string[];
  precautions: string[];

  // Timings in seconds
  inhale: number;
  holdIn: number;
  exhale: number;
  holdOut: number;
}

export interface SessionConfig {
  pattern: BreathingPattern;
}