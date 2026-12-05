import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { multiply, one, TAU, transform, transformPoint, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';

const iron = '#2e3441';
const steel = '#4a5362';
const handleColor = '#29333d';
const gold = '#ffbd3d';
const cream = '#fff5dc';
const joint = (parent, position, rotation = zero) => multiply(parent, transform(position, one, rotation));
const ease = value => smoothStep(clamp(value, 0, 1));
const pulse = value => Math.sin(Math.PI * clamp(value, 0, 1));
const flat = [Math.PI / 2, 0, 0];

const pan = [
  part('disk', [0, .004, -.155], [1.95, .29, 1.84], iron, flat),
  part('disk', [0, .004, .021], [2.012, .161, 1.89], steel, flat),
  part('disk', [0, .004, .101], [1.836, .078, 1.718], '#1d2632', flat),
  part('disk', [.03, -.015, .148], [1.682, .075, 1.557], '#31323b', flat),
  part('leaf', [-.728, .209, .173], [.231, .66, .051], '#586675', [0, -.15, -.42]),
  part('bevel', [.103, -1.013, -.083], [.271, .514, .272], '#343c4a', [0, 0, .132]),
  part('bevel', [.154, -1.391, -.091], [.269, .511, .247], handleColor, [0, 0, .088]),
  part('disk', [.191, -1.486, .028], [.139, .039, .18], '#656570', [Math.PI / 2, 0, .08]),
  part('bevel', [.03, -.326, .205], [.113, .124, .056], '#e7b878'),
  part('grin', [.034, -.478, .212], [.519, .388, .057], '#161e29', [0, 0, -.06]),
  part('bevel', [.04, -.505, .249], [.219, .044, .022], '#bd7770', [0, 0, -.04]),
];
const friedWhite = [
  part('rock', [-.119, .197, .25], [.951, 1.053, .183], '#ffedd6', [0, -.057, -.22]),
  part('bevel', [.19, .032, .237], [.648, .568, .167], cream, [0, -.14, .27]),
  part('bevel', [.047, .303, .279], [.79, .671, .141], '#fff9eb', [0, 0, -.29]),
  part('leaf', [-.219, -.244, .247], [.399, .276, .086], '#f3dbb8', [Math.PI, .04, .51]),
];
const yolk = [
  part('bombShell', [0, .008, .021], [.565, .557, .335], gold, [0, 0, .09], .26),
  part('bevel', [-.098, .084, .179], [.134, .192, .047], '#ffeb9e', [.33, -.08, -.42], .41),
  part('bevel', [-.103, -.034, .184], [.063, .097, .036], '#53383d', [0, 0, -.21]),
  part('bevel', [.107, -.038, .185], [.065, .098, .036], '#53383d', [0, 0, .19]),
];
const wireArm = [
  part('tube', [0, -.158, 0], [.083, .412, .09], iron, [-.16, 0, -.09]),
  part('tube', [.039, -.407, .046], [.077, .304, .082], steel, [.23, 0, .29]),
  part('bevel', [.071, -.54, .089], [.201, .197, .187], '#686e7d', [0, 0, .15]),
];
const leg = [
  part('tube', [0, -.137, .017], [.095, .378, .107], iron, [-.1, 0, .083]),
  part('tube', [.025, -.312, .039], [.092, .23, .107], steel, [.12, 0, .21]),
  part('bevel', [.02, -.406, .132], [.272, .135, .38], '#343744', [-.12, 0, -.048]),
];

function drawNoodle(renderer, start, length, radius, bend, phase, color, fade, size) {
  const [x, y, z] = start;
  let previous = start;
  for (let i = 1; i <= 14; i++) {
    const along = i / 14;
    const theta = phase + along * TAU * 2.55;
    const curl = Math.sin(Math.PI * along) * radius;
    const next = [x + length * along, y + Math.sin(theta) * curl + bend * along, z + Math.cos(theta) * curl * .57];
    const dx = next[0] - previous[0];
    const dy = next[1] - previous[1];
    renderer.object('bevel', [(previous[0] + next[0]) / 2, (previous[1] + next[1]) / 2, (previous[2] + next[2]) / 2],
      [Math.hypot(dx, dy) + .075 * size, .153 * size, .117 * size], color, [0, 0, Math.atan2(dy, dx)], .9, fade);
    previous = next;
  }
}

export function drawRamenBeam(renderer, emitter, centerX, attack, size) {
  const { age, from, until, facing, range, waveSpeed, scale } = attack;
  if (age < from || age > until) return;
  const superBeam = attack.type === 'ramenAmenSuper';
  const hasEggs = attack.type !== 'ramenAmen';
  const hasNoodles = attack.type !== 'ramenEggRay';
  const [x, y, z] = emitter;
  const front = Math.min(range, (age - from) * waveSpeed * scale);
  const length = Math.max(0, front - (x - centerX) * facing);
  if (length <= .06) return;
  const fade = ease((until - age) / .1);
  renderer.object('bevel', [x + facing * length * .5, y, z], [length, (superBeam ? .83 : hasNoodles ? .44 : .27) * size, .25],
    hasNoodles ? '#ffd061' : '#fff0b9', [0, 0, 0], 1, .56 * fade);
  if (hasNoodles) {
    const radius = (superBeam ? .83 : .46) * size;
    for (let i = 0; i < (superBeam ? 4 : 3); i++) {
      drawNoodle(renderer, emitter, length * facing, radius, (i - 1) * .19 * size, age * 27 + i * 1.83,
        i % 2 ? '#ffad3c' : '#ffe491', fade, size);
    }
  }
  if (hasEggs) {
    for (let i = 0; i < (superBeam ? 6 : 4); i++) {
      const along = ((age - from) * (superBeam ? 3.1 : 4.9) + i * (superBeam ? .166 : .25)) % 1;
      const roll = age * 21 + i * 2.4;
      const width = (superBeam ? .47 : .38) * size;
      const point = [x + facing * along * length, y + Math.sin(roll) * .25 * size * (superBeam ? 1.7 : 1), z + .37];
      renderer.object('bevel', point, [width, width * .81, .13], cream, [0, .26 * Math.sin(roll), roll], .85, fade);
      renderer.object('gem', [point[0], point[1], point[2] + .086], [width * .49, width * .45, .08], gold, [0, 0, roll], .97, fade);
    }
  }
}

export const portrait = { heading: .10, targetY: 1.43, fov: .49 };

export function draw(renderer, fighter, position, time, options) {
  const { heading = .29, facing = 1, running = 0, airborne = false, verticalSpeed = 0, landing = 0, guarding = false,
    charging = false, attack = null, flash = false, pose = false, wobble = 0 } = options;
  const type = attack?.type;
  const age = attack?.age ?? 0;
  const slapping = type === 'ramenPanSlap';
  const whip = slapping ? pulse((age - .037) / .24) : 0;
  const prep = slapping ? pulse(age / attack.from) : 0;
  const beaming = type === 'ramenEggRay' || type === 'ramenAmen' || type === 'ramenAmenSuper';
  const heat = beaming ? ease((age - .035) / (attack.from - .035)) * ease((attack.duration - age) / .22) : 0;
  const recoil = beaming ? pulse((age - attack.from + .054) / .211) : 0;
  const recover = type === 'recovery' ? pulse(age / attack.duration) : 0;
  const stride = Math.sin(time * 16) * running;
  const rise = airborne ? clamp(verticalSpeed / 8.4, -1, 1) : 0;
  const squat = landing * 1.3 + (guarding ? .22 : charging ? .17 : 0);
  const size = fighter.size;
  const root = fighterRoot(position, size, [0, heading + facing * (.86 * whip - .63 * prep - .11 * recoil),
    wobble - facing * (.12 * running + .18 * whip - .16 * prep)], attack);
  const panBody = joint(root, [0, 1.563 + Math.sin(time * 5.2) * .035 + .07 * Math.abs(stride) - squat, .31 * whip],
    [.15 * running - .22 * prep + .24 * whip - .53 * recoil - .26 * recover, 0, .09 * stride]);
  renderer.parts(pan, panBody, flash);
  renderer.parts(friedWhite, panBody, flash);
  const yolkRoot = multiply(panBody, transform([.011, .194, .348], [1 + .3 * heat, 1 + .22 * heat, 1 + .23 * heat], [0, 0, .136 * stride]));
  renderer.parts(yolk, yolkRoot, flash);

  for (const side of [-1, 1]) {
    renderer.parts(leg, joint(root, [side * .256, .485 - squat * .62, -.033], [airborne ? .42 * side - .42 * rise : .89 * stride * side - .43 * whip,
      0, side * (.16 + .36 * heat)]), flash);
    const pitch = (guarding ? -1.4 : -.33 - .73 * stride * side - .2 * rise) - 1.19 * whip + .78 * prep - .65 * heat - .89 * recover;
    renderer.parts(wireArm, joint(panBody, [side * .806, -.088, -.05], [pitch, .19 * side, side * (.79 + .39 * Number(pose) + .68 * heat)]), flash);
  }
  if (heat > .08 || charging) {
    const tip = transformPoint(yolkRoot, [0, 0, .295]);
    const spark = (.21 + .28 * heat + .1 * Math.sin(time * 25)) * size;
    renderer.object('star', tip, [spark, spark, .42 * spark], '#fff2a5', [0, time * 7.2, time * 13], .99);
    if (beaming) drawRamenBeam(renderer, tip, position[0], attack, size);
  }
  if (slapping && age >= attack.from && age <= attack.until) {
    const [x, y, z] = position;
    const flashSize = (.57 + whip * .83) * size;
    renderer.object('star', [x + facing * 1.69 * size, y + 1.56 * size, z + .78], [flashSize, flashSize, .21], cream, [0, 0, 14 * age], .98, whip);
  }
}
