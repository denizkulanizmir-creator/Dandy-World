import { Rect } from '../engine/utils.js';
import { Platform } from '../world/level.js';

export class Enemy implements Rect {
  x: number; y: number;
  w = 36; h = 36;
  baseX: number;
  range: number;
  dir = 1;
  speed = 1.6;
  alive = true;
  animTime = 0;

  constructor(x: number, y: number, range: number) {
    this.x = x; this.y = y;
    this.baseX = x;
    this.range = range;
  }

  update(platforms: Platform[]) {
    if (!this.alive) return;
    this.animTime++;
    this.x += this.dir * this.speed;

    // Devriye sınırı
    if (this.x > this.baseX + this.range) { this.x = this.baseX + this.range; this.dir = -1; }
    if (this.x < this.baseX - this.range) { this.x = this.baseX - this.range; this.dir = 1; }

    // Platform kenarından düşme kontrolü
    const footY = this.y + this.h + 2;
    let onPlatform = false;
    for (const p of platforms) {
      if (this.x + this.w > p.x && this.x < p.x + p.w &&
          footY >= p.y && footY <= p.y + p.h) { onPlatform = true; break; }
    }
    if (!onPlatform) { this.dir *= -1; this.x += this.dir * this.speed * 2; }
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (!this.alive) return;
    const bounce = Math.sin(this.animTime * 0.2) * 2;

    // Gölge
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(this.x + this.w / 2, this.y + this.h + 3, 16, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // "Görgüsüz böcek" gövdesi
    ctx.fillStyle = '#8b0000';
    ctx.beginPath();
    ctx.ellipse(this.x + this.w / 2, this.y + this.h / 2 + bounce, this.w / 2, this.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gözler
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(this.x + 12, this.y + 14 + bounce, 6, 0, Math.PI * 2);
    ctx.arc(this.x + 24, this.y + 14 + bounce, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(this.x + 12 + this.dir * 2, this.y + 14 + bounce, 3, 0, Math.PI * 2);
    ctx.arc(this.x + 24 + this.dir * 2, this.y + 14 + bounce, 3, 0, Math.PI * 2);
    ctx.fill();

    // Kızgın kaşlar
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.x + 7, this.y + 7 + bounce);
    ctx.lineTo(this.x + 16, this.y + 10 + bounce);
    ctx.moveTo(this.x + 29, this.y + 7 + bounce);
    ctx.lineTo(this.x + 20, this.y + 10 + bounce);
    ctx.stroke();
  }
}