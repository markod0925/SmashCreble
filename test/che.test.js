import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { captureProgress, capturingAttack } from '../src/combat/status.js';
import { fighters } from '../src/fighters/index.js';

function prepare(positions, facing = 1) {
  const match = createMatch(['che', 'rivet', 'vi'].slice(0, positions.length + 1).map((id, slot) =>
    ({ slot, fighter: fighters.find(fighter => fighter.id === id), cpu: false })));
  match.countdown = 0;
  match.superstar.cooldown = 60;
  match.fighters.forEach((player, i) => { player.x = i ? positions[i - 1] : 0; });
  match.fighters[0].facing = facing;
  return match;
}

function tick(match, frames, input = {}, rivalInput = {}) {
  const controls = new Map([[0, { x: 0, y: 0, ...input }], [1, { x: 0, y: 0, ...rivalInput }]]);
  for (let frame = 0; frame < frames; frame++) tickMatch(match, controls);
}

test('Che! throws the fork on light attack and the soup on hold', () => {
  const fork = prepare([-3.8, 3.8], -1);
  tick(fork, 1, { lightPressed: true });
  tick(fork, 17);
  const [utensil] = fork.projectiles;
  assert.equal(utensil.kind, 'cheFork');
  assert.ok(utensil.vx < 0);
  tick(fork, 29);
  assert.equal(fork.fighters[1].damage, utensil.hit.damage);
  assert.equal(fork.fighters[2].damage, 0);

  const soup = prepare([5.3]);
  tick(soup, 1, { specialPressed: true, special: true });
  tick(soup, 88, { special: true });
  assert.equal(soup.fighters[0].attack.type, 'cheSoupThrow');
  tick(soup, 38);
  const [broth] = soup.projectiles;
  assert.equal(broth.kind, 'cheSoup');
  tick(soup, 55);
  assert.equal(soup.fighters[1].damage, broth.hit.damage);
  assert.ok(soup.events.some(({ type, color }) => type === 'waterSplash' && color === '#ffac50'));
});

test('Into the Soup holds one front rival, blocks their movement and releases them with damage', () => {
  const match = prepare([2.31, -2.31]);
  const [chef, rival, rear] = match.fighters;
  tick(match, 1, { specialPressed: true, special: true });
  tick(match, 1);
  const dunk = chef.attack;
  assert.equal(dunk.type, 'cheSoupDunk');
  while (dunk.age < dunk.swallowAt) tick(match, 1);
  assert.equal(captureProgress(dunk), 1);
  assert.equal(capturingAttack(rival, match), dunk);
  const heldAt = [rival.x, rival.y];
  tick(match, 15, {}, { x: 1, jumpPressed: true, lightPressed: true });
  assert.deepEqual([rival.x, rival.y], heldAt);
  assert.equal(rival.attack, null);
  assert.equal(capturingAttack(rear, match), undefined);
  while (dunk.age < dunk.biteAt) tick(match, 1);
  assert.equal(capturingAttack(rival, match), undefined);
  assert.equal(rival.damage, dunk.damage);
  assert.ok(rival.vy > 0);
  assert.equal(rear.damage, 0);
});

test('Kitchen Barrage consumes the Superstar and launches a knife fan followed by soup', () => {
  const match = prepare([8]);
  const [chef] = match.fighters;
  tick(match, 1, { superPressed: true });
  assert.equal(chef.attack, null);
  match.superstar.holder = chef;
  tick(match, 1, { superPressed: true });
  assert.equal(chef.attack.type, 'cheKitchenBarrage');
  assert.equal(match.superstar.holder, null);
  tick(match, 38);
  assert.deepEqual(match.projectiles.map(({ kind }) => kind), ['cheKnife', 'cheKnife', 'cheKnife']);
  const [low, middle, high] = match.projectiles;
  assert.ok(low.vy < middle.vy && middle.vy < high.vy);
  assert.ok(match.projectiles.every(({ vx }) => vx > 0));
  tick(match, 37);
  assert.equal(match.projectiles.filter(({ kind }) => kind === 'cheSoup').length, 1);
  tick(match, 65);
  assert.ok(match.fighters[1].damage >= middle.hit.damage);
});
