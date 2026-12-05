import assert from 'node:assert/strict';
import test from 'node:test';
import { arenas, defaultArena } from '../src/arenas/index.js';
import { platformHeight, rules } from '../src/combat/arena.js';
import { strike } from '../src/combat/hits.js';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { fighters } from '../src/fighters/index.js';

const lineup = fighters.slice(0, 2).map((fighter, slot) => ({ slot, fighter, cpu: false }));

function begin(arena) {
  const match = createMatch(lineup, arena);
  match.countdown = 0;
  return match;
}

function step(match, input) {
  tickMatch(match, input ? new Map([[0, { x: 0, y: 0, ...input }]]) : new Map());
}

function approachEdge(player, platform, inward) {
  const edge = inward > 0 ? platform.left : platform.right;
  Object.assign(player, { grounded: null, x: edge - .6 * inward, y: platformHeight(platform, edge) - 1.8,
    vx: 0, vy: -2, jumps: 0, recovered: true });
}

test('a fighter with no jumps can grab either edge and jump back onto a rotating platform', () => {
  for (const inward of [1, -1]) {
    const match = begin(arenas.find(({ id }) => id === 'gdmr'));
    const [player] = match.fighters;
    const [deck] = match.arena.platforms;
    approachEdge(player, deck, inward);
    step(match, { x: inward });
    assert.equal(player.ledge?.platform, deck);
    assert.equal(player.facing, inward);
    assert.equal(player.vy, 0);
    assert.equal(player.jumps, 0);

    const oldY = player.y;
    for (let i = 0; i < 30; i++) step(match);
    assert.notEqual(player.y, oldY);
    assert.equal(player.ledge?.platform, deck);
    step(match, { jumpPressed: true });
    for (let i = 0; !player.grounded && i < 1 / rules.step; i++) step(match);
    assert.equal(player.grounded, deck);
    assert.ok(player.x > deck.left && player.x < deck.right);
    assert.equal(player.ledge, null);
    assert.equal(player.usedLedge, false);
    assert.ok(player.jumps > 0 && !player.recovered);
  }
});

test('letting go and being hit both release a grab without granting another grab in midair', () => {
  for (const hit of [false, true]) {
    const match = begin();
    const [player, rival] = match.fighters;
    const [deck] = match.arena.platforms;
    approachEdge(player, deck, 1);
    step(match, { x: 1 });
    assert.equal(player.ledge?.platform, deck);
    if (hit) strike(rival, player, { damage: 8, force: 8, x: -1, y: .5, lift: 2 }, match);
    else step(match, { y: -1 });
    assert.equal(player.ledge, null);
    assert.equal(player.usedLedge, true);
    approachEdge(player, deck, 1);
    player.hitstun = 0;
    step(match, { x: 1 });
    assert.equal(player.ledge, null);
    assert.ok(player.vy < 0);
  }
});

test('a platform that disappears releases its hanger and a released fighter can cross the blast boundary', () => {
  const match = begin();
  const [player] = match.fighters;
  const [, raised] = match.arena.platforms;
  approachEdge(player, raised, -1);
  step(match, { x: -1 });
  assert.equal(player.ledge?.platform, raised);
  raised.inactive = true;
  step(match);
  assert.equal(player.ledge, null);
  const { side, bottom } = defaultArena.bounds;
  Object.assign(player, { x: side - 1, y: bottom + 1, vy: 0 });
  step(match);
  assert.equal(player.stocks, rules.stocks);
  player.y = bottom - .1;
  step(match);
  assert.equal(player.stocks, rules.stocks - 1);
});
