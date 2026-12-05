import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rules } from '../src/combat/arena.js';
import { strike } from '../src/combat/hits.js';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { cloneScale } from '../src/combat/state.js';
import { boundTime } from '../src/combat/status.js';
import { fighters, signatureAttacks } from '../src/fighters/index.js';
import { beardBindSeconds } from '../src/fighters/aaaa/profile.js';

function prepare(distance) {
  const match = createMatch(['aaaa', 'rivet'].map((id, slot) =>
    ({ slot, fighter: fighters.find(fighter => fighter.id === id), cpu: false })));
  match.countdown = 0;
  match.superstar.cooldown = 60;
  Object.assign(match.fighters[0], { x: 0, facing: 1 });
  match.fighters[1].x = distance;
  return match;
}

function tick(match, frames, input = {}) {
  const controls = new Map([[0, { x: 0, y: 0, ...input }]]);
  for (let i = 0; i < frames; i++) tickMatch(match, controls);
}

test('Aaaa! punches twice and holds special to cast a long-range staff bolt', () => {
  const close = prepare(1.63);
  const combo = signatureAttacks.aaaaPunches;
  tick(close, 1, { lightPressed: true });
  tick(close, 19);
  assert.equal(close.fighters[1].damage, combo.damage);
  tick(close, 18);
  assert.equal(close.fighters[1].damage, combo.damage + combo.followUp.damage);

  const ranged = prepare(6.12);
  tick(ranged, 1, { specialPressed: true, special: true });
  tick(ranged, 88, { special: true });
  assert.equal(ranged.fighters[0].attack.type, 'aaaaStaff');
  tick(ranged, Math.ceil(signatureAttacks.aaaaStaff.from / rules.step));
  const [bolt] = ranged.projectiles;
  assert.equal(bolt.kind, 'aaaaStaffBolt');
  tick(ranged, 42);
  assert.equal(ranged.fighters[1].damage, bolt.hit.damage);
});

test('Beard Bind stays with its victim and blocks controls for exactly three seconds', () => {
  const match = prepare(3.44);
  const [wizard, rival] = match.fighters;
  tick(match, 1, { specialPressed: true, special: true });
  tick(match, 1);
  assert.equal(wizard.attack.type, 'aaaaBeard');
  for (let frame = 0; frame < 70 && !boundTime(rival, match); frame++) tick(match, 1);
  assert.equal(rival.boundStyle, 'beard');
  assert.ok(Math.abs(boundTime(rival, match) - beardBindSeconds) < 1e-7);

  const x = rival.x;
  const controls = new Map([[0, { x: -1, y: 0 }], [1, { x: 1, y: 0, jumpPressed: true, lightPressed: true, guard: true }]]);
  for (let frame = 1; frame < Math.round(beardBindSeconds / rules.step); frame++) tickMatch(match, controls);
  assert.notEqual(wizard.x, 0);
  assert.equal(rival.x, x);
  assert.equal(rival.attack, null);
  assert.equal(rival.guarding, false);
  assert.ok(boundTime(rival, match) > 0);
  tickMatch(match, new Map([[1, { x: 1, y: 0, jumpPressed: true, lightPressed: true }]]));
  assert.equal(boundTime(rival, match), 0);
  assert.ok(rival.attack && rival.vy > 0);
});

test('Wizard Clones spends the Superstar and summons five half-size CPU fighters that vanish when hit', () => {
  const match = prepare(5.12);
  const [wizard, rival] = match.fighters;
  tick(match, 1, { superPressed: true });
  assert.equal(wizard.attack, null);
  match.superstar.holder = wizard;
  tick(match, 1, { superPressed: true });
  assert.equal(wizard.attack.type, 'aaaaClones');
  assert.equal(match.superstar.holder, null);
  tick(match, Math.ceil(signatureAttacks.aaaaClones.from / rules.step));
  assert.equal(match.clones.length, 5);
  assert.ok(match.clones.every(clone => clone.owner === wizard && clone.cpu && clone.fighter.size === wizard.fighter.size * cloneScale));
  const clone = match.clones.at(-1);
  assert.ok(strike(rival, clone, { damage: 1, force: 1, x: -1, y: 0, lift: 0 }, match));
  tick(match, 1);
  assert.equal(match.clones.length, 4);
  tick(match, 150);
  assert.ok(rival.damage > 0);
});
