import { Rect, rectsOverlap } from '../engine/utils.js';
import { Input } from '../engine/input.js';
import { Platform } from '../world/level.js';

const GRAVITY = 0.6;
const MAX_FALL = 16;
const MOVE_SPEED = 5;
const JUMP_POWER = -12.5;
const FRICTION = 0.82;
const COYOTE_TIME = 8;
const JUMP_BUFFER = 6;
const MAX_HEALTH = 3;

export class Player implements Rect {
  x: number; y: number;
  w = 32; h = 48;
  vx = 0; vy = 0;
  onGround = false;
  facing = 1;
  coyoteCounter = 0;
  jumpBufferCounter = 0;
  health = MAX_HEALTH;
  maxHealth = MAX_HEALTH;
  invulnTimer = 0;
  animTime = 0;
  doubleJumpAvailable = true;

  constructor(x: number, y: number) { this.x = x; this.y = y; }

  respawn(x: number, y: number) {
    this.x = x; this.y = y;
    this.vx = 0; this.vy = 0;
    this.health = MAX_HEALTH;
    this.invulnTimer = 90;
  }

  update(input: Input, platforms: Platform[]) {
    this.animTime++;
    if (this.invulnTimer > 0) this.invulnTimer--;

    // Yatay hareket
    if (input.isDown('ArrowLeft') || input.isDown('KeyA')) { this.vx = -MOVE_SPEED; this.facing = -1; }
    else if (input.isDown('ArrowRight') || input.isDown('KeyD')) { this.vx = MOVE_SPEED; this.facing = 1; }
    else this.vx *= FRICTION;
    if (Math.abs(this.vx) < 0.1) this.vx = 0;

    // Coyote time
    if (this.onGround) this.coyoteCounter = COYOTE_TIME;
    else if (this.coyoteCounter > 0) this.coyoteCounter--;

    // Jump buffer
    if (input.wasPressed('Space') || input.wasPressed('ArrowUp') || input.wasPressed('KeyW')) {
      this.jumpBufferCounter = JUMP_BUFFER;
    } else if (this.jumpBufferCounter > 0) this.jumpBufferCounter--;

    // Zıplama
    if (this.jumpBufferCounter > 0 && this.coyoteCounter > 0) {
      this.vy = JUMP_POWER;
      this.onGround = false;
      this.coyoteCounter = 0;
      this.jumpBufferCounter = 0;
      this.doubleJumpAvailable = true;
      return 'jump';
    }

    // Çift zıplama
    if (this.jumpBufferCounter > 0 && !this.onGround && this.doubleJumpAvailable) {
      this.vy = JUMP_POWER * 0.9;
      this.doubleJumpAvailable = false;
      this.jumpBufferCounter = 0;
      return 'doublejump';
    }

    // Yerçekimi
    this.vy += GRAVITY;
    if (this.vy > MAX_FALL) this.vy = MAX_FALL;

    // Hareket + çarpışma
    this.x += this.vx;
    for (const p of platforms) {
      if (rectsOverlap(this, p)) {
        if (this.vx > 0) this.x = p.x - this.w;
        else if (this.vx < 0) this.x = p.x + p.w;
        this.vx = 0;
      }
    }

    this.onGround = false;
    this.y += this.vy;
    for (const p of platforms) {
      if (rectsOverlap(this, p)) {
        if (this.vy > 0) {
          this.y = p.y - this.h;
          this.onGround = true;
          this.doubleJumpAvailable = true;
        } else if (this.vy < 0) {
          this.y = p.y + p.h;
        }
        this.vy = 0;
      }
    }

    if (this.x < 0) this.x = 0;
    return null;
  }

  takeDamage(): boolean {
    if (this.invulnTimer > 0) return false;
    this.health--;
    this.invulnTimer = 90;
    this.vy = -8;
    return true;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer / 5) % 2 === 0) return;

    const bounce = this.onGround && Math.abs(this.vx) > 0.5 ? Math.sin(this.animTime * 0.3) * 2 : 0;
    const x = this.x;
    const y = this.y + bounce;

    // Gölge
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(this.x + this.w / 2, this.y + this.h + 4, 16, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gövde (smokin)
    ctx.fillStyle = '#1b1b2f';
    ctx.fillRect(x, y + 16, this.w, this.h - 16);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(x + 12, y + 20, 8, 5); // papyon

    // Kafa
    ctx.fillStyle = '#ffd7a8';
    ctx.beginPath();
    ctx.arc(x + this.w / 2, y + 12, 11, 0, Math.PI * 2);
    ctx.fill();

    // Silindir şapka
    ctx.fillStyle = '#0f0f1a';
    ctx.fillRect(x + 6, y - 6, this.w - 12, 14);
    ctx.fillRect(x + 2, y + 7, this.w - 4, 4);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(x + 6, y + 4, this.w - 12, 3);

    // Gözler
    ctx.fillStyle = '#000';
    ctx.fillRect(x + 12, y + 10, 3, 3);
    ctx.fillRect(x + 20, y + 10, 3, 3);

    // Monokl
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x + 21, y + 11, 4, 0, Math.PI * 2);
    ctx.stroke();
  }
}