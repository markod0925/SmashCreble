import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { strike } from '../src/combat/hits.js';
import { captureProgress, capturingAttack } from '../src/combat/status.js';
import { cloneScale } from '../src/combat/state.js';
import { fighters, signatureAttacks } from '../src/fighters/index.js';

function prepare(positions, facing = 1) {
  const match = createMatch(['niente', 'rivet', 'vi'].slice(0, positions.length + 1).map((id, slot) =>
    ({ slot, fighter: fighters.find(fighter => fighter.id === id), cpu: false })));
  match.countdown = 0;
  match.superstar.cooldown = 60;
  match.fighters.forEach((player, i) => { player.x = i ? positions[i - 1] : 0; });
  match.fighters[0].facing = facing;
  return match;
}

function tick(match, frames, input = {}, rival = {}) {
  const controls = new Map([[0, { x: 0, y: 0, ...input }], [1, { x: 0, y: 0, ...rival }]]);
  for (let frame = 0; frame < frames; frame++) tickMatch(match, controls);
}

test('Tail Sweep trips a front rival and Bite lunges and damages on tap', () => {
  const sweep = prepare([1.98, -2.02]);
  const [, front, rear] = sweep.fighters;
  tick(sweep, 1, { lightPressed: true });
  tick(sweep, 23);
  assert.equal(front.damage, signatureAttacks.nienteSweep.damage);
  assert.ok(front.trip && front.hitstun);
  tick(sweep, 7, {}, { jumpPressed: true });
  assert.ok(front.grounded);
  assert.equal(rear.damage, 0);
  tick(sweep, 65);
  assert.equal(front.trip, null);
  tick(sweep, 1, {}, { jumpPressed: true });
  assert.ok(front.vy > 0);

  const bite = prepare([-2.58], -1);
  tick(bite, 1, { specialPressed: true, special: true });
  tick(bite, 1);
  assert.equal(bite.fighters[0].attack.type, 'nienteBite');
  tick(bite, 38);
  assert.equal(bite.fighters[1].damage, signatureAttacks.nienteBite.damage);
  assert.ok(bite.fighters[0].x < 0);
});

test('Constrict holds one rival visibly in the coil before releasing them with damage', () => {
  const match = prepare([2.67, -2.11]);
  const [serpent, front, rear] = match.fighters;
  tick(match, 1, { specialPressed: true, special: true });
  tick(match, 88, { special: true });
  const coil = serpent.attack;
  assert.equal(coil.type, 'nienteCoil');
  tick(match, 65);
  assert.equal(captureProgress(coil), 1);
  assert.equal(capturingAttack(front, match), coil);
  assert.equal(capturingAttack(rear, match), undefined);
  const heldAt = [front.x, front.y];
  tick(match, 25, {}, { x: 1, jumpPressed: true, lightPressed: true });
  assert.deepEqual([front.x, front.y], heldAt);
  assert.equal(front.attack, null);
  assert.equal(front.damage, 0);
  tick(match, 36);
  assert.equal(capturingAttack(front, match), undefined);
  assert.equal(front.damage, coil.damage);
  assert.ok(front.vx > 0);
});

test('Serpent Swarm spends the Superstar on six half-size CPU serpents that bite and vanish when hit', () => {
  const match = prepare([6.7]);
  const [serpent, rival] = match.fighters;
  tick(match, 1, { superPressed: true });
  assert.equal(serpent.attack, null);
  match.superstar.holder = serpent;
  tick(match, 1, { superPressed: true });
  assert.equal(serpent.attack.type, 'nienteSwarm');
  assert.equal(match.superstar.holder, null);
  tick(match, 39);
  assert.equal(match.clones.length, 6);
  assert.ok(match.clones.every(clone => clone.owner === serpent && clone.cpu &&
    clone.fighter.size === serpent.fighter.size * cloneScale && clone.fighter.moves.light === 'nienteHatchlingBite'));
  for (let frame = 0; frame < 244 && !rival.damage; frame++) tick(match, 1);
  assert.ok(rival.damage >= signatureAttacks.nienteHatchlingBite.damage);
  const [clone] = match.clones;
  const hit = { damage: 6, force: 5, x: -1, y: .2, lift: 1 };
  assert.equal(strike(rival, clone, hit, match), true);
  assert.equal(clone.stocks, 0);
  tick(match, 1);
  assert.ok(!match.clones.includes(clone));
});
