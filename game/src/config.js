export const CONFIG = {
  width: 1280,
  height: 800,
  palette: {
    wallDark: '#1c1412',
    wallLight: '#32221b',
    floor: '#231814',
    floorLines: '#140e0c',
    woodPrimary: '#5c3a21',
    woodShadow: '#382214',
    brass: '#d4af37',
    brassDark: '#997a15',
    moonlight: '#8fbcd4',
    lanternWarm: '#ffaa44',
    redScarf: '#cc2929',
    pipSkin: '#e8c8b0',
    pipHair: '#4a2f1d',
    crowBody: '#2a2a33',
    crowBeak: '#e69500',
    textBg: 'rgba(15, 11, 10, 0.9)',
    textBorder: '#5c3a21',
    textFg: '#f5ebd9',
    inventoryBg: '#1f1612',
    inventoryBorder: '#4a3830',
    slotBg: '#2d221c',
    slotHover: '#3d2e26',
    slotSelected: '#614431'
  },
  hotspots: [
    { id: 'bookshelf', name: 'Bookshelf', x: 60, y: 140, w: 220, h: 480 },
    { id: 'window', name: 'Arched Window', x: 310, y: 150, w: 160, h: 360 },
    { id: 'workbench', name: 'Workbench', x: 500, y: 500, w: 320, h: 220 },
    { id: 'drawer', name: 'Workbench Drawer', x: 560, y: 580, w: 160, h: 70 },
    { id: 'lantern', name: 'Hanging Lantern', x: 670, y: 110, w: 70, h: 200 },
    { id: 'rug', name: 'Round Rug', x: 530, y: 650, w: 220, h: 90 },
    { id: 'clock', name: 'The Great Clock', x: 860, y: 90, w: 360, h: 610 }
  ],
  items: {
    brassKey: { id: 'brassKey', name: 'Brass Key', desc: 'An ornate brass key with clockwork teeth.' },
    oilCan: { id: 'oilCan', name: 'Oil Can', desc: 'A small metal can filled with clock oil.' },
    matches: { id: 'matches', name: 'Matches', desc: 'A box of dry wooden matches.' },
    missingGear: { id: 'missingGear', name: 'Missing Gear', desc: 'A heavy bronze cogwheel from the Great Clock.' }
  }
};
