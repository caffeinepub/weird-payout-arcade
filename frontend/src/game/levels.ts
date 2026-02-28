export interface LevelDefinition {
  name: string;
  objective: string;
  baseReward: number;
  difficulty: number;
}

export const levels: LevelDefinition[] = [
  {
    name: 'Chromatic Chaos',
    objective: 'Survive the color storm',
    baseReward: 100,
    difficulty: 1,
  },
  {
    name: 'Pixel Pandemonium',
    objective: 'Navigate the glitch maze',
    baseReward: 200,
    difficulty: 2,
  },
  {
    name: 'Neon Nightmare',
    objective: 'Escape the electric void',
    baseReward: 300,
    difficulty: 3,
  },
  {
    name: 'Fractal Frenzy',
    objective: 'Break through infinite patterns',
    baseReward: 500,
    difficulty: 4,
  },
  {
    name: 'Quantum Quirk',
    objective: 'Collapse the probability wave',
    baseReward: 800,
    difficulty: 5,
  },
];
