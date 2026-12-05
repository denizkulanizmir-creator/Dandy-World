import { clamp, lerp } from './utils.js';

export class Camera {
  x = 0;
  y = 0;
  width: number;
  height: number;
  worldWidth: number;
  worldHeight: number;

  constructor(width: number, height: number, worldWidth: number, worldHeight: number) {
    this.width = width;
    this.height = height;
    this.worldWidth = worldWidth;
    this.worldHeight = worldHeight;
  }

  follow(targetX: number, targetY: number) {
    const targetCamX = targetX - this.width / 2;
    const targetCamY = targetY - this.height / 2;
    this.x = lerp(this.x, targetCamX, 0.08);
    this.y = lerp(this.y, targetCamY, 0.08);
    this.x = clamp(this.x, 0, Math.max(0, this.worldWidth - this.width));
    this.y = clamp(this.y, 0, Math.max(0, this.worldHeight - this.height));
  }

  apply(ctx: CanvasRenderingContext2D) {
    ctx.translate(-Math.round(this.x), -Math.round(this.y));
  }
}