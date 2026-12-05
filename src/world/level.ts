export interface Platform { x: number; y: number; w: number; h: number; color: string; }
export interface CoinSpawn { x: number; y: number; }
export interface EnemySpawn { x: number; y: number; range: number; }
export interface CheckpointSpawn { x: number; y: number; }

export interface LevelData {
  name: string;
  width: number;
  height: number;
  spawn: { x: number; y: number };
  platforms: Platform[];
  coins: CoinSpawn[];
  enemies: EnemySpawn[];
  checkpoints: CheckpointSpawn[];
  goal: { x: number; y: number };
  backgroundColor: [string, string];
}
