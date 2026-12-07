import { CONFIG } from './config.js';

export class InputHandler {
  constructor(canvas, world, audio, onRestart) {
    this.canvas = canvas;
    this.world = world;
    this.audio = audio;
    this.onRestart = onRestart;
    this.hoveredHotspot = null;

    this.setupListeners();
  }

  setupListeners() {
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = CONFIG.width / rect.width;
      const scaleY = CONFIG.height / rect.height;
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;

      // Check inventory hover / click area
      if (y >= 690) {
        this.hoveredHotspot = null;
        this.canvas.style.cursor = 'pointer';
        return;
      }

      // Check hotspots
      let found = null;
      for (const h of CONFIG.hotspots) {
        if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
          found = h;
          break;
        }
      }
      this.hoveredHotspot = found;
      this.canvas.style.cursor = found ? 'pointer' : 'default';
    });

    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = CONFIG.width / rect.width;
      const scaleY = CONFIG.height / rect.height;
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;

      if (this.world.state === 'title') {
        this.audio.init();
        this.audio.playClick();
        this.world.state = 'playing';
        return;
      }

      if (this.world.state === 'won') {
        return;
      }

      // Check inventory click (y >= 690)
      if (y >= 690) {
        const slotSize = 75;
        const startX = CONFIG.width / 2 - (4 * slotSize + 3 * 15) / 2;
        const slotY = 702;
        if (y >= slotY && y <= slotY + slotSize) {
          for (let i = 0; i < 4; i++) {
            const sx = startX + i * (slotSize + 15);
            if (x >= sx && x <= sx + slotSize) {
              const itemId = this.world.inventory[i];
              if (itemId) {
                this.audio.playClick();
                this.world.selectItem(itemId);
              }
              break;
            }
          }
        }
        return;
      }

      // Check hotspot click
      if (this.hoveredHotspot) {
        this.audio.playClick();
        this.world.clickHotspot(this.hoveredHotspot.id);
      } else {
        // Just walk Pip to location
        this.audio.playClick();
        this.world.startWalk(x, y + 60); // adjust y to floor level
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'm' || e.key === 'M') {
        this.audio.toggleMute();
      } else if (e.key === 'r' || e.key === 'R') {
        this.audio.playClick();
        if (this.onRestart) this.onRestart();
      } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        if (this.world.state === 'playing') {
          this.world.state = 'title';
        } else if (this.world.state === 'title') {
          this.world.state = 'playing';
        }
      } else if (this.world.state === 'title') {
        this.audio.init();
        this.world.state = 'playing';
      }
    });
  }
}
