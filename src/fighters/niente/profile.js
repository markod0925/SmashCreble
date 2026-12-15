export const fighter = {
  id: 'niente', name: 'Niente!', role: 'Rabbit-eared serpent', color: '#67ca77',
  description: 'A green snake with a cream-colored face, rabbit ears, and a long, striped tail.',
  special: 'Bite', specialDescription: 'Tap B or L to lunge and bite. Hold it to catch and squeeze a rival in a tail coil.',
  speed: 8.02, jump: 15.33, weight: 1.03, power: 1.04, size: 1.02, bodyHalfWidth: .75,
  moves: { light: 'nienteSweep', tap: 'nienteBite', hold: 'nienteCoil', super: 'nienteSwarm' },
  cloneLight: 'nienteHatchlingBite',
};

const bite = {
  duration: .46, from: .146, until: .266, range: 2.37, vertical: 1.08, offset: -.11,
  damage: 11, force: 8.1, y: .39, lift: 2.15, lunge: 6.4, cue: 'chomp',
};

export const attacks = {
  nienteSweep: {
    duration: .45, from: .126, until: .251, range: 2.17, vertical: .99, offset: -.35,
    damage: 7, force: 6.6, y: .24, lift: 1.1, tripDuration: .49,
  },
  nienteBite: bite,
  nienteCoil: {
    duration: 1.27, from: .258, swallowAt: .526, biteAt: 1, range: 3.03, vertical: 1.24,
    mouth: { reach: 1.45, height: .04 }, releaseMouth: { reach: 1.54, height: .18 },
    captureStyle: 'coil', damage: 17, force: 10.1, y: .43, lift: 2.74, cue: 'serpentBind',
  },
  nienteSwarm: { duration: .91, from: .32, summonsClones: 6, cue: 'cloneIn' },
  nienteHatchlingBite: { ...bite, offset: .28, vertical: 1.38, damage: 4.5, force: 4.8, lift: 1.2, lunge: 3.8 },
};
