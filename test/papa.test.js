import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rules } from '../src/combat/arena.js';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { captureProgress, capturingAttack } from '../src/combat/status.js';
import { fighters, signatureAttacks } from '../src/fighters/index.js';
import { diveMotion } from '../src/fighters/papa/profile.js';

function prepare(positions, facing = 1) {
  const match = createMatch(['papa', 'rivet', 'vi'].slice(0, positions.length + 1).map((id, slot) =>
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

test('Papà slaps with a flipper and a tap thrusts farther in the facing direction', () => {
  const close = prepare([1.8]);
  tick(close, 1, { lightPressed: true });
  tick(close, 20);
  assert.equal(close.fighters[1].damage, signatureAttacks.papaFlipper.damage);

  const thrust = prepare([-2.82, 2.5], -1);
  tick(thrust, 1, { specialPressed: true, special: true });
  tick(thrust, 1);
  assert.equal(thrust.fighters[0].attack.type, 'papaThrust');
  tick(thrust, 35);
  assert.equal(thrust.fighters[1].damage, signatureAttacks.papaThrust.damage);
  assert.equal(thrust.fighters[2].damage, 0);
});

test('Holding special swallows a rival, holds them briefly, and spits them forward', () => {
  const match = prepare([2.31]);
  const [papa, rival] = match.fighters;
  tick(match, 1, { specialPressed: true, special: true });
  tick(match, 88, { special: true });
  const gulp = papa.attack;
  assert.equal(gulp.type, 'papaGulp');
  while (gulp.age < gulp.swallowAt) tick(match, 1);
  assert.equal(capturingAttack(rival, match), gulp);
  assert.equal(captureProgress(gulp), 1);
  assert.equal(rival.damage, 0);
  while (gulp.age < gulp.biteAt) tick(match, 1);
  assert.equal(capturingAttack(rival, match), undefined);
  assert.equal(rival.damage, gulp.damage);
  assert.ok(rival.vx > 0);
});

test('Dive and Breach spends the Superstar, carries a rival underwater, and hits on resurfacing', () => {
  const match = prepare([-3.26, 2.1], -1);
  const [papa, rival, rear] = match.fighters;
  tick(match, 1, { superPressed: true });
  assert.equal(papa.attack, null);
  match.superstar.holder = papa;
  tick(match, 1, { superPressed: true });
  assert.equal(match.superstar.holder, null);
  const dive = papa.attack;
  assert.equal(dive.type, 'papaDive');
  while (dive.age < dive.from) tick(match, 1);
  assert.equal(capturingAttack(rival, match), dive);
  assert.equal(capturingAttack(rear, match), undefined);
  while (dive.age < .61) tick(match, 1);
  assert.equal(diveMotion(dive).underwater, true);
  assert.equal(capturingAttack(rival, match), dive);
  assert.equal(rival.damage, 0);
  tick(match, Math.ceil(.39 / rules.step));
  assert.equal(diveMotion(dive).underwater, false);
  assert.ok(diveMotion(dive).shift > 0);
  while (dive.age < dive.biteAt) tick(match, 1);
  assert.equal(rival.damage, dive.damage);
  assert.ok(rival.vx < 0 && rival.vy > 0);
  assert.equal(capturingAttack(rival, match), undefined);
  assert.equal(rear.damage, 0);
  assert.ok(match.events.some(event => event.type === 'waterSplash'));
});
