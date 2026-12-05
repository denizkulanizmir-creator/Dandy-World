import { Rect } from '../engine/utils.js';

export class Goal implements Rect {
  x: number; y: number;
  w = 50; h = 80;
  animTime = 0;

  constructor(x: number, y: number) { this.x = x; this.y = y; }

  update() { this.animTime++; }

  draw(ctx: CanvasRenderingContext2D) {
    const pulse = Math.sin(this.animTime * 0.08) * 0.15 + 1;

    // Işıltı
    ctx.shadowColor = '#ffd700';
    ctx.shadowBlur = 30 * pulse;
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.shadowBlur = 0;

    // İç çerçeve
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.strokeRect(this.x + 6, this.y + 6, this.w - 12, this.h - 12);

    // Yıldız
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 28px Georgia';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', this.x + this.w / 2, this.y + this.h / 2);
  }
}