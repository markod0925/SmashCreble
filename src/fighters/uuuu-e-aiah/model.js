import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { multiply, one, TAU, transform, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';

const shell = '#9ba6bc';
const pearl = '#eceef2';
const belly = '#d7dce5';
const spine = '#4d5468';
const ridge = '#747d93';
const cyan = '#6bd6ff';
const white = '#edfcff';
const joint = (parent, position, angles = zero) => multiply(parent, transform(position, one, angles));
const ease = t => smoothStep(clamp(t, 0, 1));
const pulse = t => Math.sin(Math.PI * clamp(t, 0, 1));
const snap = (age, at, recovery = .2) =>
  ease((age - at + .091) / .091) * ease((at + recovery - age) / recovery);

const body = [
  part('bevel', [0, 1.08, -.026], [1.32, 1.52, 1.19], shell, [.19, 0, -.078]),
  part('bevel', [0, 1.017, .289], [1.163, 1.372, .839], belly, [.18, 0, -.071]),
  part('bevel', [.036, 1.183, .499], [.734, .796, .303], pearl, [.18, 0, -.095]),
  part('bevel', [0, .56, -.229], [1.17, .624, 1.163], shell, [-.23, .052, -.06]),
  part('bevel', [0, .688, .412], [.91, .195, .525], '#c3cbd6', [-.11, 0, -.075]),
];
const face = [
  part('bevel', [0, .219, .183], [1.176, .84, 1.005], belly, [.1, 0, -.062]),
  part('bevel', [0, .216, .515], [1.02, .743, .532], pearl, [.115, 0, -.08]),
  part('bevel', [0, .035, .753], [.707, .291, .15], '#444253', [0, 0, -.075]),
  part('bevel', [0, .168, .789], [.293, .122, .16], '#b4bdce', [.16, 0, -.07]),
];
for (const side of [-1, 1]) {
  face.push(
    part('bevel', [side * .248, .35, .717], [.126, .178, .062], '#303442', [.08, side * .16, .15 * side]),
    part('gem', [side * .245 - .022, .385, .75], [.045, .048, .023], '#ffffff', zero, .47),
    part('bevel', [side * .449, .207, .667], [.198, .105, .055], '#bec6d6', [0, side * .24, -.1 * side]),
  );
}
for (const tooth of [-2, -1, 0, 1, 2]) {
  face.push(part('horn', [tooth * .118, .042 + Math.abs(tooth) * .023, .84 - Math.abs(tooth) * .026],
    [.097, .188 - Math.abs(tooth) * .022, .091], '#fffcf0', [0, 0, Math.PI - .08 * tooth]));
}
const jaw = [
  part('bevel', [0, -.031, .527], [.979, .284, .733], '#cbd2e0', [.08, 0, -.072]),
  part('grin', [.011, .018, .837], [.55, .254, .049], '#594252', [.12, 0, -.066]),
  part('bevel', [.041, -.025, .86], [.25, .079, .043], '#c98ea0', [.12, 0, -.06]),
];
const crest = [
  part('bevel', [0, .27, .066], [.32, .693, .374], '#b9c3d6', [-.294, .055, .11]),
  part('bevel', [.041, .642, .175], [.446, .576, .424], pearl, [-.11, 0, -.16]),
  part('bevel', [.046, .696, .356], [.26, .219, .14], '#3c4051', [.12, 0, -.13]),
  part('gem', [.048, .711, .422], [.144, .13, .065], '#b1d6e8', [0, 0, -.12], .57),
];
const fin = [
  part('bevel', [0, -.046, .04], [.489, .261, .672], '#c4ccda', [.13, 0, -.13]),
  part('leaf', [.13, -.047, -.075], [.28, .678, .306], '#aab4ca', [1.15, -.23, -.76]),
];
const tailLink = [
  part('bevel', [0, 0, -.223], [.877, .62, .762], shell, [.06, 0, 0]),
  part('bevel', [0, -.122, -.209], [.772, .394, .703], belly, [.09, 0, 0]),
];
const ridgePoints = [
  [-.57, .87, -.365, .84, 1.03], [.57, .87, -.365, .84, -1.03],
  [-.66, 1.37, -.344, .99, 1.08], [.66, 1.37, -.344, .99, -1.08],
  [-.48, 1.92, -.259, .89, .68], [.48, 1.92, -.259, .89, -.68],
  [-.31, 2.33, -.29, .68, .28], [.331, 2.33, -.27, .69, -.27],
];

export const portrait = { heading: .26, targetY: 1.56, fov: .56 };

function drawElectricLine(renderer, [x, y, z], facing, length, age, size) {
  if (length <= 0) return;
  const center = x + facing * length * .5;
  const flicker = .88 + .12 * Math.sin(age * 56);
  renderer.object('box', [center, y, z], [length, .41 * size, .24 * size], '#626bd7', zero, .99, .61 * flicker);
  renderer.object('box', [center, y, z + .113], [length, .191 * size, .137 * size], cyan, zero, 1, .95 * flicker);
  renderer.object('box', [center, y, z + .19], [length, .075 * size, .094 * size], white, zero, 1, flicker);
  let previousY = y;
  const steps = 10;
  const segmentLength = length / steps;
  for (let i = 1; i <= steps; i++) {
    const nextY = y + Math.sin(age * 76 + i * 2.87) * (.22 + (i % 3) * .11) * size;
    const dx = facing * segmentLength;
    const dy = nextY - previousY;
    renderer.object('box', [x + dx * (i - .5), (previousY + nextY) * .5, z + .24],
      [Math.hypot(dx, dy), .051 * size, .061 * size], '#c7efff', [0, 0, Math.atan2(dy, dx)], 1, .86 * flicker);
    previousY = nextY;
  }
}

export function draw(renderer, fighter, position, time, options) {
  const { heading = .26, facing = 1, attack, running = 0, airborne = false, verticalSpeed = 0, landing = 0,
    charging = false, guarding = false, flash = false, wobble = 0 } = options;
  const age = attack?.age ?? 0;
  const throwing = attack?.type === 'aiahOrb';
  const ramming = attack?.type === 'aiahBackRam';
  const beaming = attack?.type === 'aiahLaser';
  const bursting = attack?.type === 'aiahSpineBurst';
  const orb = throwing ? snap(age, attack.from) : 0;
  const ram = ramming ? snap(age, attack.from, .27) : 0;
  const blast = bursting ? snap(age, attack.from, .35) : 0;
  const wind = throwing || ramming || beaming || bursting ? pulse(age / attack.from) : 0;
  const beam = beaming ? ease((age - attack.from + .035) / .11) * ease((attack.until + .16 - age) / .17) : 0;
  const recovery = attack?.type === 'recovery' ? pulse(age / attack.duration) : 0;
  const rise = airborne ? clamp(verticalSpeed / 10, -1, 1) : 0;
  const stride = Math.sin(time * 13.9) * running;
  const crouch = landing * 1.25 + (guarding ? .22 : charging ? .15 : 0);
  const root = fighterRoot(position, fighter.size,
    [0, heading + facing * (.17 * orb + .55 * ram - .14 * beam), wobble + facing * (.21 * ram - .13 * running)], attack);
  const torso = multiply(root, transform([0, .06 * Math.sin(time * 5.3) + .11 * Math.abs(stride) - crouch, .18 * ram],
    [1 + .26 * wind + .24 * blast, 1 - .16 * wind + .13 * blast, 1 + .19 * blast],
    [.17 * running - .14 * rise - .28 * wind + .42 * ram - .37 * recovery + .15 * beam, .13 * stride, .12 * stride]));
  renderer.parts(body, torso, flash);

  for (const [i, [x, y, z, height, bank]] of ridgePoints.entries()) {
    const retract = bursting && age >= attack.from ? .32 + .68 * ease((age - attack.from) / .63) : 1 + .27 * wind;
    const point = transform([x * (1 + .29 * blast), y, z], [.44, height * retract, .43],
      [-.4 - .28 * wind + .11 * stride, .16 * i, bank - Math.sign(bank) * .22 * ram]);
    renderer.mesh('horn', multiply(torso, point), flash ? '#ffffff' : i % 2 ? spine : ridge, .24);
  }
  let tail = joint(torso, [0, .48, -.46], [Math.PI * -.12 - .25 * rise + .22 * blast, .2 * stride, -.12 * stride]);
  for (let i = 0; i < 6; i++) {
    const partScale = 1 - i * .135;
    tail = joint(tail, [0, 0, -.29 * partScale],
      [i > 1 ? -.56 + .18 * rise - .13 * ram : -.18 + .21 * rise, Math.sin(time * 10 - i * .67) * (.15 + .27 * running), .043 * ram]);
    const scaly = multiply(tail, transform(zero, [partScale, partScale, partScale], zero));
    renderer.parts(tailLink, scaly, flash);
    const point = transform([0, .287, -.231], [.39, .492, .43], [-.36, 0, .17 * stride]);
    renderer.mesh('horn', multiply(scaly, point), flash ? '#ffffff' : spine, .22);
  }

  const skull = joint(torso, [.035, 1.565 + .15 * blast - .16 * ram, .22 + .26 * ram + .18 * orb],
    [-.3 * wind + .29 * ram + .19 * orb - .28 * blast, -.17 * stride - .11 * beam, -.08 * stride]);
  renderer.parts(face, skull, flash);
  renderer.parts(jaw, joint(skull, [0, -.075 - .11 * beam - .12 * orb, .07 + .135 * ram],
    [.31 + .67 * beam + .59 * orb + .53 * blast - .28 * ram, 0, -.09 * ram]), flash);
  const spike = joint(skull, [0, .577, -.37], [-.26 + .42 * wind - .43 * ram - .21 * blast, .09 * stride, -.12 * stride]);
  renderer.parts(crest, spike, flash);
  if (charging || wind || beam) {
    const power = .32 + Math.max(.69 * wind, .57 * beam);
    const glow = transform([.049, .708, .462], [.26, .223, .087], [0, 0, -.13]);
    renderer.mesh('gem', multiply(spike, glow), cyan, 1, power);
  }
  for (const side of [-1, 1]) {
    const flipper = joint(torso, [side * .517, 1.214 + .13 * blast, .13],
      [side * .47 * stride - .91 * orb - .32 * recovery, side * (.86 + .47 * ram),
        side * (.18 + .64 * wind + .71 * blast - .1 * recovery)]);
    renderer.parts(fin, flipper, flash);
  }
  if (beaming && age >= attack.from && age <= attack.until) {
    const { scale, range, waveSpeed, facing: aim } = attack;
    const muzzle = .79 * fighter.size;
    const length = Math.min(range, (age - attack.from) * waveSpeed * scale) - muzzle;
    drawElectricLine(renderer, [position[0] + aim * muzzle, position[1] + 1.55 * scale, position[2] + .69],
      aim, length, age, fighter.size);
  }
}

export const projectiles = {
  aiahOrb(renderer, { x, y, scale }, time) {
    renderer.object('bombShell', [x, y, .49], [.616 * scale, .616 * scale, .56 * scale], '#658fe7', [time * 6, time * 10, time * 8], .91);
    renderer.object('gem', [x, y, .773], [.411 * scale, .447 * scale, .22 * scale], white, [0, time * 11, time * 13], 1);
    for (let i = 0; i < 6; i++) {
      const angle = time * 14 + i * TAU / 6;
      renderer.object('leaf', [x + Math.cos(angle) * .41 * scale, y + Math.sin(angle) * .41 * scale, .63],
        [.093 * scale, .32 * scale, .09 * scale], i % 2 ? cyan : '#b5a7ff', [0, .23, angle - .9], 1);
    }
  },
  aiahSpine(renderer, { x, y, vx, vy, scale }, time) {
    const angle = Math.atan2(-vx, vy);
    renderer.object('horn', [x, y, .6], [.42 * scale, 1.14 * scale, .38 * scale], spine, [0, time * 13, angle], .51);
    renderer.object('leaf', [x - vx * .021, y - vy * .021, .806], [.19 * scale, .75 * scale, .118 * scale], '#aee7f7',
      [0, .22, angle], .91, .81);
  },
};
