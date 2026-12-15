import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { fighters, signatureAttacks } from '../src/fighters/index.js';

function prepare(positions, facing = 1) {
  const match = createMatch(['aaah', 'rivet', 'vi'].slice(0, positions.length + 1).map((id, slot) =>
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

test('Aaa!h kicks at close range and a tap jumps into a longer kick', () => {
  const standing = prepare([1.8]);
  tick(standing, 1, { lightPressed: true });
  tick(standing, 24);
  assert.equal(standing.fighters[1].damage, signatureAttacks.aaahKick.damage);

  const leaping = prepare([2.62]);
  const [miner, rival] = leaping.fighters;
  tick(leaping, 1, { specialPressed: true, special: true });
  tick(leaping, 1);
  assert.equal(miner.attack.type, 'aaahJumpKick');
  assert.equal(miner.grounded, null);
  assert.ok(miner.vy > 0);
  tick(leaping, 37);
  assert.equal(rival.damage, signatureAttacks.aaahJumpKick.damage);
});

test('Holding special throws the diamond toward the rival the miner is facing', () => {
  const match = prepare([-6, 4], -1);
  const [miner, front, rear] = match.fighters;
  tick(match, 1, { specialPressed: true, special: true });
  tick(match, 88, { special: true });
  assert.equal(miner.attack.type, 'aaahDiamond');
  tick(match, 35);
  const [diamond] = match.projectiles;
  assert.equal(diamond.kind, 'aaahDiamond');
  assert.ok(diamond.vx < 0);
  tick(match, 42);
  assert.equal(front.damage, diamond.hit.damage);
  assert.equal(rear.damage, 0);
});

test('Gold Rush consumes the Superstar and throws three damaging ingots in sequence', () => {
  const match = prepare([4, -4]);
  const [miner, front, rear] = match.fighters;
  tick(match, 1, { superPressed: true });
  assert.equal(miner.attack, null);
  match.superstar.holder = miner;
  tick(match, 1, { superPressed: true });
  assert.equal(miner.attack.type, 'aaahGoldRush');
  assert.equal(match.superstar.holder, null);
  const ingots = new Set();
  for (let frame = 0; frame < 179; frame++) {
    tick(match, 1);
    for (const projectile of match.projectiles) ingots.add(projectile);
  }
  assert.deepEqual([...ingots].map(({ kind }) => kind), ['aaahGold', 'aaahGold', 'aaahGold']);
  assert.ok([...ingots].every(({ vx }) => vx > 0));
  assert.ok(front.damage >= [...ingots][0].hit.damage);
  assert.equal(rear.damage, 0);
});
