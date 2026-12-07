import { CONFIG } from './config.js';
import { World } from './world.js';
import { Painter } from './paint.js';
import { SoundSystem } from './audio.js';
import { InputHandler } from './input.js';
import { handleQueryParams } from './shots.js';

function initGame() {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const world = new World();
  const painter = new Painter(ctx);
  const audio = new SoundSystem();

  handleQueryParams(world);

  const input = new InputHandler(canvas, world, audio, () => {
    world.init(world.seed);
  });

  let lastTime = performance.now();

  function gameLoop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    world.update(dt);

    ctx.clearRect(0, 0, CONFIG.width, CONFIG.height);

    painter.drawRoom(world);
    painter.drawHUD(world, input.hoveredHotspot);

    if (world.state === 'title') {
      painter.drawTitleScreen();
    } else if (world.state === 'won') {
      painter.drawWinScreen(world);
    }

    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);

  // Self-test state in document.title after 2 seconds
  setTimeout(() => {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot') || 'title';
    const itemsCount = world.inventory.length;
    const lanternState = world.puzzles.lanternLit ? 'lit' : 'unlit';
    document.title = `Pip and the Midnight Clock | shot=${shot} items=${itemsCount} lantern=${lanternState}`;
  }, 2000);
}

window.addEventListener('DOMContentLoaded', initGame);
