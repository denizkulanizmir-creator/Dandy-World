import { Input } from './input.js';
import { Camera } from './camera.js';
import { ParticleSystem } from './particles.js';
import { AudioEngine } from './audio.js';
import { rectsOverlap } from './utils.js';
import { Player } from '../entities/player.js';
import { Enemy } from '../entities/enemy.js';
import { Coin } from '../entities/coin.js';
import { Checkpoint } from '../entities/checkpoint.js';
import { Goal } from '../entities/goal.js';
import { LevelData } from '../world/level.js';
import { HUD } from '../world/hud.js';

type GameState = 'playing' | 'dead' | 'levelComplete' | 'gameComplete';

export class Game {
  ctx: CanvasRenderingContext2D;
  width: number; height: number;
  input: Input;
  camera: Camera;
  particles: ParticleSystem;
  audio: AudioEngine;
  hud: HUD;

  player!: Player;
  enemies: Enemy[] = [];
  coins: Coin[] = [];
  checkpoints: Checkpoint[] = [];
  goal!: Goal;
  level!: LevelData;

  score = 0;
  totalCoins = 0;
  collectedCoins = 0;
  levelIndex = 0;
  state: GameState = 'playing';
  stateTimer = 0;
  lastCheckpoint = { x: 0, y: 0 };
  levels: LevelData[];

