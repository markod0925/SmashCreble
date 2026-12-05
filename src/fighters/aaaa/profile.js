export const beardBindSeconds = 3;

export const fighter = {
  id: 'aaaa', name: 'Aaaa!', role: 'Bearded wizard', color: '#67c9f0',
  description: 'A wizard in a blue robe and pointed red hat with a long white beard and an orb-tipped staff.',
  special: 'Beard Bind', specialDescription: 'Tap B or L to wrap a rival in a tuft of beard for three seconds. Hold it to cast a staff bolt.',
  speed: 7.51, jump: 15.58, weight: 1.01, power: 1.04, size: 1.03,
  moves: { light: 'aaaaPunches', tap: 'aaaaBeard', hold: 'aaaaStaff', super: 'aaaaClones' },
};

export const attacks = {
  aaaaPunches: {
    duration: .52, from: .099, until: .166, range: 1.87, vertical: 1.27, offset: .34,
    damage: 4, force: 3.1, y: .23, lift: .9, stagger: .16,
    followUp: { from: .263, until: .36, range: 2.09, damage: 7, force: 7.65, y: .45, lift: 2.43, stagger: 0 },
  },
  aaaaBeard: { duration: .55, from: .151, range: 4.2, projectile: 'aaaaBeardTuft' },
  aaaaStaff: { duration: .74, from: .247, range: 8.45, projectile: 'aaaaStaffBolt' },
  aaaaClones: { duration: .83, from: .294, summonsClones: 5 },
};

function throwBeard(owner, { projectile: kind, facing, scale, range }, match) {
  const speed = 13.8;
  match.projectiles.push({
    kind, owner, scale, x: owner.x + facing * .83 * scale, y: owner.y + 1.43 * scale,
    vx: facing * speed, vy: -.18, remaining: (range - .83 * scale) / speed,
    hitbox: { halfWidth: .3 * scale, halfHeight: .51 * scale },
    hit: { damage: 5.5, force: 3.7, x: facing, y: 0, lift: 0, bindDuration: beardBindSeconds, bindStyle: 'beard' },
  });
}

function castStaffBolt(owner, { projectile: kind, facing, scale, range }, match) {
  const speed = 18;
  match.projectiles.push({
    kind, owner, scale, x: owner.x + facing * 1.28 * scale, y: owner.y + 1.4 * scale,
    vx: facing * speed, vy: .18, remaining: (range - 1.28 * scale) / speed,
    hitbox: { halfWidth: .31 * scale, halfHeight: .53 * scale },
    hit: { damage: 15, force: 11, x: facing, y: .47, lift: 2.9 },
  });
}

export const projectiles = { aaaaBeardTuft: throwBeard, aaaaStaffBolt: castStaffBolt };
