import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { multiply, one, transform, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';
import { attacks, goldCount } from './profile.js';

const charcoal = '#34353d';
const seams = '#62616a';
const leather = '#534036';
const skin = '#e5ad87';
const steel = '#8d949e';
const gold = '#efa934';
const joint = (parent, position, angles = zero) => multiply(parent, transform(position, one, angles));
const ease = t => smoothStep(clamp(t, 0, 1));
const pulse = t => Math.sin(Math.PI * clamp(t, 0, 1));
const snap = (age, at, recovery = .19) =>
  ease((age - at + .095) / .095) * ease((at + recovery - age) / recovery);

const torso = [
  part('plate', [0, 1.53, 0], [.76, .9, .55], charcoal),
  part('bevel', [0, 1.145, .01], [.79, .19, .58], '#292931'),
  part('box', [0, 1.115, .311], [.19, .128, .054], steel),
  part('box', [-.17, 1.548, .28], [.25, .234, .068], seams, [0, 0, .08]),
  part('box', [.115, 1.606, .285], [.05, .578, .043], seams, [0, 0, -.06]),
  part('tube', [0, 1.995, .014], [.285, .195, .25], skin),
];
const head = [
  part('bevel', [0, .326, .052], [.715, .75, .646], skin),
  part('bevel', [.03, .298, .375], [.151, .125, .136], '#ecb997'),
  part('grin', [.03, .169, .364], [.296, .211, .053], '#7a4144', [0, 0, -.13]),
  part('bevel', [.027, .143, .385], [.136, .047, .035], '#d87672', [0, 0, -.09]),
  part('plate', [0, .639, .007], [.86, .174, .754], '#4c4e59'),
  part('bevel', [0, .773, -.035], [.765, .345, .692], seams),
  part('bevel', [.018, .747, .328], [.315, .248, .17], '#373841'),
  part('bevel', [.018, .752, .419], [.236, .171, .078], '#ffe583', zero, .89),
  part('bevel', [.035, .775, .457], [.117, .065, .018], '#fff8cf', zero, 1),
];
for (const side of [-1, 1]) {
  head.push(
    part('bevel', [side * .164, .421, .331], [.117, .162, .064], '#fff0d9', [0, side * .14, side * .11]),
    part('bevel', [side * .157, .414, .368], [.066, .112, .029], '#342e32', [0, side * .14, .12]),
    part('box', [side * .167, .514, .336], [.155, .045, .041], '#4b3835', [0, 0, -side * .14]),
  );
}

const upperArm = [part('plate', [0, -.175, 0], [.295, .432, .331], charcoal)];
const lowerArm = [part('bevel', [0, -.129, 0], [.243, .361, .267], seams),
  part('bevel', [0, -.311, .034], [.269, .219, .262], leather)];
const thigh = [part('plate', [0, -.228, 0], [.345, .537, .391], charcoal)];
const boot = [
  part('bevel', [0, -.194, 0], [.277, .486, .318], charcoal),
  part('bevel', [0, -.456, .117], [.343, .254, .521], leather),
  part('box', [0, -.568, .123], [.344, .078, .516], '#2b2427'),
  part('bevel', [0, -.441, .28], [.307, .145, .236], '#796052'),
];
const pickaxe = [
  part('tube', [0, .124, 0], [.091, 1.29, .094], '#735144', [0, 0, .085]),
  part('bevel', [0, .698, 0], [.261, .156, .155], steel),
  part('horn', [-.267, .651, 0], [.161, .491, .181], '#6b717e', [0, 0, 1.77]),
  part('horn', [.263, .647, 0], [.148, .48, .171], steel, [0, 0, -1.78]),
];
const ore = [
  part('rock', [0, 0, 0], [.73, 1.11, .68], '#bf7045', [.15, .55, -.13]),
  part('rock', [.152, .223, .141], [.392, .64, .385], '#e59b62', [.13, .68, -.3]),
  part('gem', [.17, .277, .315], [.192, .39, .142], '#f4be7e', [.13, .52, -.29]),
  part('plate', [0, -.126, .028], [.705, .111, .688], leather, [.08, 0, -.16]),
];
const handDiamond = [part('gem', [0, -.013, .186], [.36, .572, .333], '#8edcf4', [0, .3, -.65], .7)];
const goldBar = [
  part('bevel', [0, 0, 0], [.57, .258, .331], gold, zero, .47),
  part('bevel', [0, .104, .02], [.447, .05, .247], '#ffe68c', zero, .74),
];

export const portrait = { heading: .36, targetY: 1.48, fov: .53 };

export function draw(renderer, fighter, position, time, options) {
  const { heading = .36, facing = 1, running = 0, airborne = false, verticalSpeed = 0, landing = 0,
    guarding = false, charging = false, attack, flash = false, wobble = 0 } = options;
  const age = attack?.age ?? 0;
  const jumpingKick = attack?.type === 'aaahJumpKick';
  const kicking = jumpingKick || attack?.type === 'aaahKick';
  const kick = kicking ? snap(age, attack.from, jumpingKick ? .27 : .19) : 0;
  const tuck = kicking ? pulse(age / attack.from) : 0;
  const diamond = attack?.type === 'aaahDiamond';
  const goldRush = attack?.type === 'aaahGoldRush';
  const aim = airborne ? clamp(verticalSpeed / 10, -1, 1) : 0;
  const stride = Math.sin(time * 15) * running;
  const squat = landing * 1.13 + (guarding ? .25 : charging ? .16 : 0);
  const recovery = attack?.type === 'recovery' ? pulse(age / attack.duration) : 0;
  let throwing = diamond ? snap(age, attack.from, .23) : 0;
  let barsInHand = 0;
  if (goldRush) {
    const { from, volleyEvery } = attacks.aaahGoldRush;
    for (let i = 0; i < goldCount; i++) {
      const release = from + i * volleyEvery;
      throwing = Math.max(throwing, snap(age, release));
      if (age < release) barsInHand++;
    }
  }
  const winding = diamond || goldRush ? pulse(age / attack.from) : 0;
  const root = fighterRoot(position, fighter.size,
    [0, heading + facing * (.48 * kick + .36 * throwing), wobble + facing * (.14 * kick - .15 * throwing)], attack);
  const body = joint(root, [0, Math.abs(stride) * .064 + Math.sin(time * 5) * .024 - squat, .125 * throwing],
    [.16 * running - .34 * kick - .23 * winding + .43 * throwing - .23 * recovery, .12 * stride, .11 * stride]);
  renderer.parts(torso, body, flash);
  renderer.parts(head, joint(body, [0, 1.98, 0], [.26 * kick - .29 * throwing, -.12 * stride, -.065 * stride]), flash);
  renderer.parts(ore, joint(body, [-facing * .46, 1.06, -.51], [.22 * tuck, .24, facing * (.27 + .24 * stride)]), flash);

  for (const side of [-1, 1]) {
    const leading = side === facing;
    const strike = leading ? kick : 0;
    const coil = leading ? tuck : 0;
    const legSwing = airborne ? side * .43 - .41 * aim : side * stride * .92;
    const hip = joint(root, [side * .211, 1.119 - .66 * squat, .13 * strike],
      [legSwing * (1 - strike) - 1.47 * strike - .79 * coil - .32 * recovery + (jumpingKick && !leading ? .62 * kick : 0), 0, side * .095]);
    renderer.parts(thigh, hip, flash);
    renderer.parts(boot, joint(hip, [0, -.502 - .10 * strike, 0],
      [Math.max(0, legSwing * .43) * (1 - strike) + 1.09 * coil - .11 * strike + (jumpingKick && !leading ? .49 * kick : 0), 0, 0]), flash);

    const toss = leading ? throwing : 0;
    const wind = leading ? winding : 0;
    const shoulder = joint(body, [side * .432, 1.824 + .09 * toss, 0],
      [-side * .8 * stride + .68 * kick - 1.94 * toss + 1.03 * wind - .45 * aim - .65 * recovery - (guarding ? .61 : 0),
        side * .045, side * (.25 + .56 * kick + .14 * wind)]);
    renderer.parts(upperArm, shoulder, flash);
    const elbow = joint(shoulder, [0, -.344, 0], [-.21 - .67 * wind - .21 * toss - (guarding ? .58 : 0), 0, side * .09]);
    renderer.parts(lowerArm, elbow, flash);
    const hand = joint(elbow, [0, -.31, .035]);
    if (!leading) renderer.parts(pickaxe, joint(hand, [side * .085, 0, .15], [-.31 + .21 * stride, .12, side * (.22 + .38 * kick)]), flash);
    if (leading && diamond && age < attack.from) renderer.parts(handDiamond, hand, flash);
    if (leading) {
      for (let i = 0; i < barsInHand; i++) {
        renderer.parts(goldBar, joint(hand, [.03 * i, .201 * i - .09, .156], [.21, side * i * .12, -.18]), flash);
      }
    }
  }
}

export const projectiles = {
  aaahDiamond(renderer, { x, y, vx, vy, scale }, time) {
    const facing = Math.sign(vx);
    const tilt = Math.atan2(-vx, vy);
    renderer.object('horn', [x, y, .49], [.48 * scale, 1.06 * scale, .5 * scale], '#69c5ed', [0, time * 8, tilt], .69);
    renderer.object('gem', [x - facing * .17 * scale, y + .079 * scale, .67],
      [.295 * scale, .38 * scale, .25 * scale], '#d8fcff', [0, .47, tilt], .87);
  },
  aaahGold(renderer, { x, y, vx, scale }, time) {
    const root = transform([x, y, .48], [scale, scale, scale], [time * 6, time * 8, Math.sign(vx) * time * 11]);
    renderer.parts(goldBar, root);
  },
};
