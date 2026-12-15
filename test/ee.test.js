import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rules } from '../src/combat/arena.js';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { capturingAttack } from '../src/combat/status.js';
import { fighters, signatureAttacks } from '../src/fighters/index.js';

function prepare(positions) {
  const match = createMatch(['ee', 'rivet', 'vi', 'kiln'].slice(0, positions.length + 1).map((id, slot) =>
    ({ slot, fighter: fighters.find(fighter => fighter.id === id), cpu: false })));
  match.countdown = 0;
  match.superstar.cooldown = 60;
  match.fighters.forEach((player, i) => { player.x = i ? positions[i - 1] : 0; });
  return match;
}

function tick(match, frames, inputs = {}) {
  const controls = new Map(Object.entries(inputs).map(([slot, input]) => [Number(slot), { x: 0, y: 0, ...input }]));
  for (let frame = 0; frame < frames; frame++) tickMatch(match, controls);
}

test('Ee! hops into a squash and gulps one rival when special is held', () => {
  const squash = prepare([1.78]);
  tick(squash, 1, { 0: { lightPressed: true } });
  assert.ok(squash.fighters[0].vy > 0);
  tick(squash, 38);
  assert.equal(squash.fighters[1].damage, signatureAttacks.eeSquash.damage);

  const gulp = prepare([2.35, -2.35]);
  const [ee, front, rear] = gulp.fighters;
  tick(gulp, 1, { 0: { specialPressed: true, special: true } });
  tick(gulp, 88, { 0: { special: true } });
  assert.equal(ee.attack.type, 'eeGulp');
  tick(gulp, 65);
  assert.equal(capturingAttack(front, gulp), ee.attack);
  assert.equal(capturingAttack(rear, gulp), undefined);
  tick(gulp, 43);
  assert.equal(capturingAttack(front, gulp), undefined);
  assert.equal(front.damage, signatureAttacks.eeGulp.damage);
  assert.ok(front.vx > 0);
});

test('Ignite applies four burn ticks after contact and a shield stops ignition', () => {
  const match = prepare([4.45]);
  const [ee, rival] = match.fighters;
  tick(match, 1, { 0: { specialPressed: true, special: true } });
  tick(match, 1);
  assert.equal(ee.attack.type, 'eeIgnite');
  for (let frame = 0; frame < 60 && !rival.burn; frame++) tick(match, 1);
  assert.ok(rival.burn);
  const initialDamage = rival.damage;
  assert.ok(initialDamage > 0);
  tick(match, Math.ceil(2.1 / rules.step));
  assert.equal(rival.burn, null);
  assert.equal(rival.damage, initialDamage + 8);

  const blocked = prepare([3.8]);
  tick(blocked, 1, { 0: { specialPressed: true } });
  tick(blocked, 52, { 1: { guard: true } });
  assert.equal(blocked.fighters[1].burn, null);
  assert.equal(blocked.fighters[1].damage, 0);
  assert.ok(blocked.events.some(({ type }) => type === 'block'));
});

test('Divine Rays warns at fixed locations and takes one stock only on a clean hit', () => {
  const match = prepare([4.1, -4.1, 8.2]);
  const [ee, hit, escaping, guarding] = match.fighters;
  tick(match, 1, { 0: { superPressed: true } });
  assert.equal(ee.attack, null);
  match.superstar.holder = ee;
  tick(match, 1, { 0: { superPressed: true } });
  const attack = ee.attack;
  assert.equal(attack.type, 'eeDivineRays');
  assert.equal(match.superstar.holder, null);
  while (attack.age < attack.from) tick(match, 1);
  assert.deepEqual(attack.deityLanes.map(({ x }) => x), [hit.x, escaping.x, guarding.x]);
  const marked = attack.deityLanes.map(({ x }) => x);
  assert.equal(hit.stocks, rules.stocks);
  while (attack.age < attack.impactAt) tick(match, 1, { 2: { x: 1 }, 3: { guard: true } });
  assert.deepEqual(attack.deityLanes.map(({ x }) => x), marked);
  assert.equal(hit.stocks, rules.stocks - 1);
  assert.ok(hit.respawn > 0);
  assert.equal(escaping.stocks, rules.stocks);
  assert.equal(guarding.stocks, rules.stocks);
  assert.equal(ee.stocks, rules.stocks);
  tick(match, 45);
  assert.equal(hit.stocks, rules.stocks - 1);
});
