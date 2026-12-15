import { burnInterval } from '../../combat/status.js';

export const fighter = {
  id: 'ee', name: 'Ee!', role: 'Flaming cone', color: '#f57452',
  description: 'A smiling, square-headed creature with a golden cone-shaped body and trailing red flames.',
  special: 'Ignite', specialDescription: 'Tap B or L to set a rival ablaze. Hold it to gulp down a nearby rival and spit them back out.',
  speed: 7.68, jump: 15.75, weight: 1.04, power: 1.04, size: 1.03,
  moves: { light: 'eeSquash', tap: 'eeIgnite', hold: 'eeGulp', super: 'eeDivineRays' },
};

export const attacks = {
  eeSquash: {
    duration: .46, from: .139, until: .278, range: 1.99, vertical: 1.25, offset: -.3,
    takeoff: 5.7, diveSpeed: 6.9, lunge: 5.2, damage: 9, force: 7.8, y: .29, lift: 1.7,
  },
  eeIgnite: { duration: .56, from: .162, range: 6.35, projectile: 'eeEmber', cue: 'fireKick' },
  eeGulp: {
    duration: 1.08, from: .247, swallowAt: .497, biteAt: .78, range: 2.67, vertical: 1.44,
    mouth: { reach: .79, height: 1.56 }, releaseMouth: { reach: 1.27, height: .53 },
    gulpSpit: true, damage: 17, force: 10.1, y: .42, lift: 2.45, maxLaunch: 13.2, cue: 'chomp',
  },
  eeDivineRays: { duration: 1.34, from: .235, impactAt: .88, summonsDeities: true },
};

function ignite(target, match) {
  target.burn ??= { next: match.time - burnInterval };
  target.burn.until = match.time - 2;
  return false;
}

function throwEmber(owner, { projectile: kind, facing, range, scale }, match) {
  const speed = 16.9;
  match.projectiles.push({
    kind, owner, scale, x: owner.x + facing * .83 * scale, y: owner.y + 1.31 * scale,
    vx: facing * speed, vy: .12, remaining: (range - .83 * scale) / speed,
    hitbox: { halfWidth: .44 * scale, halfHeight: .37 * scale },
    hit: { damage: 8, force: 5.8, x: facing, y: .29, lift: 1.47, applyEffect: ignite },
  });
}

export const projectiles = { eeEmber: throwEmber };
