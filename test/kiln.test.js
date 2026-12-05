import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMatch, tickMatch } from '../src/combat/match.js';
import { fighters } from '../src/fighters/index.js';

function prepare(fighterId) {
  const match = createMatch([fighterId, 'bramble'].map((id, slot) => ({
    slot, fighter: fighters.find(fighter => fighter.id === id), cpu: false,
  })));
  match.countdown = 0;
  return match;
}

function input(match, buttons) {
  tickMatch(match, new Map([[0, { x: 0, y: 0, ...buttons }]]));
}

test('Kiln uses its own light hit values and the shared heavy charge scaling', () => {
  const lightMatch = prepare('kiln');
  input(lightMatch, { lightPressed: true });
  const [light] = lightMatch.fighters;
  assert.equal(light.attack.type, 'light');
  assert.equal(light.attack.damage, 6);
  assert.equal(light.attack.force, 4);

  const regularMatch = prepare('rivet');
  input(regularMatch, { lightPressed: true });
  const [regular] = regularMatch.fighters;
  assert.equal(regular.attack.damage, 6.5 * regular.fighter.power);
  assert.equal(regular.attack.force, 6);

  const heavyMatch = prepare('kiln');
  const regularHeavyMatch = prepare('rivet');
  for (const match of [heavyMatch, regularHeavyMatch]) {
    input(match, { heavyPressed: true, heavy: true });
    input(match, {});
  }
  const [heavy] = heavyMatch.fighters;
  const [regularHeavy] = regularHeavyMatch.fighters;
  assert.equal(heavy.attack.type, 'heavy');
  assert.equal(regularHeavy.attack.type, 'heavy');
  assert.equal(heavy.attack.force, regularHeavy.attack.force);
  assert.ok(Math.abs(heavy.attack.damage / heavy.fighter.power - regularHeavy.attack.damage / regularHeavy.fighter.power) < 1e-9);
});
