import { Rect } from '../engine/utils.js';

export class Checkpoint implements Rect {
  x: number; y: number;
  w = 30; h = 60;
  active = false;
  animTime = 0;

  constructor(x: number, y: number) { this.x = x; this.y = y; }

  update() { this.animTime++; }

  draw(ctx: CanvasRenderingContext2D) {
    // Direk
    ctx.fillStyle = this.active ? '#ffd700' : '#666';
    ctx.fillRect(this.x + 12, this.y, 6, this.h);

    // Bayrak
    const wave = Math.sin(this.animTime * 0.1) * 3;
    ctx.fillStyle = this.active ? '#ffd700' : '#444';
    ctx.beginPath();
    ctx.moveTo(this.x + 18, this.y + 5);
    ctx.lineTo(this.x + 45 + wave, this.y + 15);
    ctx.lineTo(this.x + 18, this.y + 25);
    ctx.closePath();
    ctx.fill();

    if (this.active) {
      ctx.shadowColor = '#ffd700';
      ctx.shadowBlur = 20;
      ctx.fillStyle = 'rgba(255,215,0,0.3)';
      ctx.beginPath();
      ctx.arc(this.x + 15, this.y + 30, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
}