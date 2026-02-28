export interface GameState {
  level: number;
  score: number;
  progress: number;
  isPlaying: boolean;
  isPaused: boolean;
}

export interface LevelResult {
  level: number;
  score: number;
  reward: number;
  completed: boolean;
}
