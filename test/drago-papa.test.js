import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { hatStarHeight } from '../src/fighters/drago-papa/profile.js';
import { fighters, signatureAttacks } from '../src/fighters/index.js';

function prepare(positions, facing = 1) {
  const match = createMatch(['drago-papa', 'rivet', 'vi'].slice(0, positions.length + 1).map((id, slot) =>
    ({ slot, fighter: fighters.find(fighter => fighter.id === id), cpu: false })));
  match.countdown = 0;
  match.superstar.cooldown = 60;
  match.fighters.forEach((player, i) => { player.x = i ? positions[i - 1] : 0; });
  match.fighters[0].facing = facing;
  return match;
}

function tick(match, frames, input = {}) {
  const controls = new Map([[0, { x: 0, y: 0, ...input }]]);
  for (let frame = 0; frame < frames; frame++) tickMatch(match, controls);
}

test('Drago Papà lands two punches on a nearby rival', () => {
  const match = prepare([1.76]);
  const [wizard, rival] = match.fighters;
  const punches = signatureAttacks.dragoPapaPunches;
  tick(match, 1, { lightPressed: true });
  assert.equal(wizard.attack.type, 'dragoPapaPunches');
  tick(match, 17);
  assert.equal(rival.damage, punches.damage);
  tick(match, 24);
  assert.equal(rival.damage, punches.damage + punches.followUp.damage);
});

test('A tap casts one spell and a hold casts two forward in succession', () => {
  const tap = prepare([-4.5, 3.8], -1);
  tick(tap, 1, { specialPressed: true, special: true });
  tick(tap, 1);
  assert.equal(tap.fighters[0].attack.type, 'dragoPapaSpell');
  tick(tap, 20);
  const [single] = tap.projectiles;
  assert.equal(single.kind, 'dragoPapaSpark');
  assert.ok(single.vx < 0);
  tick(tap, 47);
  assert.equal(tap.fighters[1].damage, single.hit.damage);
  assert.equal(tap.fighters[2].damage, 0);

  const hold = prepare([6.2]);
  tick(hold, 1, { specialPressed: true, special: true });
  tick(hold, 88, { special: true });
  assert.equal(hold.fighters[0].attack.type, 'dragoPapaTwinSpell');
  const shots = new Set();
  for (let frame = 0; frame < 135; frame++) {
    tick(hold, 1);
    for (const projectile of hold.projectiles) shots.add(projectile);
  }
  assert.deepEqual([...shots].map(({ kind, second }) => [kind, second]), [
    ['dragoPapaSpark', false], ['dragoPapaSpark', true],
  ]);
  assert.ok([...shots].every(({ vx }) => vx > 0));
  assert.equal(hold.fighters[1].damage, [...shots].reduce((damage, shot) => damage + shot.hit.damage, 0));
});

test('Hat Star Fan consumes the Superstar and launches five stars from hat height', () => {
  const match = prepare([6.2, -4]);
  const [wizard, front, rear] = match.fighters;
  tick(match, 1, { superPressed: true });
  assert.equal(wizard.attack, null);
  match.superstar.holder = wizard;
  tick(match, 1, { superPressed: true });
  assert.equal(wizard.attack.type, 'dragoPapaStarFan');
  assert.equal(match.superstar.holder, null);
  while (!match.projectiles.length) tick(match, 1);
  const stars = [...match.projectiles];
  assert.equal(stars.length, 5);
  assert.ok(stars.every(star => star.kind === 'dragoPapaStar' && star.vx > 0));
  assert.ok(stars.every(star => Math.abs(star.y - wizard.y - hatStarHeight * star.scale) < .11));
  assert.ok(stars[0].vy < 0 && stars.at(-1).vy > 0);
  tick(match, 97);
  assert.equal(front.damage, stars[0].hit.damage);
  assert.equal(rear.damage, 0);
});
