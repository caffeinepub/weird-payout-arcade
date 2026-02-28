export interface RoomState {
  code: string;
  host: string;
  players: string[];
  readyStatus: Record<string, boolean>;
  active: boolean;
}

export interface MatchConfig {
  level: number;
  seed: number;
}
