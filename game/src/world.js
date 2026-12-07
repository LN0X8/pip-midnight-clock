import { CONFIG } from './config.js';
import { createRNG } from './random.js';

export class World {
  constructor() {
    this.state = 'title'; // 'title' | 'playing' | 'won'
    this.seed = 7;
    this.rng = createRNG(7);
    
    // Pip state
    this.pip = {
      x: 720,
      y: 620,
      targetX: 720,
      targetY: 620,
      facing: 'left', // 'left' | 'right'
      walking: false,
      speed: 220,
      animTime: 0
    };

    // Inventory & Puzzles
    this.inventory = [];
    this.selectedItem = null;
    
    this.puzzles = {
      rugLifted: false,
      drawerUnlocked: false,
      lanternOiled: false,
      lanternLit: false,
      gearTaken: false,
      gearFitted: false,
      clockWound: false
    };

    // Dialogue & Crow (Bramble)
    this.dialogue = "Master Tobin? ...The clock has stopped at midnight. I must wake it.";
    this.dialogueTimer = 8.0;
    this.crowAnim = 0;

    // Stats
    this.startTime = Date.now();
    this.elapsedTime = 0;
    this.clicksCount = 0;
  }

  init(seed = 7) {
    this.seed = seed;
    this.rng = createRNG(seed);
    this.state = 'title';
    this.pip = { x: 720, y: 620, targetX: 720, targetY: 620, facing: 'left', walking: false, speed: 220, animTime: 0 };
    this.inventory = [];
    this.selectedItem = null;
    this.puzzles = {
      rugLifted: false,
      drawerUnlocked: false,
      lanternOiled: false,
      lanternLit: false,
      gearTaken: false,
      gearFitted: false,
      clockWound: false
    };
    this.dialogue = "Master Tobin? ...The clock has stopped at midnight. I must wake it.";
    this.dialogueTimer = 8.0;
    this.startTime = Date.now();
    this.elapsedTime = 0;
    this.clicksCount = 0;
  }

  setShot(shotName) {
    if (shotName === 'start') {
      this.state = 'title';
      this.dialogue = "Master Tobin's attic is dead silent. The Great Clock stands frozen at midnight.";
    } else if (shotName === 'play') {
      this.state = 'playing';
      // Cover state: lantern lit, inventory holding Brass Key, Oil Can, Matches
      this.puzzles.lanternLit = true;
      this.puzzles.lanternOiled = true;
      this.inventory = ['brassKey', 'oilCan', 'matches'];
      this.pip.x = 920;
      this.pip.targetX = 920;
      this.pip.walking = true;
      this.dialogue = "Bramble: 'The lantern cuts the gloom. Now check inside the clockwork, Pip!'";
    } else if (shotName === 'end') {
      this.state = 'won';
      this.puzzles.clockWound = true;
      this.inventory = ['missingGear'];
      this.dialogue = "Bramble: 'Splendid! The town is waking up at last.'";
    }
  }

  setDialogue(text, duration = 5.0) {
    this.dialogue = text;
    this.dialogueTimer = duration;
  }

  selectItem(itemId) {
    if (this.selectedItem === itemId) {
      this.selectedItem = null;
    } else if (this.inventory.includes(itemId)) {
      this.selectedItem = itemId;
    }
  }

  startWalk(tx, ty) {
    // Clamp tx to room floor bounds
    const clampedX = Math.max(120, Math.min(1160, tx));
    const clampedY = Math.max(580, Math.min(720, ty));
    this.pip.targetX = clampedX;
    this.pip.targetY = clampedY;
    this.pip.walking = true;
    if (clampedX < this.pip.x) {
      this.pip.facing = 'left';
    } else if (clampedX > this.pip.x) {
      this.pip.facing = 'right';
    }
  }

