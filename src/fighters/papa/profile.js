import { clamp, smoothStep } from '../../math.js';

export const fighter = {
  id: 'papa', name: 'Papà', role: 'Manatee', color: '#72b9e5',
  description: 'A blue manatee with a round snout, broad flippers, and a paddle-shaped tail.',
  special: 'Water Thrust', specialDescription: 'Tap B or L to rush forward with a point of water. Hold it to gulp down and spit out a rival.',
  speed: 7.44, jump: 14.89, weight: 1.15, power: 1.07, size: 1.07,
  bodyHalfWidth: .79,
  moves: { light: 'papaFlipper', tap: 'papaThrust', hold: 'papaGulp', super: 'papaDive' },
};

export const attacks = {
  papaFlipper: {
    duration: .45, from: .115, until: .244, range: 2.05, vertical: 1.28, offset: .24,
    damage: 8, force: 7.5, y: .42, lift: 2.35,
  },
  papaThrust: {
    duration: .57, from: .182, until: .352, range: 2.96, vertical: 1.32, offset: .27,
    damage: 11, force: 9.45, y: .43, lift: 2.74, lunge: 6.4,
  },
  papaGulp: {
    duration: .96, from: .235, swallowAt: .424, biteAt: .67, range: 2.72, vertical: 1.46,
    mouth: { reach: .93, height: 1.39 }, releaseMouth: { reach: 1.61, height: 1.2 },
    gulpSpit: true, damage: 17, force: 10.3, y: .47, lift: 2.17, maxLaunch: 12.1, cue: 'chomp',
  },
  papaDive: {
    duration: 1.43, from: .218, swallowAt: .42, biteAt: 1.07, range: 3.67, vertical: 1.76,
    mouth: { reach: 1.19, height: .2 }, releaseMouth: { reach: 1.69, height: 1.3 },
    captureStyle: 'dive', damage: 25, force: 14.4, y: .57, lift: 3.2, maxLaunch: 17.2, cue: 'chomp',
  },
};

const ease = value => smoothStep(clamp(value, 0, 1));

export function diveMotion(attack) {
  const down = ease((attack.age - attack.swallowAt + .02) / .15);
  const surface = ease((attack.age - attack.biteAt + .305) / .206);
  const submerged = down * (1 - surface);
  const leap = Math.sin(Math.PI * clamp((attack.age - attack.biteAt + .218) / .415, 0, 1));
  return { submerged, underwater: submerged > .75, shift: leap * 1.15 - submerged * 2.53 };
}
