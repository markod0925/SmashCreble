import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { multiply, one, transform, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';

const linen = '#f6eee0';
const seam = '#bdc1ca';
const dark = '#344153';
const skin = '#ebb590';
const steel = '#bdc9d6';
const broth = '#e88c38';
const joint = (parent, position, angles = zero) => multiply(parent, transform(position, one, angles));
const ease = t => smoothStep(clamp(t, 0, 1));
const pulse = t => Math.sin(Math.PI * clamp(t, 0, 1));
const swing = (age, at) => ease((age - at + .107) / .107) * ease((at + .22 - age) / .22);

const coat = [
  part('plate', [0, 1.48, 0], [.91, 1.02, .61], linen),
  part('bevel', [0, 1.04, .03], [.92, .17, .65], '#d7d4ce'),
  part('box', [.09, 1.42, .32], [.049, .61, .032], seam, [0, 0, -.085]),
  part('bevel', [-.182, 1.87, .31], [.143, .365, .081], dark, [0, 0, -.69]),
  part('bevel', [.167, 1.86, .31], [.143, .36, .081], dark, [0, 0, .66]),
  part('bevel', [0, 1.735, .365], [.169, .15, .108], '#596377'),
];
for (const side of [-1, 1]) {
  for (let i = 0; i < 3; i++) {
    coat.push(part('bevel', [side * .161, 1.57 - i * .148, .327], [.066, .068, .04], dark));
  }
}
const head = [
  part('bevel', [0, .316, .015], [.726, .761, .653], skin),
  part('bevel', [.018, .335, .358], [.146, .138, .128], '#f4c2a0'),
  part('grin', [.027, .162, .338], [.35, .261, .071], '#8f4746', [0, 0, -.12]),
  part('bevel', [.022, .211, .373], [.233, .061, .041], '#fff0d9', [0, 0, -.11]),
  part('bevel', [.017, .104, .369], [.157, .067, .034], '#d87971'),
  part('plate', [0, .65, .006], [.81, .234, .69], '#d9dce2'),
  part('plate', [0, .887, -.013], [.84, .437, .72], linen),
  part('bevel', [-.271, 1.034, -.021], [.364, .495, .693], '#f6efe5', [0, 0, .16]),
  part('bevel', [0, 1.134, .017], [.425, .541, .735], '#fff9ee', [0, 0, -.04]),
  part('bevel', [.256, 1.146, -.006], [.361, .628, .703], '#f5eee4', [0, 0, -.12]),
];
for (const side of [-1, 1]) {
  head.push(
    part('bevel', [side * .165, .438, .313], [.097, .155, .041], '#3a3136', [0, side * .15, side * .12]),
    part('bevel', [side * .258, .277, .283], [.126, .073, .045], '#dd907c', [0, side * .28, 0]),
    part('box', [side * .201, .877, .356], [.044, .318, .021], '#d9d8da', [0, 0, side * .05]),
  );
}
const sleeve = [part('plate', [0, -.156, 0], [.333, .427, .348], linen)];
const forearm = [
  part('bevel', [0, -.122, 0], [.291, .328, .302], linen),
  part('plate', [0, -.252, .01], [.305, .117, .316], '#d9dce2'),
  part('bevel', [0, -.334, .035], [.278, .21, .258], skin),
];
const trousers = [part('plate', [0, -.213, 0], [.33, .54, .377], '#cdd2dc')];
const shoe = [
  part('bevel', [0, -.181, 0], [.27, .468, .268], '#cdd2dc'),
  part('bevel', [0, -.422, .105], [.345, .223, .507], linen),
  part('box', [0, -.514, .134], [.327, .066, .454], dark),
];
const spoon = [
  part('tube', [0, .203, 0], [.077, .79, .085], '#ae6e45'),
  part('bevel', [0, .635, .013], [.248, .389, .144], '#cb8d50'),
  part('bevel', [0, .65, .083], [.16, .264, .049], '#e5a060'),
];
const fork = [
  part('bevel', [0, -.206, 0], [.086, .56, .09], '#75869a'),
  part('plate', [0, .093, 0], [.295, .142, .095], steel, zero, .42),
];
for (const x of [-.114, -.038, .038, .114]) {
  fork.push(part('horn', [x, .254, 0], [.046, .268, .082], '#ecf6ff', [0, 0, -x * .66], .55));
}
const knife = [
  part('bevel', [0, -.251, 0], [.17, .409, .124], dark),
  part('box', [0, -.047, 0], [.24, .074, .146], steel, zero, .44),
  part('leaf', [0, .265, .012], [.29, .581, .123], '#e8f4fa', [0, 0, -.09], .61),
  part('box', [-.033, .144, .075], [.037, .215, .035], '#ffffff', [0, 0, -.11], .83),
];
const bowl = [
  part('bevel', [0, -.088, 0], [.624, .29, .552], '#687c91'),
  part('disk', [0, .041, 0], [.641, .085, .57], '#c4d2db'),
  part('disk', [0, .093, 0], [.534, .065, .477], broth, zero, .45),
];

export const portrait = { heading: .32, targetY: 1.71, fov: .53 };

export function draw(renderer, fighter, position, time, options) {
  const { heading = .32, facing = 1, attack, running = 0, airborne = false, verticalSpeed = 0,
    charging = false, guarding = false, landing = 0, flash = false, wobble = 0 } = options;
  const age = attack?.age ?? 0;
  const forkToss = attack?.type === 'cheForkToss';
  const dunk = attack?.type === 'cheSoupDunk';
  const soupThrow = attack?.type === 'cheSoupThrow';
  const barrage = attack?.type === 'cheKitchenBarrage';
  const soupRelease = barrage ? attack.from + attack.volleyEvery : attack?.from;
  const utensil = forkToss || barrage ? swing(age, attack.from) : 0;
  const pour = soupThrow || barrage ? swing(age, soupRelease) : 0;
  const plunge = dunk ? swing(age, attack.swallowAt) : 0;
  const tossUp = dunk ? swing(age, attack.biteAt) : 0;
  const wind = forkToss || soupThrow || barrage || dunk ? pulse(age / attack.from) : 0;
  const stride = Math.sin(time * 15) * running;
  const rise = airborne ? clamp(verticalSpeed / 10, -1, 1) : 0;
  const spring = attack?.type === 'recovery' ? pulse(age / attack.duration) : 0;
  const squat = 1.19 * landing + (guarding ? .23 : charging ? .18 : 0) + .21 * plunge;
  const root = fighterRoot(position, fighter.size,
    [0, heading + facing * (.32 * utensil + .38 * pour), wobble + facing * (.2 * utensil + .23 * pour)], attack);
  const body = joint(root, [0, .073 * Math.abs(stride) + Math.sin(time * 5.3) * .026 - squat, .13 * pour],
    [.19 * running - .27 * wind + .39 * utensil + .5 * pour + .47 * plunge - .28 * tossUp - .38 * spring, 0, .11 * stride]);
  renderer.parts(coat, body, flash);
  renderer.parts(head, joint(body, [0, 1.94, .012], [-.24 * pour - .24 * plunge + .18 * tossUp, .12 * stride, -.1 * stride + .16 * wind]), flash);

  for (const side of [-1, 1]) {
    const leading = side === facing;
    const flick = leading ? utensil : 0;
    const scoop = (leading ? 1 : .79) * pour;
    const windArm = leading ? wind : .33 * wind;
    const shoulder = joint(body, [side * .46, 1.824 + .09 * flick, 0],
      [-side * .86 * stride - 2.03 * flick - 1.62 * scoop + .94 * windArm - 1.19 * plunge -
        1.92 * tossUp - .52 * rise - .95 * spring - (guarding ? .63 : 0), 0, side * (.24 + .48 * flick + .35 * windArm)]);
    renderer.parts(sleeve, shoulder, flash);
    const elbow = joint(shoulder, [0, -.346, 0], [-.27 - .81 * windArm - .31 * scoop - .6 * plunge, 0, side * .087]);
    renderer.parts(forearm, elbow, flash);
    const hand = joint(elbow, [0, -.345, .055]);
    if (!leading) renderer.parts(spoon, joint(hand, [side * .105, 0, .105], [-.14 + .3 * stride, .16, side * .33]), flash);
    if (leading && forkToss && age < attack.from) renderer.parts(fork, joint(hand, [0, 0, .15], [-.58, 0, -.13]), flash);
    if (leading && barrage && age < attack.from) renderer.parts(knife, joint(hand, [0, 0, .15], [-.57, 0, -.19]), flash);
    if (leading && (soupThrow || (barrage && age >= attack.from)) && age < soupRelease) {
      renderer.parts(bowl, joint(hand, [0, .032, .21], [.44, 0, .24]), flash);
    }

    const legSwing = airborne ? side * .47 - .47 * rise : side * stride * .91;
    const hip = joint(root, [side * .208, 1.06 - squat * .62, -.08 * wind],
      [legSwing + .27 * wind + (leading ? -.32 : .21) * (utensil + pour) - .36 * spring, 0, side * .086]);
    renderer.parts(trousers, hip, flash);
    renderer.parts(shoe, joint(hip, [0, -.478, 0], [Math.max(0, legSwing * .42) + .27 * plunge, 0, 0]), flash);
  }
}

export function drawSoupPot(renderer, [x, y, z], attack, time) {
  const { age, duration, mouth, facing, scale } = attack;
  const reveal = ease(age / .151) * ease((duration - age) / .16);
  if (reveal <= 0) return;
  const center = x + facing * mouth.reach;
  const width = 1.67 * scale * reveal;
  const height = 1.02 * reveal * scale;
  const surface = y + height * .92;
  renderer.object('bevel', [center, y + height * .49, z], [width, height, width * .81], '#4c5d70', [0, .23, 0]);
  renderer.object('disk', [center, surface, z], [width * 1.01, .104 * reveal, width * .82], steel, zero, .34);
  renderer.object('disk', [center, surface + .058, z], [width * .84, .031, width * .67], broth, zero, .53);
  for (const side of [-1, 1]) {
    renderer.object('box', [center + side * width * .49, surface - height * .2, z],
      [width * .29, .121 * reveal, width * .25], dark, [0, 0, side * .11]);
  }
  for (let i = 0; i < 5; i++) {
    const phase = (time * 1.53 + i * .38) % 1;
    renderer.object('gem', [center + width * .32 * Math.sin(i * 2.6), surface + (.055 + phase * .49) * scale, z + .37 * Math.cos(i)],
      [.09 * scale, .11 * scale, .085 * scale], i % 2 ? '#fbb85a' : '#f8d999', [0, time, phase], .82, reveal * (1 - phase));
  }
}

export const projectiles = {
  cheFork(renderer, { x, y, vx, scale }) {
    const root = transform([x, y, .49], [scale, scale, scale], [0, 0, -Math.sign(vx) * Math.PI / 2]);
    renderer.parts(fork, root);
  },
  cheKnife(renderer, { x, y, vx, lane, scale }, time) {
    const root = transform([x, y, .5], [scale, scale, scale], [.21, time * 6, Math.sign(vx) * (time * (19 + lane * 3) + lane)]);
    renderer.parts(knife, root);
  },
  cheSoup(renderer, { x, y, vx, vy, scale }, time) {
    const facing = Math.sign(vx);
    const tilt = Math.atan2(vy * facing, vx * facing);
    renderer.object('bevel', [x, y, .5], [1.01 * scale, .54 * scale, .44 * scale], broth, [0, time * 5, tilt], .61);
    for (let i = 0; i < 5; i++) {
      const drop = (.26 + i * .152) * scale;
      renderer.object('gem', [x - facing * drop, y + Math.sin(i * 2 + time * 21) * .265 * scale, .63],
        [.2 * scale, .15 * scale, .13 * scale], i % 2 ? '#f9c862' : '#8db765', [0, time * 7, tilt], .75);
    }
  },
};
