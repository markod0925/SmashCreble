import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { multiply, one, TAU, transform, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';
import { deityCount, rayHalfWidth } from './deities.js';

const red = '#ee4c4a';
const amber = '#ffae45';
const yellow = '#ffe563';
const toast = '#d79059';
const crust = '#a8543b';
const gold = '#ffcc75';
const joint = (parent, position, angles = zero) => multiply(parent, transform(position, one, angles));
const ease = t => smoothStep(clamp(t, 0, 1));
const pulse = t => Math.sin(Math.PI * clamp(t, 0, 1));

const cone = [
  part('horn', [0, 1.12, .02], [1.32, 1.99, 1.15], '#ecc344', [0, .34, Math.PI]),
  part('horn', [0, 1.158, .157], [.97, 1.95, .96], '#fdd54f', [0, .18, Math.PI]),
  part('leaf', [.212, 1.224, .461], [.254, 1.621, .085], '#fff394', [0, -.41, Math.PI + .21]),
  part('plate', [0, 2.022, .024], [1.36, .141, 1.12], '#e8a84a', [.071, 0, -.065]),
];
for (let i = 0; i < 4; i++) {
  const width = 1.02 - i * .204;
  cone.push(part('bevel', [-.021, 1.866 - i * .327, .457 - i * .087],
    [width, .046, .075], '#bf8839', [0, .04, -.055]));
}
const head = [
  part('bevel', [0, .29, -.024], [1.65, .848, 1.12], crust, [.016, 0, -.082]),
  part('bevel', [0, .328, .064], [1.54, .761, 1.086], toast, [.016, 0, -.082]),
  part('bevel', [0, .344, .513], [1.384, .671, .249], '#e8aa73', [0, 0, -.082]),
  part('box', [.189, .53, .548], [.861, .069, .067], '#f2bd84', [0, 0, -.082]),
  part('box', [-.283, .223, .622], [.538, .048, .041], '#cf865c', [0, 0, -.082]),
  part('bevel', [.031, .151, .611], [.56, .28, .105], '#622d3d', [.03, 0, -.082]),
];
for (const side of [-1, 1]) {
  head.push(
    part('bevel', [side * .329, .42 - side * .026, .627], [.136, .187, .063], '#533447', [0, side * .09, .12]),
    part('bevel', [side * .47, .28 - side * .035, .61], [.169, .082, .041], '#c46b57', [0, side * .16, -.082]),
  );
}
const jaw = [
  part('bevel', [0, -.041, .226], [1.41, .248, .828], toast, [0, 0, -.082]),
  part('grin', [.035, .024, .665], [.48, .294, .064], '#792b3e', [.07, 0, -.064]),
  part('bevel', [.041, -.01, .702], [.263, .075, .05], '#f48f86', [0, 0, -.05]),
];
const tongues = [
  [[-.62, 1.55, .023], .55, 1.56, -.41], [[.65, 1.57, -.075], .53, 1.62, .39],
  [[-.389, 1.22, -.449], .67, 1.98, -.22], [[.424, 1.11, -.449], .59, 1.65, .23],
  [[.016, .756, -.195], .51, 1.21, -.11],
];

export const portrait = { heading: .29, targetY: 1.52, fov: .54 };

export function draw(renderer, fighter, position, time, options) {
  const { heading = .29, facing = 1, attack, running = 0, airborne = false, verticalSpeed = 0,
    charging = false, guarding = false, landing = 0, flash = false, wobble = 0 } = options;
  const age = attack?.age ?? 0;
  const squashing = attack?.type === 'eeSquash';
  const squash = squashing ? ease((age - attack.from + .035) / .064) * ease((attack.until + .08 - age) / .17) : 0;
  const hop = squashing ? pulse(age / attack.from) : 0;
  const ignition = attack?.type === 'eeIgnite' ? pulse((age - attack.from + .09) / .29) : 0;
  const gulping = attack?.type === 'eeGulp';
  const gape = gulping ? ease((age - .032) / .19) * ease((attack.swallowAt + .055 - age) / .19) : 0;
  const full = gulping && attack.capture ? pulse((age - attack.swallowAt) / (attack.biteAt - attack.swallowAt)) : 0;
  const spit = gulping ? pulse((age - attack.biteAt + .024) / .235) : 0;
  const summon = attack?.summonsDeities ? pulse(age / attack.duration) : 0;
  const rise = airborne ? clamp(verticalSpeed / 10, -1, 1) : 0;
  const sway = Math.sin(time * 14) * running;
  const crouch = landing * 1.14 + (guarding ? .23 : charging ? .16 : 0);
  const recovery = attack?.type === 'recovery' ? pulse(age / attack.duration) : 0;
  const hover = .091 * Math.sin(time * 5.9) + .086 * Math.abs(sway) - crouch - .19 * squash;
  const root = fighterRoot(position, fighter.size,
    [0, heading + facing * (.19 * ignition + .25 * spit), wobble + facing * (.17 * running + .26 * squash - .2 * hop)], attack);
  const body = multiply(root, transform([0, hover, .12 * squash],
    [1 + .26 * squash + .19 * full, 1 - .25 * squash + .145 * hop + .08 * summon, 1 + .26 * squash + .17 * full],
    [.16 * running + .43 * squash - .2 * rise - .36 * recovery - .2 * summon, .15 * sway, .11 * sway]));
  renderer.parts(cone, body, flash);
  for (const [i, [anchor, width, length, angle]] of tongues.entries()) {
    const ripple = Math.sin(time * 14 + i * 2.1);
    const tip = transform(anchor, [width, length * (1 + .15 * ripple + .27 * running + .23 * summon), width * .81],
      [Math.PI + .25 * rise - .29 * running - .14 * ripple - .43 * recovery, i * .37, angle + .13 * ripple]);
    renderer.mesh('leaf', multiply(body, tip), flash ? '#ffffff' : red, .73);
    const inner = transform([0, -.12, -.283], [.56, .69, .41], [0, .09, -.12 * ripple]);
    renderer.mesh('leaf', multiply(multiply(body, tip), inner), flash ? '#ffffff' : amber, .89, .93);
  }
  const upper = multiply(body, transform([0, 2.145 + .25 * gape - .17 * squash, .14 * (gape + spit)],
    [1 + .3 * squash + .22 * gape + .19 * full, 1 - .2 * squash + .11 * full, 1 + .13 * gape + .13 * full],
    [-.42 * gape + .27 * ignition + .22 * squash + .46 * spit - .43 * summon, -.12 * sway, -.14 * sway - .17 * hop]));
  renderer.parts(head, upper, flash);
  renderer.parts(jaw, joint(upper, [0, -.045 - .25 * gape - .095 * ignition, .065 + .21 * gape + .16 * spit],
    [.82 * gape + .29 * ignition + .55 * spit, 0, -.075 * gape]), flash);
  if (full || summon) {
    const glow = Math.max(.3 * full, .53 * summon);
    const heat = transform([0, 1.67, .42], [1.68, 2.35, 1.05], [0, time, .15 * sway]);
    renderer.mesh('gem', multiply(body, heat), '#ff9971', .89, glow * .32);
  }
}

export function drawBurn(renderer, [x, y, z], size, time) {
  for (let i = 0; i < 8; i++) {
    const phase = (time * 2.1 + i / 8) % 1;
    const angle = TAU * i / 8 + time * 5.2;
    renderer.object('leaf', [x + Math.sin(angle) * .68 * size, y + (.44 + phase * 2.4) * size, z + Math.cos(angle) * .7],
      [.17 * size, (.38 + .29 * (1 - phase)) * size, .14 * size], i % 2 ? amber : red,
      [0, angle, .38 * Math.sin(angle)], .91, 1 - phase);
  }
}

export function drawDivineRays(renderer, attack, time) {
  const { age, deityLanes: lanes, from, impactAt, duration } = attack;
  const warning = ease((age - from) / (impactAt - from));
  const alpha = ease((age - from) / .19) * ease((duration - age) / .21);
  for (let i = 0; i < deityCount; i++) {
    const lane = lanes[i % lanes.length];
    const offset = (Math.floor(i / lanes.length) - (lanes.length === 1 ? 1 : 0)) * 1.02;
    const x = lane.x + offset;
    const y = lane.top + .53 + .11 * Math.sin(time * 8 + i);
    const tint = ['#ffcc7b', '#a8ddff', '#e3b2fb'][i];
    renderer.object('gem', [x, y, -.2], [.91, 1.24, .58], tint, [0, time * .53, Math.PI], .83, alpha);
    renderer.object('disk', [x, y + .69, -.13], [1.12, .084, .72], '#fff1b1', [.14, time * .84, -.13], 1, alpha);
    for (const side of [-1, 1]) {
      renderer.object('leaf', [x + side * .43, y + .071, -.26], [.62, .96, .18], tint, [0, side * .68, -side * .75], .94, alpha * .9);
      renderer.object('gem', [x + side * .13, y + .12, .149], [.093, .156, .063], '#fffdec', zero, 1, alpha);
    }
  }
  for (const { x, bottom, top } of lanes) {
    const height = top - bottom;
    const middle = bottom + height * .5;
    const width = rayHalfWidth * 2;
    if (age < impactAt) {
      renderer.object('box', [x, middle, .47], [width, height, .26], '#e9a1f2', zero, .95, .15 + .16 * warning);
      for (const side of [-1, 1]) {
        renderer.object('box', [x + side * rayHalfWidth, middle, .54], [.049, height, .055], '#fff0ba', zero, 1, .52 + .42 * warning);
      }
    } else {
      const beam = ease((duration - age) / .39);
      renderer.object('box', [x, middle, .84], [width, height, .62], '#eea6ff', [0, .08, 0], 1, .78 * beam);
      renderer.object('box', [x, middle, .93], [width * .53, height, .72], '#fff6cb', zero, 1, .91 * beam);
      for (let i = 0; i < 7; i++) {
        const phase = (time * 12 + i / 7) % 1;
        renderer.object('gem', [x + .58 * Math.sin(i * 2.5 + time * 11), bottom + phase * height, 1.09],
          [.18 * beam, .48 * beam, .13 * beam], gold, [0, time * 8, .16], .98, beam);
      }
    }
  }
}

export const projectiles = {
  eeEmber(renderer, { x, y, vx, scale }, time) {
    const facing = Math.sign(vx);
    renderer.object('bevel', [x, y, .58], [.75 * scale, .61 * scale, .47 * scale], amber, [0, time * 6, .39], .92);
    renderer.object('gem', [x + .12 * facing * scale, y, .74], [.39 * scale, .42 * scale, .25 * scale], yellow, [0, time * 7, .39], 1);
    for (let i = 0; i < 4; i++) {
      renderer.object('leaf', [x - (.25 + i * .194) * facing * scale, y + Math.sin(time * 19 + i) * .22 * scale, .47],
        [(.42 - i * .05) * scale, .71 * scale, .16 * scale], i % 2 ? '#f47042' : red,
        [0, .24, facing * 1.54], .88, .94 - i * .15);
    }
  },
};
