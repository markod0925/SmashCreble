export const goldCount = 3;
const firstThrow = .34;
const throwInterval = .235;

export const fighter = {
  id: 'aaah', name: 'Aaa!h', role: 'Miner', color: '#dfa65e',
  description: 'A miner in charcoal work clothes with a helmet lamp, a pickaxe, and an orange chunk of ore.',
  special: 'Jump Kick', specialDescription: 'Tap B or L to spring into a kick. Hold it to throw a pointed diamond.',
  speed: 7.72, jump: 15.43, weight: 1.08, power: 1.06, size: 1.02,
  moves: { light: 'aaahKick', tap: 'aaahJumpKick', hold: 'aaahDiamond', super: 'aaahGoldRush' },
};

export const attacks = {
  aaahKick: {
    duration: .43, from: .126, until: .246, range: 1.96, vertical: 1.12, offset: .06,
    damage: 8, force: 7.3, y: .39, lift: 2.2,
  },
  aaahJumpKick: {
    duration: .59, from: .176, until: .337, range: 2.26, vertical: 1.29, offset: -.37,
    takeoff: 8.15, lunge: 7.1, damage: 12, force: 9.5, y: .45, lift: 2.85,
  },
  aaahDiamond: { duration: .73, from: .269, range: 9.2, projectile: 'aaahDiamond' },
  aaahGoldRush: {
    duration: 1.19, from: firstThrow, range: 12.8, projectile: 'aaahGold',
    volleyEvery: throwInterval, volleyUntil: firstThrow + (goldCount - .5) * throwInterval,
  },
};

function throwDiamond(owner, { projectile: kind, facing, range, scale }, match) {
  const speed = 21;
  match.projectiles.push({
    kind, owner, scale, x: owner.x + facing * .88 * scale, y: owner.y + 1.32 * scale,
    vx: facing * speed, vy: .38, remaining: range / speed,
    hitbox: { halfWidth: .46 * scale, halfHeight: .23 * scale },
    hit: { damage: 16, force: 11, x: facing, y: .41, lift: 2.8 },
  });
}

function throwGold(owner, attack, match) {
  const { projectile: kind, facing, range, scale, from, nextVolley, volleyEvery } = attack;
  const index = Math.round((nextVolley - from) / volleyEvery);
  const speed = 18.4 + index * 2.1;
  match.projectiles.push({
    kind, owner, scale, x: owner.x + facing * .88 * scale, y: owner.y + (1.42 + index * .12) * scale,
    vx: facing * speed, vy: .9 + index * 1.9, gravity: 8, remaining: range / speed,
    hitbox: { halfWidth: .38 * scale, halfHeight: .3 * scale },
    hit: { damage: 16, force: 13.6, x: facing, y: .42, lift: 3 },
  });
}

export const projectiles = { aaahDiamond: throwDiamond, aaahGold: throwGold };
