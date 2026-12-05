import { Rect } from '../engine/utils.js';

export class Coin implements Rect {
  x: number; y: number;
  w = 20; h = 20;
  collected = false;
  animTime = Math.random() * 100;
  baseY: number;

  constructor(x: number, y: number) {
    this.x = x; this.y = y;
    this.baseY = y;
  }

  update() {
    this.animTime++;
    this.y = this.baseY + Math.sin(this.animTime * 0.08) * 4;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.collected) return;
    const scaleX = Math.abs(Math.cos(this.animTime * 0.08));
    const cx = this.x + this.w / 2;
    const cy = this.y + this.h / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scaleX, 1);

    // Parıltı
    ctx.shadowColor = '#ffd700';
    ctx.shadowBlur = 15;

    // Altın para
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(0, 0, this.w / 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffed4e';
    ctx.beginPath();
    ctx.arc(-2, -2, this.w / 4, 0, Math.PI * 2);
    ctx.fill();

    // "Z" harfi (Züppe)
    ctx.fillStyle = '#b8860b';
    ctx.font = 'bold 12px Georgia';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Z', 0, 1);

    ctx.restore();
  }
}