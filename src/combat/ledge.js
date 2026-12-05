import { platformHeight } from './arena.js';
import { bodyHalfWidth, bodySize, combatants } from './state.js';
import { clamp, smoothStep } from '../math.js';

const hangDuration = 1.5;
const climbDuration = .44;

const available = (platform) => !platform.inactive && !platform.falling;

// Anchor offsets in model units for fighters that grip with a mouth or tail.
export const ledgeGrips = {
  bomm: [.88, 1.31], cerbero: [1.32, 2.12], 'murena-man': [1.25, 2.09],
  nuvol: [.78, 1.24], packman: [.75, 1.43], papa: [1.52, 1.19], vi: [1.55, 1.45],
};

const hangHeight = (player) => ledgeGrips[player.fighter.id]?.[1] ?? 2.15;

export function ledgePosition({ platform, inward }) {
  const x = inward > 0 ? platform.left : platform.right;
  return [x, platformHeight(platform, x)];
}

function placeAtLedge(player, match, progress) {
  const ledge = player.ledge;
  const { platform, inward } = ledge;
  const [x, y] = ledgePosition(ledge);
  const size = bodySize(player, match);
  const outside = (ledgeGrips[player.fighter.id]?.[0] ?? Math.max(.74, bodyHalfWidth(player, 1) + .13)) * size;
  const inside = Math.min((platform.right - platform.left) / 2, .95 * size);
  // Rise above the lip before crossing it, then come down inside the platform.
  const across = smoothStep(clamp((progress - .29) / .71, 0, 1));
  player.x = x + inward * (across * (outside + inside) - outside);
  player.y = y + (platformHeight(platform, player.x) - y) * across +
    size * (-hangHeight(player) * (1 - progress) + 2.85 * Math.sin(Math.PI * progress));
  player.facing = inward;
}

export function grabLedge(player, input, from, match) {
  if (player.grounded || player.ledge || player.usedLedge || player.drop || player.vy >= 0 ||
      player.attack || player.charging || player.stagger || input.y < -.55 || Math.abs(input.x) < .23) return;
  const inward = Math.sign(input.x);
  const size = bodySize(player, match);
  const height = hangHeight(player);
  let nearest = Infinity;
  let candidate;
  for (const platform of match.arena.platforms) {
    if (!available(platform)) continue;
    const [x, y] = ledgePosition({ platform, inward });
    const previousX = inward > 0 ? platform.previousLeft : platform.previousRight;
    const gap = (x - player.x) * inward;
    const below = y - player.y;
    if ((previousX - from.x) * inward < 0 || gap < -.18 * size || gap > 1.05 * size ||
        below < height * .6 * size || below > (height + .65) * size) continue;
    const distance = Math.hypot(gap, below - height * size);
    if (distance >= nearest || combatants(match).some(({ ledge }) => ledge?.platform === platform && ledge.inward === inward)) continue;
    nearest = distance;
    candidate = platform;
  }
  if (!candidate) return;
  player.ledge = { platform: candidate, inward, age: 0, climb: null };
  player.usedLedge = true;
  player.vx = 0;
  player.vy = 0;
  placeAtLedge(player, match, 0);
}

export function advanceLedge(player, input, dt, match, free) {
  const ledge = player.ledge;
  if (!free || !available(ledge.platform) || !match.arena.platforms.includes(ledge.platform)) {
    player.ledge = null;
    return null;
  }
  if (ledge.climb === null) {
    ledge.age += dt;
    if (input.y < -.55 || input.dropPressed || ledge.age >= hangDuration) {
      player.ledge = null;
      return null;
    }
    if (input.jumpPressed) {
      ledge.climb = 0;
      match.events.push({ type: 'jump', x: player.x, y: player.y + .06, color: player.fighter.color });
    }
  }
  if (ledge.climb === null) {
    placeAtLedge(player, match, 0);
    return null;
  }
  ledge.climb = Math.min(1, ledge.climb + dt / climbDuration);
  placeAtLedge(player, match, ledge.climb);
  return ledge.climb === 1 ? ledge.platform : null;
}
