import { BreathingPattern } from './types';

export const BREATHING_PATTERNS: BreathingPattern[] = [
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    description: 'A powerful technique to heighten performance and concentration.',
    icon: 'crop_square',
    category: 'FOCUS',
    durationMin: 5,
    inhale: 4,
    holdIn: 4,
    exhale: 4,
    holdOut: 4,
    instructions: [
      "Inhale through your nose slowly for 4 seconds.",
      "Hold your breath inside for 4 seconds.",
      "Exhale through your mouth completely for 4 seconds.",
      "Hold your breath out (empty lungs) for 4 seconds.",
      "Repeat the cycle."
    ],
    benefits: [
      "Heightens performance and concentration.",
      "Regulates the autonomic nervous system.",
      "Lowers blood pressure and cortisol levels.",
      "Used by Navy SEALs for high-stress management."
    ],
    precautions: [
      "If you feel dizzy, resume normal breathing.",
      "Ensure you are in a safe, seated position."
    ]
  },
  {
    id: '4-7-8',
    name: '4-7-8 Relax',
    description: 'Calm the nervous system and prepare the body for deep rest.',
    icon: 'bedtime',
    category: 'SLEEP',
    durationMin: 10,
    inhale: 4,
    holdIn: 7,
    exhale: 8,
    holdOut: 0,
    instructions: [
      "Inhale quietly through the nose for 4 seconds.",
      "Hold the breath for a count of 7 seconds.",
      "Exhale forcefully through the mouth, making a whoosh sound, for 8 seconds.",
      "This completes one cycle. Repeat."
    ],
    benefits: [
      "Acts as a natural tranquilizer for the nervous system.",
      "Reduces anxiety and helps with insomnia.",
      "Improves digestion and lowers heart rate.",
      "Helps manage food cravings."
    ],
    precautions: [
      "If you feel lightheaded, shorten the counts but keep the 4:7:8 ratio.",
      "Do not practice if you have severe respiratory issues without consulting a doctor."
    ]
  },
  {
    id: 'equal-breathing',
    name: 'Equal Breathing',
    description: 'Restore equilibrium with steady, rhythmic inhalation and exhalation.',
    icon: 'graphic_eq',
    category: 'BALANCE',
    durationMin: 7,
    inhale: 5,
    holdIn: 0,
    exhale: 5,
    holdOut: 0,
    instructions: [
      "Inhale through the nose for a count of 5.",
      "Exhale through the nose for a count of 5.",
      "Ensure the length of breath is exactly equal.",
      "Focus on the rhythm and smoothness of the breath."
    ],
    benefits: [
      "Calms the mind and increases focus.",
      "Balances the flow of energy in the body.",
      "Suitable for beginners and advanced practitioners.",
      "Can be done anywhere, anytime."
    ],
    precautions: [
      "Do not force the breath; keep it natural.",
      "Adjust the count (e.g., to 4 or 6) to match your comfort level."
    ]
  },
  {
    id: 'stress-relief',
    name: 'Stress Relief',
    description: 'Extended exhalations to activate the parasympathetic nervous system.',
    icon: 'spa',
    category: 'CALM',
    durationMin: 5,
    inhale: 4,
    holdIn: 0,
    exhale: 6,
    holdOut: 0,
    instructions: [
      "Inhale deeply through your nose for 4 seconds.",
      "Exhale slowly and completely through your mouth for 6 seconds.",
      "Focus on making the exhalation longer than the inhalation.",
      "Relax your shoulders and jaw as you breathe out."
    ],
    benefits: [
      "Activates the parasympathetic nervous system (rest and digest).",
      "Immediately reduces acute stress responses.",
      "Lowers heart rate effectively.",
      "Promotes physical relaxation."
    ],
    precautions: [
      "Avoid hyperventilation; keep the breath slow.",
      "If 4:6 is difficult, try 3:5 initially."
    ]
  },
  {
    id: 'energy-awakening',
    name: 'Energy Awakening',
    description: 'Invigorating pattern to boost alertness and energy levels.',
    icon: 'bolt',
    category: 'ENERGY',
    durationMin: 3,
    inhale: 6,
    holdIn: 0,
    exhale: 2,
    holdOut: 0,
    instructions: [
      "Inhale deeply and fully for 6 seconds.",
      "Exhale sharply and quickly for 2 seconds.",
      "Focus on the influx of oxygen.",
      "Keep the rhythm steady and vigorous."
    ],
    benefits: [
      "Boosts alertness and energy instantly.",
      "Clears the mind of fog.",
      "Warms up the body.",
      "Increases oxygen supply to the brain."
    ],
    precautions: [
      "Do not practice this before bed.",
      "Stop immediately if you feel dizzy or faint.",
      "Avoid if you have high blood pressure or are pregnant."
    ]
  }
];

export const SAFETY_WARNINGS = [
  "Consult your doctor before starting if you have cardiovascular conditions, epilepsy, or respiratory issues.",
  "Stop immediately if you feel dizzy, lightheaded, or uncomfortable.",
  "Ensure you are in a safe, seated or lying position.",
  "Do not practice while driving or operating heavy machinery.",
  "For 'Hold' phases: If you feel strain, resume breathing normally."
];