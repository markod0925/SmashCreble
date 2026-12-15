import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { shockedTime } from '../src/combat/status.js';
import { fighters, signatureAttacks } from '../src/fighters/index.js';

function prepare(positions, facing = 1) {
  const match = createMatch(['uuuu-e-aiah', 'rivet', 'vi'].slice(0, positions.length + 1).map((id, slot) =>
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

test('Electric Orb travels forward and holding special fires a longer electric laser', () => {
  const orb = prepare([-4.4, 3.8], -1);
  tick(orb, 1, { lightPressed: true });
  tick(orb, 17);
  const [projectile] = orb.projectiles;
  assert.equal(projectile.kind, 'aiahOrb');
  assert.ok(projectile.vx < 0);
  tick(orb, 43);
  assert.equal(orb.fighters[1].damage, projectile.hit.damage);
  assert.equal(orb.fighters[2].damage, 0);

  const laser = prepare([7.1, -3.8]);
  tick(laser, 1, { specialPressed: true, special: true });
  tick(laser, 88, { special: true });
  assert.equal(laser.fighters[0].attack.type, 'aiahLaser');
  tick(laser, 57);
  assert.equal(laser.fighters[1].damage, signatureAttacks.aiahLaser.damage);
  assert.ok(shockedTime(laser.fighters[1], laser) > 0);
  assert.equal(laser.fighters[2].damage, 0);
});

test('Back Ram strikes from behind and stays on the stage when the other side is off the ledge', () => {
  const match = prepare([4, -2.4]);
  const [beast, rival, rear] = match.fighters;
  rival.facing = -1;
  tick(match, 1, { specialPressed: true, special: true });
  tick(match, 1);
  assert.equal(beast.attack.type, 'aiahBackRam');
  tick(match, 29);
  assert.ok(beast.x > rival.x);
  assert.equal(beast.facing, -1);
  assert.equal(rival.damage, signatureAttacks.aiahBackRam.damage);
  assert.ok(rival.vx < 0);
  assert.equal(rear.damage, 0);

  const edge = prepare([0]);
  const [attacker, defender] = edge.fighters;
  defender.x = defender.grounded.right - .2;
  defender.facing = -1;
  attacker.x = defender.x - 3.05;
  tick(edge, 1, { specialPressed: true });
  tick(edge, 41);
  assert.ok(attacker.x < defender.x);
  assert.ok(attacker.grounded);
  assert.equal(defender.damage, 0);
});

test('Spine Burst needs the Superstar and launches twelve spikes that hit on both sides', () => {
  const match = prepare([4.7, -4.7]);
  const [beast, right, left] = match.fighters;
  tick(match, 1, { superPressed: true });
  assert.equal(beast.attack, null);
  match.superstar.holder = beast;
  tick(match, 1, { superPressed: true });
  assert.equal(beast.attack.type, 'aiahSpineBurst');
  assert.equal(match.superstar.holder, null);
  tick(match, 45);
  const spikes = [...match.projectiles];
  assert.equal(spikes.length, 12);
  assert.ok(spikes.every(({ kind }) => kind === 'aiahSpine'));
  assert.ok(spikes.some(({ vx }) => vx > 0) && spikes.some(({ vx }) => vx < 0));
  assert.ok(spikes.some(({ vy }) => vy > 0) && spikes.some(({ vy }) => vy < 0));
  tick(match, 62);
  assert.equal(right.damage, spikes[0].hit.damage);
  assert.equal(left.damage, spikes[0].hit.damage);
});
