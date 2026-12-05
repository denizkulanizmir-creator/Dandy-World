import { Player } from '../entities/player.js';

export class HUD {
  draw(ctx: CanvasRenderingContext2D, player: Player, score: number, coins: number, levelName: string) {
    // Skor paneli
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(10, 10, 220, 70);
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, 220, 70);

    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 16px Georgia';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`SKOR: ${score}`, 22, 20);
    ctx.fillText(`PARA: ${coins}`, 22, 44);

    // Canlar (kalp)
    for (let i = 0; i < player.maxHealth; i++) {
      ctx.fillStyle = i < player.health ? '#ff3050' : '#333';
      this.drawHeart(ctx, 250 + i * 30, 22);
    }

    // Seviye adı
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(960 - 220, 10, 210, 40);
    ctx.strokeStyle = '#ffd700';
    ctx.strokeRect(960 - 220, 10, 210, 40);
    ctx.fillStyle = '#f5e6c8';
    ctx.font = 'bold 16px Georgia';
    ctx.textAlign = 'right';
    ctx.fillText(levelName, 960 - 22, 22);
  }

  private drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number) {
    ctx.beginPath();
    ctx.moveTo(x, y + 6);
    ctx.bezierCurveTo(x, y, x - 8, y, x - 8, y + 6);
    ctx.bezierCurveTo(x - 8, y + 12, x, y + 16, x, y + 20);
    ctx.bezierCurveTo(x, y + 16, x + 8, y + 12, x + 8, y + 6);
    ctx.bezierCurveTo(x + 8, y, x, y, x, y + 6);
    ctx.fill();
  }
}