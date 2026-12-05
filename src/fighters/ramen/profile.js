export const fighter = {
  id: 'ramen', name: 'Ramen', role: 'Frying-pan fighter', color: '#f5b950',
  description: 'A walking cast-iron pan with a sunny fried egg and a pantry full of noodle attacks.',
  special: 'Egg Ray', specialDescription: 'Tap B or L to fire a stream of eggs. Hold it for the Amen Amen A noodle blast.',
  speed: 7.58, jump: 15.17, weight: 1.12, power: 1.07, size: 1.04,
  bodyHalfWidth: .78,
  moves: { light: 'ramenPanSlap', tap: 'ramenEggRay', hold: 'ramenAmen', super: 'ramenAmenSuper' },
};

export const attacks = {
  ramenPanSlap: {
    duration: .435, from: .122, until: .243, range: 2.04, vertical: 1.31, offset: .35,
    damage: 8, force: 7.7, y: .38, lift: 2.27, lunge: 5.05,
  },
  ramenEggRay: {
    duration: .59, from: .152, until: .389, range: 5.75, waveSpeed: 38, vertical: .77, offset: .45,
    damage: 10, force: 8.2, y: .36, lift: 1.95, cue: 'laser',
  },
  ramenAmen: {
    duration: .81, from: .265, until: .571, range: 8.1, waveSpeed: 41, vertical: 1.13, offset: .48,
    damage: 17, force: 11.9, y: .49, lift: 3.1, cue: 'laser',
  },
  ramenAmenSuper: {
    duration: 1.45, from: .336, until: 1.11, range: 12.6, waveSpeed: 51, vertical: 1.56, offset: .47,
    damage: 26, force: 15.4, y: .51, lift: 3.4, cue: 'laser',
  },
};
