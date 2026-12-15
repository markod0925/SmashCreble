export const hatStarHeight = 2.93;

const twinStart = .248;
const twinInterval = .235;

export const fighter = {
  id: 'drago-papa', name: 'Drago Papà', role: 'Star wizard', color: '#62c7ed',
  description: 'A smiling wizard in a striped blue robe with two wands and a golden star on his pointed hat.',
  special: 'Wand Spark', specialDescription: 'Tap B or L to cast one spell. Hold it to fire from both wands in succession.',
  speed: 7.59, jump: 15.69, weight: 1.01, power: 1.05, size: 1.01,
  moves: { light: 'dragoPapaPunches', tap: 'dragoPapaSpell', hold: 'dragoPapaTwinSpell', super: 'dragoPapaStarFan' },
};

export const attacks = {
  dragoPapaPunches: {
    duration: .51, from: .103, until: .176, range: 1.91, vertical: 1.27, offset: .33,
    damage: 4, force: 3.2, y: .24, lift: .9, stagger: .17,
    followUp: { from: .265, until: .357, range: 2.12, damage: 7, force: 7.4, y: .43, lift: 2.28, stagger: 0 },
  },
  dragoPapaSpell: { duration: .52, from: .158, range: 7.2, projectile: 'dragoPapaSpark' },
  dragoPapaTwinSpell: {
    duration: .83, from: twinStart, range: 8.6, projectile: 'dragoPapaSpark',
    volleyEvery: twinInterval, volleyUntil: twinStart + 1.5 * twinInterval,
  },
  dragoPapaStarFan: { duration: .97, from: .35, range: 12.5, projectile: 'dragoPapaStar', cue: 'superstar' },
};

function castSpell(owner, attack, match) {
  const { projectile: kind, facing, range, scale } = attack;
  const twin = Boolean(attack.volleyEvery);
  const second = twin && attack.nextVolley > attack.from;
  const speed = second ? 22.8 : 18.7;
  const reach = (second ? .52 : 1.04) * scale;
  const x = owner.x + facing * reach;
  const y = owner.y + (second ? 1.5 : 1.32) * scale;
  match.projectiles.push({
    kind, owner, scale, second, x, y,
    vx: facing * speed, vy: second ? .67 : .19, remaining: (range - reach) / speed,
    hitbox: { halfWidth: .36 * scale, halfHeight: .3 * scale },
    hit: {
      damage: second ? 12 : 9, force: second ? 9.7 : twin ? 4.5 : 6.1, x: facing,
      y: second ? .42 : .22, lift: second ? 2.2 : 1.1,
    },
  });
  if (second) match.events.push({ type: 'special', x, y, color: '#adadff' });
}

function launchStars(owner, { projectile: kind, facing, range, scale, victims }, match) {
  const x = owner.x + .39 * scale * facing;
  const y = owner.y + hatStarHeight * scale;
  const speed = 17.8;
  for (const [lane, angle] of [-.68, -.39, -.23, -.09, .11].entries()) {
    match.projectiles.push({
      kind, owner, scale, lane, victims, x, y,
      vx: facing * Math.cos(angle) * speed, vy: Math.sin(angle) * speed, remaining: range / speed,
      hitbox: { halfWidth: .39 * scale, halfHeight: .35 * scale },
      hit: { damage: 24, force: 14.6, x: facing, y: .46, lift: 3.1 },
    });
  }
}

export const projectiles = { dragoPapaSpark: castSpell, dragoPapaStar: launchStars };
