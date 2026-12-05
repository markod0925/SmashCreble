import { platformCenter } from './arena.js';
import { isInvulnerable } from './status.js';
import { clamp } from '../math.js';

export const actions = Object.freeze(['wait', 'light', 'tap', 'hold', 'super']);
export const combatFeatureNames = Object.freeze([
  'horizontalGap', 'heightGap', 'closingSpeed', 'facingTarget', 'samePlatform',
  'grounded', 'rivalGrounded', 'rivalAttacking', 'rivalGuarding', 'rivalInvulnerable',
  'rivalHitstun', 'rivalStagger', 'ownEdgeDistance', 'rivalTowardEdge',
  'ownDamage', 'rivalDamage', 'hasSuperstar',
]);

export function combatFeatures(player, target, { floor, dx, dy }, reach, hasSuperstar) {
  const edgeDistance = floor ? Math.min(player.x - floor.left, floor.right - player.x) : reach;
  const relativeSpeed = (player.vx - target.vx) * Math.sign(dx);
  return [
    clamp(Math.abs(dx) / reach, 0, 1),
    clamp(dy / reach, -1, 1),
    clamp(relativeSpeed / player.fighter.speed, -1, 1),
    Number(dx * player.facing >= 0),
    Number(Boolean(player.grounded && player.grounded === target.grounded)),
    Number(Boolean(player.grounded)),
    Number(Boolean(target.grounded)),
    Number(Boolean(target.attack)),
    Number(Boolean(target.guarding)),
    Number(isInvulnerable(target)),
    Number(target.hitstun > 0),
    Number(target.stagger > 0),
    clamp(edgeDistance / reach, -1, 1),
    Number(Boolean(floor && dx * (player.x - platformCenter(floor)) > 0)),
    clamp(player.damage / 100, 0, 1),
    clamp(target.damage / 100, 0, 1),
    Number(hasSuperstar),
  ];
}

export function attackActionInput(action, player, { x, jumpPressed }) {
  if (action === 'wait') player.aiDelay = .24;
  else if (player.aiDelay <= 0) player.aiDelay = .96;
  if (action === 'super') return { x, y: 0, superPressed: true };
  return {
    x, y: 0, jumpPressed,
    lightPressed: action === 'light',
    specialPressed: action === 'tap' || action === 'hold',
    special: action === 'hold',
  };
}

export function affine(row, inputs) {
  let sum = row[inputs.length];
  for (let i = 0; i < inputs.length; i++) sum += row[i] * inputs[i];
  return sum;
}

export function actionScores(model, features) {
  const inputs = model.hidden.length ? model.hidden.map(row => Math.tanh(affine(row, features))) : features;
  return model.output.map(row => affine(row, inputs));
}

export function bestAttackAction(model, { features, legal }) {
  const scores = actionScores(model, features);
  return legal.reduce((best, action) => scores[actions.indexOf(action)] > scores[actions.indexOf(best)] ? action : best);
}

export function attackPolicy(model, observe) {
  return (player, target, match, context) => {
    const observation = observe(player, target, match, context);
    if (observation) return attackActionInput(bestAttackAction(model, observation), player, context);
  };
}
