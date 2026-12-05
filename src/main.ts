import { Game } from './engine/game.js';
import { LEVELS } from './world/levels.js';

const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

const game = new Game(ctx, canvas.width, canvas.height, LEVELS);

function loop() {
  game.update();
  game.draw();
  requestAnimationFrame(loop);
}

loop();