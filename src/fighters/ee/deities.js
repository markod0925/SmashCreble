import { strike } from '../../combat/hits.js';
import { knockOut } from '../../combat/knockout.js';
import { areRivals, bodyCenter, combatants } from '../../combat/state.js';
import { direction } from '../../math.js';

export const deityCount = 3;
export const rayHalfWidth = .73;

function markLanes(owner, match, facing) {
  const lanes = [];
  const rivals = match.fighters.filter(rival => areRivals(owner, rival) && rival.stocks && !rival.respawn)
    .sort((a, b) => Math.abs(a.x - owner.x) - Math.abs(b.x - owner.x));
  for (const rival of rivals) {
    if (lanes.some(({ x }) => Math.abs(x - rival.x) < 2 * rayHalfWidth)) continue;
    lanes.push({ x: rival.x, bottom: rival.y - 1.38, top: rival.y + 4.65 });
    if (lanes.length === deityCount) break;
  }
  if (!lanes.length) lanes.push({ x: owner.x + facing * 2.3, bottom: owner.y - 1.38, top: owner.y + 4.65 });
  return lanes;
}

function disintegrate(rival, match) {
  match.events.push({ type: 'blink', x: rival.x, y: rival.y + bodyCenter(rival, match), color: '#ffe2a1' });
  knockOut(rival, match);
  return true;
}

export function advanceDeities(owner, attack, match) {
  if (attack.age < attack.from) return;
  if (!attack.deityLanes) {
    attack.deityLanes = markLanes(owner, match, attack.facing);
    match.events.push({ type: 'superstar', x: owner.x, y: owner.y + 2.55, color: '#ffc876' });
  }
  if (attack.age < attack.impactAt || attack.deityFired) return;
  attack.deityFired = true;
  match.events.push({ type: 'wandLightning', x: owner.x, y: owner.y + 2.5, color: '#fff2aa' });
  for (const rival of combatants(match)) {
    if (!areRivals(owner, rival)) continue;
    const height = rival.y + bodyCenter(rival, match);
    if (!attack.deityLanes.some(({ x, bottom, top }) =>
      Math.abs(rival.x - x) <= rayHalfWidth && height >= bottom && height <= top)) continue;
    strike(owner, rival, {
      damage: 20, force: 12, x: direction(rival.x - owner.x, attack.facing), y: .57, lift: 3.2,
      applyEffect: disintegrate,
    }, match);
  }
}
