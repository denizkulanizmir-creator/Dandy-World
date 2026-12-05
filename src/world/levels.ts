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

export const LEVEL_1: LevelData = {
  name: 'Züppe Bahçesi',
  width: 3000,
  height: 540,
  spawn: { x: 100, y: 300 },
  backgroundColor: ['#2b1055', '#1982c4'],
  platforms: [
    { x: 0, y: 500, w: 3000, h: 40, color: '#4ecdc4' },
    { x: 400, y: 420, w: 180, h: 20, color: '#ffd700' },
    { x: 700, y: 350, w: 150, h: 20, color: '#ff6b35' },
    { x: 950, y: 420, w: 200, h: 20, color: '#ffd700' },
    { x: 1300, y: 320, w: 180, h: 20, color: '#ff6b35' },
    { x: 1550, y: 450, w: 250, h: 20, color: '#4ecdc4' },
    { x: 1900, y: 380, w: 150, h: 20, color: '#ffd700' },
    { x: 2150, y: 300, w: 200, h: 20, color: '#ff6b35' },
    { x: 2500, y: 420, w: 300, h: 20, color: '#4ecdc4' }
  ],
  coins: [
    { x: 450, y: 380 }, { x: 500, y: 380 }, { x: 550, y: 380 },
    { x: 750, y: 310 }, { x: 800, y: 310 },
    { x: 1000, y: 380 }, { x: 1050, y: 380 }, { x: 1100, y: 380 },
    { x: 1350, y: 280 }, { x: 1400, y: 280 },
    { x: 1600, y: 410 }, { x: 1650, y: 410 }, { x: 1700, y: 410 },
    { x: 1950, y: 340 }, { x: 2200, y: 260 }, { x: 2250, y: 260 },
    { x: 2550, y: 380 }, { x: 2600, y: 380 }, { x: 2650, y: 380 }
  ],
  enemies: [
    { x: 600, y: 460, range: 100 },
    { x: 1100, y: 380, range: 80 },
    { x: 1600, y: 410, range: 120 },
    { x: 2200, y: 260, range: 90 },
    { x: 2600, y: 380, range: 110 }
  ],
  checkpoints: [
    { x: 1400, y: 400 },
    { x: 2450, y: 400 }
  ],
  goal: { x: 2850, y: 420 }
};

export const LEVEL_2: LevelData = {
  name: 'Züppe Kulesi',
  width: 2600,
  height: 540,
  spawn: { x: 100, y: 400 },
  backgroundColor: ['#1a0033', '#6a4c93'],
  platforms: [
    { x: 0, y: 500, w: 600, h: 40, color: '#4ecdc4' },
    { x: 700, y: 460, w: 150, h: 20, color: '#ffd700' },
    { x: 900, y: 400, w: 150, h: 20, color: '#ff6b35' },
    { x: 1100, y: 340, w: 150, h: 20, color: '#ffd700' },
    { x: 1300, y: 280, w: 200, h: 20, color: '#ff6b35' },
    { x: 1550, y: 340, w: 150, h: 20, color: '#ffd700' },
    { x: 1750, y: 400, w: 150, h: 20, color: '#4ecdc4' },
    { x: 1950, y: 460, w: 200, h: 20, color: '#ffd700' },
    { x: 2200, y: 500, w: 400, h: 40, color: '#4ecdc4' }
  ],
  coins: [
    { x: 750, y: 420 }, { x: 950, y: 360 }, { x: 1150, y: 300 },
    { x: 1350, y: 240 }, { x: 1400, y: 240 }, { x: 1450, y: 240 },
    { x: 1600, y: 300 }, { x: 1800, y: 360 }, { x: 2000, y: 420 },
    { x: 2250, y: 460 }, { x: 2300, y: 460 }, { x: 2350, y: 460 }
  ],
  enemies: [
    { x: 400, y: 460, range: 150 },
    { x: 1000, y: 360, range: 60 },
    { x: 1400, y: 240, range: 80 },
    { x: 1800, y: 360, range: 60 },
    { x: 2300, y: 460, range: 100 }
  ],
  checkpoints: [{ x: 1300, y: 240 }],
  goal: { x: 2500, y: 420 }
};

export const LEVELS: LevelData[] = [LEVEL_1, LEVEL_2];