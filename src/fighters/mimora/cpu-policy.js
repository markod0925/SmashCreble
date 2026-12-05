import { attackPolicy, combatFeatureNames, combatFeatures } from '../../combat/attack-model.js';
import { canSummonClones, canUseSuper } from '../../combat/clones.js';
import { resizeScale } from '../../combat/status.js';
import { clamp } from '../../math.js';
import { borrowedPower } from '../bomm/profile.js';
import { signatureAttacks } from '../index.js';
import { assaultRemaining } from '../olivar/companions.js';
import { fighterIdentity, mirrorTarget, mirrorTime } from './mirror.js';
import { attacks, mirrorSeconds } from './profile.js';

export const featureNames = Object.freeze([
  ...combatFeatureNames,
  'lightReach', 'lightWindup', 'lightProjectile',
  'tapReach', 'tapWindup', 'tapProjectile',
  'holdReach', 'holdWindup', 'holdProjectile',
  'tapGuardWindow', 'mirrorRemaining', 'arenaClonesOnSuper',
]);

function moveFeatures(move, arenaWidth) {
  return [
    clamp((move?.range ?? 0) / arenaWidth, 0, 1),
    clamp(move?.from ?? 0, 0, 1),
    Number(Boolean(move?.projectile)),
  ];
}

export function observeKirbi(player, target, match, context) {
  if (player.owner || fighterIdentity(player).id !== 'mimora') return;
  const moves = player.fighter.moves;
  const light = signatureAttacks[moves.light];
  const tap = signatureAttacks[borrowedPower(player, match)?.move ?? moves.tap];
  const hold = signatureAttacks[moves.hold];
  const reach = Math.max(attacks.mimoraBombs.range, light?.range ?? 0, tap?.range ?? 0, hold?.range ?? 0) *
    resizeScale(player, match);
  const hasSuperstar = canUseSuper(player, match) && Boolean(mirrorTarget(player, match));
  if (Math.abs(context.dx) > reach && !hasSuperstar) return;

  const legal = ['wait', 'light'];
  if (assaultRemaining(player, match) <= 1e-9) {
    legal.push('tap');
    if (!hold?.summonsClones || canSummonClones(player, match, hold.summonsClones)) legal.push('hold');
  }
  if (hasSuperstar) legal.push('super');

  const arenaWidth = match.arena.definition.bounds.side;
  return {
    legal,
    features: [
      ...combatFeatures(player, target, context, reach, hasSuperstar),
      ...moveFeatures(light, arenaWidth),
      ...moveFeatures(tap, arenaWidth),
      ...moveFeatures(hold, arenaWidth),
      Number(Boolean(tap?.guardWindow)),
      clamp(mirrorTime(player, match) / mirrorSeconds, 0, 1),
      Number(Boolean(match.arena.definition.rivalClonesOnSuper)),
    ],
  };
}

export function kirbiAttackPolicy(model) {
  return attackPolicy(model, observeKirbi);
}
