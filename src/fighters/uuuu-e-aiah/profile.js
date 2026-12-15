import { platformHeight } from '../../combat/arena.js';
import { areRivals, bodyContactDistance, combatants } from '../../combat/state.js';
import { direction } from '../../math.js';

export const fighter = {
  id: 'uuuu-e-aiah', name: 'Uuuu!h e Aiah!', role: 'Electric spiny beast', color: '#b8c5e0',
  description: 'A pearl-gray beast with a fanged grin, an eye on a tall crest, and dark spines running down its curled tail.',
  special: 'Back Ram', specialDescription: 'Tap B or L to slip behind a nearby rival and ram them. Hold it to fire a crackling electric laser.',
  speed: 7.64, jump: 15.53, weight: 1.11, power: 1.06, size: 1.05, bodyHalfWidth: .72,
  moves: { light: 'aiahOrb', tap: 'aiahBackRam', hold: 'aiahLaser', super: 'aiahSpineBurst' },
};

export const attacks = {
  aiahOrb: { duration: .43, from: .124, range: 6.35, projectile: 'aiahOrb' },
  aiahBackRam: {
    duration: .63, from: .214, until: .375, range: 1.85, blinkRange: 4.65, vertical: 1.26,
    offset: .19, lunge: 6.5, damage: 12, force: 9.2, y: .39, lift: 2.45,
    singleTarget: true, onFire: slipBehind,
  },
  aiahLaser: {
    duration: .86, from: .274, until: .634, range: 9.25, waveSpeed: 43, vertical: .96,
    offset: .51, damage: 17, force: 11.6, y: .45, lift: 2.9, shockDuration: .46, cue: 'laser',
  },
  aiahSpineBurst: { duration: 1.07, from: .367, range: 10.2, projectile: 'aiahSpine', cue: 'bladeVolley' },
};

function slipBehind(owner, attack, match) {
  let nearest = attack.blinkRange * attack.reachScale;
  let destination;
  for (const rival of combatants(match)) {
    if (!areRivals(owner, rival) || !rival.stocks || rival.respawn || rival.dodge) continue;
    const dx = rival.x - owner.x;
    const distance = Math.abs(dx);
    if (dx * attack.facing < 0 || distance > nearest || Math.abs(rival.y - owner.y) > attack.vertical) continue;
    const gap = bodyContactDistance(owner, rival, match) + .13 * attack.scale;
    const x = rival.x - rival.facing * gap;
    const platform = rival.grounded;
    const { bounds } = match.arena.definition;
    if (Math.abs(x) > bounds.side - .3 || (platform && (platform.inactive || x < platform.left + .16 || x > platform.right - .16))) continue;
    const y = platform ? platformHeight(platform, x) : rival.y;
    if (match.arena.walls.some(wall => x >= wall.left && x <= wall.right && y >= wall.wallBase && y < wall.y)) continue;
    nearest = distance;
    destination = { x, y, platform, facing: direction(rival.x - x, attack.facing) };
  }
  if (!destination) return;
  const { x, y, platform, facing } = destination;
  const color = attack.borrowed?.color ?? owner.fighter.color;
  match.events.push({ type: 'blink', x: owner.x, y: owner.y + 1.2, color });
  if (owner.grounded && !platform) owner.jumps = Math.min(owner.jumps, owner.fighter.airJumps ?? 1);
  Object.assign(owner, { x, y, vx: 0, vy: 0, facing, grounded: platform });
  attack.facing = attack.x = facing;
  match.events.push({ type: 'blink', x, y: y + 1.2, color: '#b9ebff' });
}

function throwOrb(owner, { facing, scale, range, projectile: kind }, match) {
  const speed = 17.7;
  const reach = .73 * scale;
  match.projectiles.push({
    kind, owner, scale, x: owner.x + facing * reach, y: owner.y + 1.49 * scale,
    vx: speed * facing, vy: .05, remaining: (range - reach) / speed,
    hitbox: { halfWidth: .33 * scale, halfHeight: .3 * scale },
    hit: { damage: 7, force: 5.2, x: facing, y: .28, lift: 1.51 },
  });
}

function throwSpines(owner, { facing, scale, range, projectile: kind, victims }, match) {
  const count = 12;
  for (let i = 0; i < count; i++) {
    const angle = 2 * Math.PI * i / count;
    const dx = facing * Math.cos(angle);
    const dy = Math.sin(angle);
    const speed = i % 2 ? 14.5 : 17;
    match.projectiles.push({
      kind, owner, scale, victims, x: owner.x + .64 * scale * dx, y: owner.y + (1.38 + .46 * dy) * scale,
      vx: dx * speed, vy: dy * speed, remaining: range / speed,
      hitbox: { halfWidth: .42 * scale, halfHeight: .38 * scale },
      hit: { damage: 23, force: 14.8, x: dx, y: Math.max(.29, dy), lift: 2.82 },
    });
  }
}

export const projectiles = { aiahOrb: throwOrb, aiahSpine: throwSpines };
