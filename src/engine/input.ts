export class Input {
  keys: Record<string, boolean> = {};
  justPressed: Record<string, boolean> = {};

  constructor() {
    window.addEventListener('keydown', e => {
      if (!this.keys[e.code]) this.justPressed[e.code] = true;
      this.keys[e.code] = true;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    });
    window.addEventListener('keyup', e => { this.keys[e.code] = false; });
  }

  isDown(code: string): boolean { return !!this.keys[code]; }
  wasPressed(code: string): boolean { return !!this.justPressed[code]; }

  endFrame() { this.justPressed = {}; }
}