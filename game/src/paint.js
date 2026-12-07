import { CONFIG } from './config.js';

export class Painter {
  constructor(ctx) {
    this.ctx = ctx;
  }

  drawRoom(world) {
    const ctx = this.ctx;
    const w = CONFIG.width;
    const h = CONFIG.height;

    // 1. Walls and Wood Paneling Background
    const wallGrad = ctx.createLinearGradient(0, 0, 0, 600);
    wallGrad.addColorStop(0, world.puzzles.lanternLit ? '#32261f' : CONFIG.palette.wallDark);
    wallGrad.addColorStop(1, world.puzzles.lanternLit ? '#4a3629' : CONFIG.palette.wallLight);
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, w, 600);

    // Vertical wooden panel lines
    ctx.strokeStyle = 'rgba(20, 14, 12, 0.4)';
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 120) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 600);
      ctx.stroke();
    }

    // Horizontal ceiling beams
    ctx.fillStyle = '#2c1e16';
    ctx.fillRect(0, 0, w, 40);
    ctx.fillStyle = '#3c291e';
    ctx.fillRect(0, 40, w, 15);

    // 2. Floorboards
    const floorGrad = ctx.createLinearGradient(0, 600, 0, 800);
    floorGrad.addColorStop(0, '#2d1f18');
    floorGrad.addColorStop(1, '#18100c');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, 600, w, 200);

    ctx.strokeStyle = CONFIG.palette.floorLines;
    ctx.lineWidth = 2;
    for (let y = 600; y < 800; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    // Perspective planks
    for (let x = 0; x < w; x += 160) {
      ctx.beginPath();
      ctx.moveTo(x, 600);
      ctx.lineTo(x - 80 + (x / w) * 200, 800);
      ctx.stroke();
    }

    // 3. Arched Window (Moonlight or Dawn)
    ctx.save();
    ctx.beginPath();
    ctx.arc(390, 260, 80, Math.PI, 0, false);
    ctx.lineTo(470, 480);
    ctx.lineTo(310, 480);
    ctx.closePath();
    ctx.clip();

    if (world.state === 'won' || world.puzzles.clockWound) {
      // Dawn sky
      const dawnGrad = ctx.createLinearGradient(310, 150, 310, 480);
      dawnGrad.addColorStop(0, '#e68a5c');
      dawnGrad.addColorStop(0.5, '#f5c26b');
      dawnGrad.addColorStop(1, '#a3c1ad');
      ctx.fillStyle = dawnGrad;
      ctx.fillRect(310, 150, 160, 330);
    } else {
      // Moonlight night sky
      const nightGrad = ctx.createLinearGradient(310, 150, 310, 480);
      nightGrad.addColorStop(0, '#0a1128');
      nightGrad.addColorStop(0.5, '#1b2a4a');
      nightGrad.addColorStop(1, '#2c4059');
      ctx.fillStyle = nightGrad;
      ctx.fillRect(310, 150, 160, 330);

      // Moon
      ctx.fillStyle = CONFIG.palette.moonlight;
      ctx.beginPath();
      ctx.arc(430, 220, 25, 0, Math.PI * 2);
      ctx.fill();

      // Stars
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(340, 180, 2, 2);
      ctx.fillRect(360, 240, 3, 3);
      ctx.fillRect(450, 190, 2, 2);
    }
    ctx.restore();

    // Window Frame
    ctx.strokeStyle = '#3d2b20';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(390, 260, 80, Math.PI, 0, false);
    ctx.lineTo(470, 480);
    ctx.lineTo(310, 480);
    ctx.closePath();
    ctx.stroke();
    // Window crossbars
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(390, 180);
    ctx.lineTo(390, 480);
    ctx.moveTo(310, 330);
    ctx.lineTo(470, 330);
    ctx.stroke();

    // 4. Bookshelf (Hotspot)
    ctx.fillStyle = '#422d20';
    ctx.fillRect(60, 140, 220, 480);
    ctx.strokeStyle = '#2b1c12';
    ctx.lineWidth = 6;
    ctx.strokeRect(60, 140, 220, 480);
    // Shelves & books
    for (let sy = 240; sy < 580; sy += 100) {
      ctx.fillStyle = '#2b1c12';
      ctx.fillRect(65, sy, 210, 12);
      // Colored book spines
      const bookColors = ['#8c2d19', '#2d5986', '#59592d', '#732d73', '#2d7359', '#8c6b19'];
      for (let bx = 80; bx < 250; bx += 22) {
        ctx.fillStyle = bookColors[(bx + sy) % bookColors.length];
        ctx.fillRect(bx, sy - 65, 18, 65);
      }
    }

    // 5. Round Rug
    ctx.fillStyle = '#7a3b3b';
    ctx.beginPath();
    ctx.ellipse(640, 695, 110, 45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#522727';
    ctx.lineWidth = 4;
    ctx.stroke();
    // Rug pattern
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(640, 695, 80, 32, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 6. Workbench and Drawer
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(500, 500, 320, 220);
    ctx.strokeStyle = '#382214';
    ctx.lineWidth = 6;
    ctx.strokeRect(500, 500, 320, 220);
    // Workbench top edge
    ctx.fillStyle = '#6e4529';
    ctx.fillRect(490, 490, 340, 20);

    // Drawer
    ctx.fillStyle = world.puzzles.drawerUnlocked ? '#3a2517' : '#4a3221';
    ctx.fillRect(560, 580, 160, 70);
    ctx.strokeStyle = '#2b1c12';
    ctx.lineWidth = 4;
    ctx.strokeRect(560, 580, 160, 70);
    // Drawer brass handle
    ctx.fillStyle = CONFIG.palette.brass;
    ctx.beginPath();
    ctx.arc(640, 615, 8, 0, Math.PI * 2);
    ctx.fill();

    // 7. Hanging Lantern
    ctx.fillStyle = '#2b1c12';
    ctx.fillRect(700, 40, 6, 80); // chain
    // Lantern body
    ctx.fillStyle = CONFIG.palette.brass;
    ctx.fillRect(670, 120, 70, 100);
    ctx.strokeStyle = '#382214';
    ctx.lineWidth = 4;
    ctx.strokeRect(670, 120, 70, 100);
    // Lantern glass glow
    if (world.puzzles.lanternLit) {
      const glow = ctx.createRadialGradient(705, 170, 10, 705, 170, 220);
      glow.addColorStop(0, 'rgba(255, 180, 80, 0.9)');
      glow.addColorStop(0.5, 'rgba(255, 140, 40, 0.4)');
      glow.addColorStop(1, 'rgba(255, 140, 40, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(705, 170, 220, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffe680';
      ctx.fillRect(680, 135, 50, 70);
    } else {
      ctx.fillStyle = '#3a2d24';
      ctx.fillRect(680, 135, 50, 70);
    }

    // 8. The Great Clock
    const cx = 860, cy = 90, cw = 360, ch = 610;
    ctx.fillStyle = '#422d20';
    ctx.fillRect(cx, cy, cw, ch);
    ctx.strokeStyle = '#2b1c12';
    ctx.lineWidth = 8;
    ctx.strokeRect(cx, cy, cw, ch);

    // Clock Face (Round)
    const faceX = cx + cw / 2;
    const faceY = cy + 220;
    const faceR = 130;
    ctx.fillStyle = '#f5ebd9';
    ctx.beginPath();
    ctx.arc(faceX, faceY, faceR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = CONFIG.palette.brass;
    ctx.lineWidth = 10;
    ctx.stroke();

    // Roman Numerals
    ctx.fillStyle = '#1c1412';
    ctx.font = 'bold 20px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6 - Math.PI / 2;
      const nx = faceX + Math.cos(angle) * (faceR - 25);
      const ny = faceY + Math.sin(angle) * (faceR - 25);
      ctx.fillText(numerals[i], nx, ny);
    }

    // Clock Hands (pointing at 12:00)
    ctx.strokeStyle = '#1c1412';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(faceX, faceY);
    ctx.lineTo(faceX, faceY - 70); // hour
    ctx.moveTo(faceX, faceY);
    ctx.lineTo(faceX, faceY - 95); // minute
    ctx.stroke();
    // Center pin
    ctx.fillStyle = CONFIG.palette.brass;
    ctx.beginPath();
    ctx.arc(faceX, faceY, 8, 0, Math.PI * 2);
    ctx.fill();

    // Pendulum Window below face
    ctx.fillStyle = '#2b1c12';
    ctx.fillRect(faceX - 45, faceY + 50, 90, 180);
    ctx.strokeStyle = CONFIG.palette.brass;
    ctx.lineWidth = 4;
    ctx.strokeRect(faceX - 45, faceY + 50, 90, 180);

    // Swinging Brass Pendulum
    const pAngle = Math.sin(world.crowAnim * 3) * 0.25;
    ctx.save();
    ctx.translate(faceX, faceY + 50);
    ctx.rotate(pAngle);
    ctx.strokeStyle = CONFIG.palette.brass;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 130);
    ctx.stroke();
    ctx.fillStyle = CONFIG.palette.brass;
    ctx.beginPath();
    ctx.arc(0, 130, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Missing gear glint (if not taken)
    if (!world.puzzles.gearTaken && world.puzzles.lanternLit) {
      ctx.fillStyle = CONFIG.palette.brass;
      ctx.beginPath();
      ctx.arc(faceX + 20, faceY + 110, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Bramble the Crow on top of the clock
    const crowX = faceX;
    const crowY = cy + 45;
    ctx.fillStyle = CONFIG.palette.crowBody;
    ctx.beginPath();
    ctx.ellipse(crowX, crowY, 28, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    // Crow head & beak
    ctx.beginPath();
    ctx.arc(crowX + 20, crowY - 12, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = CONFIG.palette.crowBeak;
    ctx.beginPath();
    ctx.moveTo(crowX + 30, crowY - 14);
    ctx.lineTo(crowX + 44, crowY - 10);
    ctx.lineTo(crowX + 30, crowY - 6);
    ctx.closePath();
    ctx.fill();
    // Brass gear eye or adornment on crow
    ctx.fillStyle = CONFIG.palette.brass;
    ctx.beginPath();
    ctx.arc(crowX + 6, crowY - 4, 6, 0, Math.PI * 2);
    ctx.fill();

    // 9. Character: Pip
    this.drawPip(world.pip);

    // 10. Atmospheric Dust Motes
    ctx.fillStyle = 'rgba(255, 220, 150, 0.35)';
    const t = world.crowAnim;
    for (let i = 0; i < 12; i++) {
      const mx = (Math.sin(t * 0.5 + i * 1.5) * 200 + 700 + i * 40) % CONFIG.width;
      const my = (Math.cos(t * 0.7 + i * 2.1) * 100 + 300 + i * 25) % 550;
      ctx.fillRect(mx, my, 3, 3);
    }
  }

  drawPip(pip) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(pip.x, pip.y);

    const bob = pip.walking ? Math.sin(pip.animTime) * 4 : 0;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 15, 18, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body / Apron
    ctx.fillStyle = '#3a2d24'; // trousers / boots
    ctx.fillRect(-8, -20 + bob, 6, 25);
    ctx.fillRect(2, -20 + bob, 6, 25);

    ctx.fillStyle = '#8c6b51'; // shirt / tunic
    ctx.fillRect(-12, -55 + bob, 24, 38);

    // Apron
    ctx.fillStyle = '#d9d2c5';
    ctx.fillRect(-9, -45 + bob, 18, 30);

    // Red Scarf
    ctx.fillStyle = CONFIG.palette.redScarf;
    ctx.fillRect(-14, -60 + bob, 28, 10);
    if (pip.facing === 'left') {
      ctx.fillRect(-22, -55 + bob, 12, 20);
    } else {
      ctx.fillRect(10, -55 + bob, 12, 20);
    }

    // Head
    ctx.fillStyle = CONFIG.palette.pipSkin;
    ctx.beginPath();
    ctx.arc(0, -70 + bob, 12, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = CONFIG.palette.pipHair;
    ctx.beginPath();
    ctx.arc(0, -74 + bob, 12, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  drawHUD(world, hoveredHotspot) {
    const ctx = this.ctx;
    const w = CONFIG.width;
    const h = CONFIG.height;

    // 1. Dialogue Box
    if (world.dialogue && world.dialogueTimer > 0) {
      ctx.fillStyle = CONFIG.palette.textBg;
      ctx.fillRect(140, 615, 1000, 65);
      ctx.strokeStyle = CONFIG.palette.textBorder;
      ctx.lineWidth = 3;
      ctx.strokeRect(140, 615, 1000, 65);

      ctx.fillStyle = CONFIG.palette.textFg;
      ctx.font = '18px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(world.dialogue, 165, 647);
    }

    // 2. Inventory Strip
    ctx.fillStyle = CONFIG.palette.inventoryBg;
    ctx.fillRect(0, 690, w, 110);
    ctx.strokeStyle = CONFIG.palette.inventoryBorder;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 690);
    ctx.lineTo(w, 690);
    ctx.stroke();

    // Inventory Slots (show 4 slots)
    const slotSize = 75;
    const startX = w / 2 - (4 * slotSize + 3 * 15) / 2;
    const slotY = 702;

    const itemNames = {
      brassKey: 'Brass Key',
      oilCan: 'Oil Can',
      matches: 'Matches',
      missingGear: 'Missing Gear'
    };

    for (let i = 0; i < 4; i++) {
      const sx = startX + i * (slotSize + 15);
      const itemId = world.inventory[i];
      const isSelected = itemId && world.selectedItem === itemId;

      ctx.fillStyle = isSelected ? CONFIG.palette.slotSelected : CONFIG.palette.slotBg;
      ctx.fillRect(sx, slotY, slotSize, slotSize);
      ctx.strokeStyle = isSelected ? CONFIG.palette.brass : CONFIG.palette.inventoryBorder;
      ctx.lineWidth = isSelected ? 3 : 2;
      ctx.strokeRect(sx, slotY, slotSize, slotSize);

      if (itemId) {
        // Draw icon representation for item
        ctx.fillStyle = CONFIG.palette.textFg;
        ctx.font = 'bold 12px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Simple graphical cue inside slot
        if (itemId === 'brassKey') {
          ctx.fillStyle = CONFIG.palette.brass;
          ctx.beginPath();
          ctx.arc(sx + slotSize/2, slotY + slotSize/2 - 6, 10, 0, Math.PI*2);
          ctx.fill();
          ctx.fillRect(sx + slotSize/2 - 3, slotY + slotSize/2 + 4, 6, 16);
        } else if (itemId === 'oilCan') {
          ctx.fillStyle = '#8c8c9e';
          ctx.fillRect(sx + slotSize/2 - 12, slotY + slotSize/2 - 10, 24, 28);
          ctx.fillStyle = CONFIG.palette.brass;
          ctx.fillRect(sx + slotSize/2 - 4, slotY + slotSize/2 - 22, 8, 12);
        } else if (itemId === 'matches') {
          ctx.fillStyle = '#7a4f29';
          ctx.fillRect(sx + slotSize/2 - 16, slotY + slotSize/2 - 12, 32, 24);
          ctx.fillStyle = '#cc2929';
          ctx.fillRect(sx + slotSize/2 - 12, slotY + slotSize/2 - 8, 6, 6);
        } else if (itemId === 'missingGear') {
          ctx.fillStyle = CONFIG.palette.brass;
          ctx.beginPath();
          ctx.arc(sx + slotSize/2, slotY + slotSize/2, 18, 0, Math.PI*2);
          ctx.fill();
          ctx.fillStyle = CONFIG.palette.slotBg;
          ctx.beginPath();
          ctx.arc(sx + slotSize/2, slotY + slotSize/2, 8, 0, Math.PI*2);
          ctx.fill();
        }

        ctx.fillStyle = CONFIG.palette.textFg;
        ctx.font = '11px system-ui, sans-serif';
        ctx.fillText(itemNames[itemId], sx + slotSize/2, slotY + slotSize - 10);
      }
    }

    // 3. Hover Tooltip
    if (hoveredHotspot) {
      ctx.fillStyle = 'rgba(15, 11, 10, 0.85)';
      ctx.strokeStyle = CONFIG.palette.brass;
      ctx.lineWidth = 1;
      const label = world.selectedItem ? `Use ${itemNames[world.selectedItem]} on ${hoveredHotspot.name}` : hoveredHotspot.name;
      ctx.font = '14px system-ui, sans-serif';
      const textWidth = ctx.measureText(label).width;
      
      // Follow mouse cursor roughly or render top-left
      ctx.fillRect(20, 20, textWidth + 24, 32);
      ctx.strokeRect(20, 20, textWidth + 24, 32);

      ctx.fillStyle = CONFIG.palette.textFg;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 32, 36);
    }
  }

  drawTitleScreen() {
    const ctx = this.ctx;
    const w = CONFIG.width;
    const h = CONFIG.height;

    ctx.fillStyle = 'rgba(13, 13, 18, 0.82)';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = CONFIG.palette.brass;
    ctx.font = 'bold 54px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText("Pip and the Midnight Clock", w / 2, h / 2 - 80);

    ctx.fillStyle = '#bfa89b';
    ctx.font = '22px system-ui, sans-serif';
    ctx.fillText("Master Tobin has vanished. The Great Clock is frozen at midnight.", w / 2, h / 2 - 15);
    ctx.fillText("Wake the lantern, find the missing gear, and wind time forward before midnight claims the town.", w / 2, h / 2 + 25);

    ctx.fillStyle = '#f5ebd9';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText("Click anywhere or press any key to begin", w / 2, h / 2 + 110);
  }

  drawWinScreen(world) {
    const ctx = this.ctx;
    const w = CONFIG.width;
    const h = CONFIG.height;

    ctx.fillStyle = 'rgba(13, 13, 18, 0.88)';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#f5c26b';
    ctx.font = 'bold 56px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText("The Great Clock Strikes Twelve!", w / 2, h / 2 - 90);

    ctx.fillStyle = '#f5ebd9';
    ctx.font = '24px system-ui, sans-serif';
    ctx.fillText("Dawn light breaks across the awakening town. Pip has saved the day!", w / 2, h / 2 - 20);

    const mins = Math.floor(world.elapsedTime / 60).toString().padStart(2, '0');
    const secs = Math.floor(world.elapsedTime % 60).toString().padStart(2, '0');
    ctx.fillStyle = '#bfa89b';
    ctx.font = '20px system-ui, sans-serif';
    ctx.fillText(`Time: ${mins}:${secs}   |   Clicks: ${world.clicksCount}`, w / 2, h / 2 + 40);

    ctx.fillStyle = CONFIG.palette.brass;
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText("Press [R] to Play Again", w / 2, h / 2 + 110);
  }
}