  constructor(ctx: CanvasRenderingContext2D, width: number, height: number, levels: LevelData[]) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
    this.levels = levels;
    this.input = new Input();
    this.particles = new ParticleSystem();
    this.audio = new AudioEngine();
    this.hud = new HUD();
    this.camera = new Camera(width, height, 100, 100);
    this.loadLevel(0);
  }

  loadLevel(index: number) {
    this.levelIndex = index;
    this.level = this.levels[index];
    this.player = new Player(this.level.spawn.x, this.level.spawn.y);
    this.enemies = this.level.enemies.map(e => new Enemy(e.x, e.y, e.range));
    this.coins = this.level.coins.map(c => new Coin(c.x, c.y));
    this.checkpoints = this.level.checkpoints.map(c => new Checkpoint(c.x, c.y));
    this.goal = new Goal(this.level.goal.x, this.level.goal.y);
    this.camera = new Camera(this.width, this.height, this.level.width, this.level.height);
    this.lastCheckpoint = { ...this.level.spawn };
    this.totalCoins = this.coins.length;
    this.collectedCoins = 0;
    this.state = 'playing';
    this.stateTimer = 0;
  }

  update() {
    if (this.state === 'playing') {
      this.updatePlaying();
    } else {
      this.stateTimer++;
      if (this.stateTimer > 120) {
        if (this.state === 'levelComplete') this.loadLevel(this.levelIndex + 1);
        else if (this.state === 'dead') this.player.respawn(this.lastCheckpoint.x, this.lastCheckpoint.y);
        this.state = 'playing';
        this.stateTimer = 0;
      }
    }
    this.input.endFrame();
  }

  private updatePlaying() {
    const jumpResult = this.player.update(this.input, this.level.platforms);
    if (jumpResult === 'jump') this.audio.jump();
    if (jumpResult === 'doublejump') {
      this.audio.jump();
      this.particles.burst(this.player.x + 16, this.player.y + 48, '#88ddff', 8);
    }

    // Kamera
    this.camera.follow(this.player.x + this.player.w / 2, this.player.y + this.player.h / 2);

    // Paralar
    for (const coin of this.coins) {
      coin.update();
      if (!coin.collected && rectsOverlap(this.player, coin)) {
        coin.collected = true;
        this.score += 10;
        this.collectedCoins++;
        this.audio.coin();
        this.particles.burst(coin.x + 10, coin.y + 10, '#ffd700', 10);
      }
    }

    // Düşmanlar
    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;
      enemy.update(this.level.platforms);
      if (rectsOverlap(this.player, enemy)) {
        if (this.player.vy > 2 && this.player.y + this.player.h - this.player.vy <= enemy.y + 10) {
          enemy.alive = false;
          this.player.vy = -10;
          this.score += 25;
          this.audio.hit();
          this.particles.burst(enemy.x + 18, enemy.y + 18, '#ff3050', 16);
        } else if (this.player.takeDamage()) {
          this.audio.hit();
          this.particles.burst(this.player.x + 16, this.player.y + 24, '#ff3050', 12);
          if (this.player.health <= 0) {
            this.state = 'dead';
            this.stateTimer = 0;
          }
        }
      }
    }

    // Checkpoint
    for (const cp of this.checkpoints) {
      cp.update();
      if (!cp.active && rectsOverlap(this.player, cp)) {
        cp.active = true;
        this.lastCheckpoint = { x: cp.x, y: cp.y };
        this.audio.win();
        this.particles.burst(cp.x + 15, cp.y + 30, '#ffd700', 20);
      }
    }

    // Hedef
    this.goal.update();
    if (rectsOverlap(this.player, this.goal)) {
      this.score += 100;
      this.audio.win();
      for (let i = 0; i < 5; i++) {
        setTimeout(() => this.particles.burst(
          this.goal.x + 25, this.goal.y + 40,
          ['#ffd700', '#ff6b35', '#4ecdc4'][i % 3], 20
        ), i * 100);
      }
      if (this.levelIndex + 1 < this.levels.length) {
        this.state = 'levelComplete';
      } else {
        this.state = 'gameComplete';
      }
      this.stateTimer = 0;
    }

    // Düşme kontrolü
    if (this.player.y > this.level.height + 100) {
      if (this.player.takeDamage()) {
        this.audio.hit();
        if (this.player.health <= 0) {
          this.state = 'dead';
          this.stateTimer = 0;
        } else {
          this.player.respawn(this.lastCheckpoint.x, this.lastCheckpoint.y);
        }
      }
    }

    this.particles.update();
  }

  draw() {
    const ctx = this.ctx;

    // Arkaplan gradyan
    const grad = ctx.createLinearGradient(0, 0, 0, this.height);
    grad.addColorStop(0, this.level.backgroundColor[0]);
    grad.addColorStop(1, this.level.backgroundColor[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Paralaks yıldızlar
    ctx.fillStyle = 'rgba(255, 215, 0, 0.15)';
    for (let i = 0; i < 40; i++) {
      const x = ((i * 137) % this.level.width) - this.camera.x * 0.3;
      const y = (i * 89) % (this.height / 2);
      ctx.beginPath();
      ctx.arc(((x % this.width) + this.width) % this.width, y, 1.5 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    this.camera.apply(ctx);

    // Platformlar
    for (const p of this.level.platforms) {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.fillRect(p.x, p.y + p.h - 4, p.w, 4);
      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.fillRect(p.x, p.y, p.w, 3);
    }

    // Checkpoint'ler
    this.checkpoints.forEach(c => c.draw(ctx));

    // Paralar
    this.coins.forEach(c => c.draw(ctx));

    // Düşmanlar
    this.enemies.forEach(e => e.draw(ctx));

    // Hedef
    this.goal.draw(ctx);

    // Oyuncu
    this.player.draw(ctx);

    // Parçacıklar
    this.particles.draw(ctx);

    ctx.restore();

    // HUD
    this.hud.draw(ctx, this.player, this.score, this.collectedCoins, this.level.name);

    // Durum mesajları
    if (this.state === 'dead') {
      this.drawOverlay('ÖLDÜN!', '#ff3050', 'Yeniden başlıyor...');
    } else if (this.state === 'levelComplete') {
      this.drawOverlay('SEVİYE TAMAM!', '#ffd700', `Skor: ${this.score}`);
    } else if (this.state === 'gameComplete') {
      this.drawOverlay('TEBRİKLER!', '#ffd700', `Züppe Dünyası'nı fethettin! Toplam skor: ${this.score}`);
    }
  }

  private drawOverlay(title: string, color: string, subtitle: string) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = color;
    ctx.font = 'bold 64px Georgia';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, this.width / 2, this.height / 2 - 30);

    ctx.fillStyle = '#f5e6c8';
    ctx.font = '24px Georgia';
    ctx.fillText(subtitle, this.width / 2, this.height / 2 + 40);
  }
}