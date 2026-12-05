import { actions, attackPolicy, combatFeatureNames, combatFeatures } from '../../combat/attack-model.js';
import { canUseSuper } from '../../combat/clones.js';
import { resizeScale } from '../../combat/status.js';
import { attacks, shrinkTime } from './profile.js';

export { actions, affine, actionScores, attackActionInput as zunchyActionInput, bestAttackAction as bestZunchyAction }
  from '../../combat/attack-model.js';
export const featureNames = Object.freeze([...combatFeatureNames, 'rivalShrunk']);

export function observeZunchy(player, target, match, context) {
  if (player.owner || player.fighter.moves?.super !== 'zunchyShrink') return;
  const reach = attacks.zunchyBombs.range * resizeScale(player, match);
  if (Math.abs(context.dx) > reach) return;
  const hasSuperstar = canUseSuper(player, match);
  return {
    legal: hasSuperstar ? actions : actions.slice(0, -1),
    features: [
      ...combatFeatures(player, target, context, reach, hasSuperstar),
      Number(shrinkTime(player, match) > 0),
    ],
  };
}

export function zunchyAttackPolicy(model) {
  return attackPolicy(model, observeZunchy);
}
