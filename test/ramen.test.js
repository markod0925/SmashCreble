import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rules } from '../src/combat/arena.js';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { fighters, signatureAttacks } from '../src/fighters/index.js';

function prepare(positions, facing = 1) {
  const match = createMatch(['ramen', 'rivet', 'vi', 'kiln'].slice(0, positions.length + 1).map((id, slot) =>
    ({ slot, fighter: fighters.find(fighter => fighter.id === id), cpu: false })));
  match.countdown = 0;
  match.superstar.cooldown = 60;
  match.fighters.forEach((player, i) => { player.x = i ? positions[i - 1] : 0; });
  match.fighters[0].facing = facing;
  return match;
}

function tick(match, frames, input = {}) {
  const controls = new Map([[0, { x: 0, y: 0, ...input }]]);
  for (let i = 0; i < frames; i++) tickMatch(match, controls);
}

test('Ramen lunges with the pan and Egg Ray travels only in the facing direction', () => {
  const melee = prepare([1.92]);
  tick(melee, 1, { lightPressed: true });
  tick(melee, 20);
  assert.equal(melee.fighters[1].damage, signatureAttacks.ramenPanSlap.damage);

  const ranged = prepare([-4.91, 3.4], -1);
  tick(ranged, 1, { specialPressed: true, special: true });
  tick(ranged, 1);
  const { from, damage } = signatureAttacks.ramenEggRay;
  assert.equal(ranged.fighters[0].attack.type, 'ramenEggRay');
  tick(ranged, Math.ceil((from + .053) / rules.step));
  assert.equal(ranged.fighters[1].damage, 0);
  tick(ranged, Math.ceil(.14 / rules.step));
  assert.equal(ranged.fighters[1].damage, damage);
  assert.equal(ranged.fighters[2].damage, 0);
});

test('Holding special fires the longer Amen Amen A noodle blast', () => {
  const match = prepare([7.1]);
  tick(match, 1, { specialPressed: true, special: true });
  tick(match, 88, { special: true });
  assert.equal(match.fighters[0].attack.type, 'ramenAmen');
  tick(match, 87);
  assert.equal(match.fighters[1].damage, signatureAttacks.ramenAmen.damage);
});

test('Ramen Amen A consumes the Superstar and hits multiple front rivals once across the longer range', () => {
  const match = prepare([3.8, 10.4, -3.6]);
  const [ramen, near, distant, rear] = match.fighters;
  tick(match, 1, { superPressed: true });
  assert.equal(ramen.attack, null);
  match.superstar.holder = ramen;
  tick(match, 1, { superPressed: true });
  assert.equal(match.superstar.holder, null);
  assert.equal(ramen.attack.type, 'ramenAmenSuper');
  const { from, damage } = signatureAttacks.ramenAmenSuper;
  tick(match, Math.ceil((from + .113) / rules.step));
  assert.equal(near.damage, damage);
  assert.equal(distant.damage, 0);
  tick(match, 83);
  assert.equal(near.damage, damage);
  assert.equal(distant.damage, damage);
  assert.equal(rear.damage, 0);
});
