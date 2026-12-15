export const fighter = {
  id: 'che', name: 'Che!', role: 'Chef', color: '#eda45f',
  description: 'A grinning chef with a tall, three-lobed hat, a white coat, and a wooden spoon.',
  special: 'Into the Soup', specialDescription: 'Tap B or L to dunk a nearby rival in a soup pot. Hold it to hurl the soup.',
  speed: 7.61, jump: 15.48, weight: 1.06, power: 1.05, size: 1.02,
  moves: { light: 'cheForkToss', tap: 'cheSoupDunk', hold: 'cheSoupThrow', super: 'cheKitchenBarrage' },
};

const firstVolley = .29;
const volleyInterval = .29;

export const attacks = {
  cheForkToss: { duration: .39, from: .123, range: 6.05, projectile: 'cheFork' },
  cheSoupDunk: {
    duration: 1.08, from: .233, swallowAt: .46, biteAt: .82, range: 2.58, vertical: 1.16,
    mouth: { reach: 1.37, height: .16 }, releaseMouth: { reach: 1.37, height: .68 },
    captureStyle: 'soup', damage: 12, force: 8.5, y: .61, lift: 3.55, cue: 'waterSplash',
  },
  cheSoupThrow: { duration: .75, from: .289, range: 8.27, projectile: 'cheSoup' },
  cheKitchenBarrage: {
    duration: 1.03, from: firstVolley, range: 11.6, projectile: 'cheKitchenBarrage',
    volleyEvery: volleyInterval, volleyUntil: firstVolley + volleyInterval * 1.5, cue: 'bladeVolley',
  },
};

function throwFork(owner, { facing, range, scale }, match) {
  const speed = 19;
  match.projectiles.push({
    kind: 'cheFork', owner, scale, x: owner.x + facing * .47 * scale, y: owner.y + 1.37 * scale,
    vx: facing * speed, vy: .05, remaining: range / speed,
    hitbox: { halfWidth: .36 * scale, halfHeight: .22 * scale },
    hit: { damage: 7, force: 6.1, x: facing, y: .29, lift: 1.6 },
  });
}

function splash({ x, y }, match) {
  match.events.push({ type: 'waterSplash', x, y, color: '#ffac50' });
}

function throwSoup(owner, { facing, range, scale }, match, superMove = false) {
  const speed = superMove ? 17.8 : 13.8;
  const width = superMove ? 1.3 : 1;
  match.projectiles.push({
    kind: 'cheSoup', owner, scale: scale * width, x: owner.x + facing * .69 * scale, y: owner.y + 1.42 * scale,
    vx: facing * speed, vy: 2.45, gravity: 13, remaining: range / speed,
    hitbox: { halfWidth: .56 * scale * width, halfHeight: .46 * scale * width },
    hit: { damage: superMove ? 21 : 16, force: superMove ? 14 : 11, x: facing, y: .43, lift: 2.9 },
    onImpact: splash,
  });
}

function throwKitchenBarrage(owner, attack, match) {
  if (attack.nextVolley > attack.from) {
    throwSoup(owner, attack, match, true);
    return;
  }
  const { facing, range, scale, victims } = attack;
  const speed = 20;
  for (const lane of [-1, 0, 1]) {
    const angle = lane * .21;
    match.projectiles.push({
      kind: 'cheKnife', owner, scale, lane, victims,
      x: owner.x + facing * .48 * scale, y: owner.y + (1.45 + lane * .18) * scale,
      vx: facing * Math.cos(angle) * speed, vy: Math.sin(angle) * speed, remaining: range / speed,
      hitbox: { halfWidth: .4 * scale, halfHeight: .24 * scale },
      hit: { damage: 15, force: 10.1, x: facing, y: .32, lift: 2.2 },
    });
  }
}

export const projectiles = { cheFork: throwFork, cheSoup: throwSoup, cheKitchenBarrage: throwKitchenBarrage };