  clickHotspot(hotspotId) {
    this.clicksCount++;
    if (this.selectedItem) {
      this.useItemOnHotspot(this.selectedItem, hotspotId);
      return;
    }

    // Default interactions without selected item (walk-then-use)
    switch (hotspotId) {
      case 'bookshelf':
        this.startWalk(180, 620);
        this.setDialogue("Pip: I found Master Tobin's note: 'The clock eats light, not time. Wake the lantern first.'");
        break;

      case 'window':
        this.startWalk(390, 620);
        this.setDialogue("Pip: The town below is frozen in absolute stillness under the midnight moon.");
        break;

      case 'rug':
        this.startWalk(640, 660);
        if (!this.puzzles.rugLifted) {
          this.puzzles.rugLifted = true;
          this.inventory.push('brassKey');
          this.setDialogue("Pip: I lifted the rug and found an ornate Brass Key hidden beneath it!");
        } else {
          this.setDialogue("Pip: Just the wool rug that Tobin wove years ago.");
        }
        break;

      case 'drawer':
        this.startWalk(640, 640);
        if (!this.puzzles.drawerUnlocked) {
          if (this.inventory.includes('brassKey')) {
            this.puzzles.drawerUnlocked = true;
            this.inventory.push('oilCan', 'matches');
            this.setDialogue("Pip: I used the Brass Key on the workbench drawer. Inside were an Oil Can and Matches!");
          } else {
            this.setDialogue("Bramble: 'The drawer is locked tight. Search around the room for a key, boy!'");
          }
        } else {
          this.setDialogue("Pip: The drawer is empty now.");
        }
        break;

      case 'lantern':
        this.startWalk(700, 620);
        if (!this.puzzles.lanternOiled) {
          this.setDialogue("Pip: The metal reservoir is dry. It needs oil first.");
        } else if (!this.puzzles.lanternLit) {
          this.setDialogue("Pip: It's oiled and ready. It needs a flame to light.");
        } else {
          this.setDialogue("Pip: The brass lantern burns with a warm, steady, golden glow.");
        }
        break;

      case 'clock':
        this.startWalk(980, 640);
        if (!this.puzzles.lanternLit) {
          this.setDialogue("Bramble: 'It's pitch black inside the clockwork! Light the hanging lantern first.'");
        } else if (!this.puzzles.gearTaken) {
          this.puzzles.gearTaken = true;
          this.inventory.push('missingGear');
          this.setDialogue("Pip: The lantern light revealed the Missing Gear lodged behind the swinging pendulum! I took it.");
        } else if (!this.puzzles.gearFitted) {
          this.setDialogue("Pip: The gear train is missing its main bronze cog.");
        } else if (!this.puzzles.clockWound) {
          if (this.inventory.includes('brassKey')) {
            this.puzzles.clockWound = true;
            this.state = 'won';
            this.setDialogue("Pip: I fitted the gear and wound the clock with the Brass Key! The Great Clock strikes twelve!");
          } else {
            this.setDialogue("Pip: The gear is fitted, but I need something to wind the mainspring.");
          }
        } else {
          this.setDialogue("Pip: The Great Clock is running triumphantly. Dawn is breaking!");
        }
        break;
    }
  }

  useItemOnHotspot(itemId, hotspotId) {
    if (itemId === 'brassKey' && hotspotId === 'drawer') {
      this.startWalk(640, 640);
      if (!this.puzzles.drawerUnlocked) {
        this.puzzles.drawerUnlocked = true;
        this.inventory.push('oilCan', 'matches');
        this.setDialogue("Pip: I unlocked the drawer with the Brass Key and retrieved the Oil Can and Matches!");
      }
    } else if (itemId === 'brassKey' && hotspotId === 'clock') {
      this.startWalk(980, 640);
      if (this.puzzles.gearFitted && !this.puzzles.clockWound) {
        this.puzzles.clockWound = true;
        this.state = 'won';
        this.setDialogue("Pip: I wound the Great Clock with the Brass Key! Time flows once more!");
      } else {
        this.setDialogue("Pip: That key doesn't fit the clockwork directly (try the workbench drawer or winding the fitted gear).");
      }
    } else if (itemId === 'oilCan' && hotspotId === 'lantern') {
      this.startWalk(700, 620);
      if (!this.puzzles.lanternOiled) {
        this.puzzles.lanternOiled = true;
        this.setDialogue("Pip: I oiled the lantern mechanism smoothly.");
      } else {
        this.setDialogue("Pip: The lantern is already well-oiled.");
      }
    } else if (itemId === 'matches' && hotspotId === 'lantern') {
      this.startWalk(700, 620);
      if (!this.puzzles.lanternOiled) {
        this.setDialogue("Pip: Better oil the lantern before striking a match near the dry wick.");
      } else if (!this.puzzles.lanternLit) {
        this.puzzles.lanternLit = true;
        this.setDialogue("Pip: I struck a match and lit the lantern! Warm golden light fills the attic workshop.");
      } else {
        this.setDialogue("Pip: The lantern is already burning brightly.");
      }
    } else if (itemId === 'missingGear' && hotspotId === 'clock') {
      this.startWalk(980, 640);
      if (this.puzzles.lanternLit && !this.puzzles.gearFitted) {
        this.puzzles.gearFitted = true;
        // remove missingGear from inventory
        this.inventory = this.inventory.filter(i => i !== 'missingGear');
        this.selectedItem = null;
        this.setDialogue("Pip: I fitted the Missing Gear back into the clock's intricate brass mechanism.");
      } else {
        this.setDialogue("Pip: That doesn't go there right now.");
      }
    } else {
      this.setDialogue("Pip: That doesn't seem to work together.");
    }
  }

  update(dt) {
    if (this.state === 'playing') {
      this.elapsedTime = (Date.now() - this.startTime) / 1000;
      
      // Move Pip
      const dx = this.pip.targetX - this.pip.x;
      const dy = this.pip.targetY - this.pip.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 2) {
        this.pip.walking = true;
        const step = this.pip.speed * dt;
        if (dist <= step) {
          this.pip.x = this.pip.targetX;
          this.pip.y = this.pip.targetY;
          this.pip.walking = false;
        } else {
          this.pip.x += (dx / dist) * step;
          this.pip.y += (dy / dist) * step;
        }
        this.pip.animTime += dt * 10;
      } else {
        this.pip.walking = false;
      }

      // Dialogue timer
      if (this.dialogueTimer > 0) {
        this.dialogueTimer -= dt;
      }
    }

    this.crowAnim += dt;
  }
}
