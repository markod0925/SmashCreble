import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { cross, multiply, normalize, one, sub, TAU, transform, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';

const green = '#4aa45c';
const leaf = '#69c577';
const dark = '#317749';
const belly = '#b7df8b';
const cream = '#fff0d3';
const joint = (parent, position, angles = zero) => multiply(parent, transform(position, one, angles));
const ease = t => smoothStep(clamp(t, 0, 1));
const pulse = t => Math.sin(Math.PI * clamp(t, 0, 1));
const snap = (age, at, recovery = .2) =>
  ease((age - at + .091) / .091) * ease((at + recovery - age) / recovery);

const neck = [
  part('bevel', [0, .51, .048], [.963, .795, 1.09], green, [.1, 0, -.048]),
  part('bevel', [0, .29, .21], [.841, .364, .81], belly, [.13, 0, 0]),
  part('bevel', [0, .697, .26], [.993, .353, .414], dark, [.09, 0, .047]),
  part('bevel', [0, .755, .314], [.938, .14, .416], leaf, [.07, 0, .047]),
];
const head = [
  part('bevel', [0, .17, .132], [1.01, .69, .823], '#e3d0a6', [.11, 0, -.05]),
  part('bevel', [0, .173, .362], [.941, .607, .503], cream, [.092, 0, -.054]),
  part('bevel', [0, .006, .576], [.566, .256, .22], '#573948'),
  part('bevel', [.01, .155, .641], [.191, .128, .123], '#915466', [.14, 0, -.079]),
];
for (const side of [-1, 1]) {
  head.push(
    part('bevel', [side * .23, .269, .573], [.133, .18, .066], '#373743', [0, side * .14, side * .13]),
    part('gem', [side * .23 - .02, .309, .608], [.041, .05, .025], '#fff9e9', zero, .56),
    part('bevel', [side * .332, .121, .582], [.153, .08, .056], '#eeb19f', [0, side * .22, .1 * side]),
    part('horn', [side * .164, -.038, .658], [.092, .167, .078], '#fff7dd', [0, 0, Math.PI + .12 * side]),
  );
}
const jaw = [
  part('bevel', [0, -.063, .386], [.79, .273, .52], '#f0d7b6', [.12, 0, -.049]),
  part('grin', [.013, .028, .65], [.459, .258, .072], '#723d53', [.11, 0, -.076]),
  part('bevel', [.024, -.015, .69], [.231, .055, .048], '#e99195'),
];
const ear = [
  part('bevel', [0, .291, 0], [.269, .741, .242], '#ead7b4', [-.09, 0, .075]),
  part('bevel', [0, .327, .116], [.166, .54, .061], '#e6ae9b', [-.11, 0, .068]),
  part('bevel', [0, .544, .134], [.112, .133, .039], '#f5bcab', [-.13, 0, .065]),
];

function drawSegment(renderer, parent, start, end, width, color) {
  const delta = sub(end, start);
  const up = normalize(delta);
  const right = normalize(cross(up, Math.abs(up[1]) < .98 ? [0, 1, 0] : [0, 0, 1]));
  const forward = cross(right, up);
  const middle = start.map((value, i) => (value + end[i]) / 2);
  const length = Math.hypot(...delta) + .13 * width;
  const matrix = [...right.map(n => n * width), 0, ...up.map(n => n * length), 0,
    ...forward.map(n => n * width * .81), 0, ...middle, 1];
  renderer.mesh('bevel', multiply(parent, matrix), color);
}

export const portrait = { heading: .65, targetY: .9, fov: .48 };

export function draw(renderer, fighter, position, time, options) {
  const { heading = .65, facing = 1, attack, running = 0, airborne = false, verticalSpeed = 0,
    charging = false, guarding = false, landing = 0, flash = false, wobble = 0 } = options;
  const age = attack?.age ?? 0;
  const sweep = attack?.type === 'nienteSweep' ? snap(age, attack.from, .23) : 0;
  const bite = attack?.type === 'nienteBite' || attack?.type === 'nienteHatchlingBite';
  const wind = bite ? pulse(age / attack.from) : 0;
  const lunge = bite ? snap(age, attack.from) : 0;
  const grab = attack?.type === 'nienteCoil';
  const reach = grab ? snap(age, attack.from, .25) : 0;
  const squeeze = grab && attack.capture ? pulse((age - attack.from) / (attack.biteAt - attack.from)) : 0;
  const swarm = attack?.type === 'nienteSwarm' ? pulse(age / attack.duration) : 0;
  const recovery = attack?.type === 'recovery' ? pulse(age / attack.duration) : 0;
  const rise = airborne ? clamp(verticalSpeed / 10, -1, 1) : 0;
  const gait = Math.sin(time * 16);
  const crouch = landing * 1.09 + (guarding ? .16 : charging ? .12 : 0);
  const root = fighterRoot(position, fighter.size,
    [0, heading + facing * (.31 * lunge - .25 * sweep + .21 * reach), wobble + facing * (.12 * lunge - .09 * reach)], attack);
  const spine = joint(root, [0, .068 * Math.sin(time * 7) + .06 * Math.abs(gait) * running - crouch, .16 * lunge],
    [running * .12 - .24 * rise - .36 * recovery - .24 * swarm, gait * running * .19, -.1 * gait * running]);
  renderer.parts(neck, spine, flash);

  let start = [0, .49, -.41];
  for (let i = 0; i < 10; i++) {
    const along = i / 9;
    const wave = Math.sin(time * (7.2 + 5.2 * running) - i * .59);
    const angle = wave * (.29 + .61 * running) + facing * (sweep * (1.55 + 1.36 * along) - reach * 2.26 * along + squeeze * 1.1 + swarm * .98 * along);
    const step = .274 + .084 * sweep - .09 * squeeze;
    const end = [
      start[0] + Math.sin(angle) * step,
      .34 - .22 * along + .08 * wave * running + rise * .29 * along + recovery * .43 * along + swarm * .43 * along,
      start[2] - Math.cos(angle) * step,
    ];
    const width = .91 * (1 - .86 * along);
    drawSegment(renderer, spine, start, end, width, flash ? '#ffffff' : i % 3 === 1 ? dark : i % 2 ? green : leaf);
    start = end;
  }

  const face = multiply(spine, transform([0, .713 - .11 * sweep + .22 * swarm, .402 + .39 * lunge + .13 * reach],
    [1 + .15 * lunge, 1 + .16 * wind - .08 * lunge, 1 + .11 * lunge], [-.36 * wind + .24 * lunge + .19 * sweep - .17 * swarm,
      -.15 * gait * running + .21 * squeeze, .09 * gait * running]));
  renderer.parts(head, face, flash);
  renderer.parts(jaw, joint(face, [0, -.005 - .193 * wind, .038 + .19 * lunge],
    [.95 * wind - .28 * lunge + .33 * swarm, 0, -.041 * sweep]), flash);
  for (const side of [-1, 1]) {
    const floppy = Math.sin(time * 9 + side * .8);
    renderer.parts(ear, joint(face, [side * .295, .426, .04],
      [.11 + .39 * floppy * running + .33 * sweep + .49 * lunge - .31 * rise - .38 * swarm,
        side * .16, -side * (.28 + .24 * lunge + .19 * wind) + .14 * floppy * running]), flash);
  }
}

export function drawConstriction(renderer, [x, y, z], size, halfWidth, progress, time, facing) {
  if (progress <= .01) return;
  const radius = Math.max(.45 * size, halfWidth) + (.17 + (1 - progress) * .28) * size;
  const base = transform([x, y + .33 * size, z], one, zero);
  const points = 25;
  let start = [-facing * (radius + .5 * size), -.12 * size, -.19 * size];
  for (let i = 0; i < points; i++) {
    const along = i / (points - 1);
    if (along > progress) break;
    const angle = -facing * Math.PI / 2 + facing * (TAU * 2.2 * along + Math.sin(time * 11) * .055);
    const end = [Math.sin(angle) * radius, 1.64 * along * size, Math.cos(angle) * (radius * .82 + .28 * size)];
    drawSegment(renderer, base, start, end, (.31 - .108 * along) * size, i % 4 === 1 ? dark : i % 2 ? green : leaf);
    start = end;
  }
}
