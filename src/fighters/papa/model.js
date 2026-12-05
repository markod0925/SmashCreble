import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { multiply, one, TAU, transform, transformPoint, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';
import { diveMotion } from './profile.js';

const blue = '#528ebe';
const lightBlue = '#79b8db';
const slate = '#395b87';
const bellyBlue = '#99c8de';
const water = '#80dcff';
const foam = '#ddfaff';
const dark = '#273d59';
const joint = (parent, position, rotation = zero) => multiply(parent, transform(position, one, rotation));
const ease = value => smoothStep(clamp(value, 0, 1));
const pulse = value => Math.sin(Math.PI * clamp(value, 0, 1));

const body = [
  part('bombShell', [0, 1.261, -.141], [1.397, 1.944, 1.429], blue, [.3, 0, -.056]),
  part('bevel', [0, 1.336, .315], [1.049, 1.139, .734], bellyBlue, [.23, 0, -.026]),
  part('bevel', [0, 1.663, -.427], [1.05, 1.087, .774], '#5e9dca', [.32, 0, -.091]),
  part('bevel', [0, .702, -.447], [.919, .588, .986], blue, [.71, 0, -.085]),
  part('bevel', [-.242, 1.288, .53], [.283, .457, .22], '#abd4e7', [.23, -.21, -.12]),
];
const head = [
  part('bombShell', [0, .285, .006], [1.101, .917, 1.097], lightBlue, [.19, 0, .036]),
  part('bevel', [0, .068, .46], [.828, .365, .591], '#9ebed6', [.15, 0, -.018]),
  part('grin', [0, -.035, .713], [.453, .293, .076], dark, [.07, 0, -.045]),
];
for (const side of [-1, 1]) {
  head.push(
    part('bevel', [side * .361, .32, .371], [.224, .232, .156], '#b5d7e8', [0, side * .44, side * .12]),
    part('bevel', [side * .393, .316, .448], [.116, .139, .056], dark, [0, side * .42, side * .06]),
    part('gem', [side * .391 - .02, .35, .486], [.051, .058, .027], foam, [0, side * .42, 0], .61),
    part('bevel', [side * .202, .116, .594], [.416, .272, .382], bellyBlue, [.16, .16 * side, -.17 * side]),
    part('bevel', [side * .136, .214, .732], [.096, .077, .057], '#65728b', [-.46, side * .22, .16 * side]),
  );
  for (let whisker = 0; whisker < 3; whisker++) {
    head.push(part('gem', [side * (.21 + whisker * .067), .101 - (whisker % 2) * .058, .755 - whisker * .035],
      [.039, .038, .027], '#6788a9', [0, side * .41, 0]));
  }
}
const lower = [
  part('bevel', [0, -.07, .219], [.742, .281, .567], lightBlue, [.09, 0, .071]),
  part('bevel', [0, .009, .263], [.633, .139, .488], '#625b87'),
  part('bevel', [0, .073, .369], [.393, .076, .277], '#ad80aa', [-.08, 0, 0]),
];
const tail = [
  part('bevel', [0, -.061, -.287], [.802, .339, .835], slate, [-.22, 0, -.025]),
  part('bevel', [0, -.069, -.728], [1.109, .24, .82], blue, [-.061, 0, -.025]),
  part('disk', [0, -.024, -1.061], [1.254, .146, .9], lightBlue, [.091, .12, -.029]),
  part('bevel', [-.15, .034, -1.064], [.536, .08, .548], '#82b9d7', [.102, -.17, .02]),
];
const flipper = [
  part('bevel', [0, -.177, .009], [.443, .602, .421], blue, [-.19, 0, -.06]),
  part('bevel', [0, -.477, .046], [.413, .629, .298], lightBlue, [-.24, 0, .1]),
  part('leaf', [.068, -.558, .164], [.214, .448, .087], '#87c0df', [Math.PI, .23, .09]),
];

export function drawWaterThrust(renderer, [x, y, z], facing, attack, size) {
  const progress = (attack.age - attack.from) / (attack.until - attack.from);
  if (progress < 0 || progress > 1) return;
  const reach = (.96 + 1.53 * ease(progress * 2.5)) * size;
  renderer.object('horn', [x + facing * (1.03 * size + reach * .36), y, z], [(.47 - .2 * progress) * size, reach, .57 * size],
    water, [0, 0, -facing * 1.49], .97, .81 * (1 - progress));
  for (let i = 0; i < 4; i++) {
    renderer.object('leaf', [x + facing * (.51 * size + reach * (.34 + i * .18)), y - (.23 + Math.sin(i * 2) * .18) * size, z + .27],
      [.139 * size, .66 * size, .1], i % 2 ? water : foam, [0, 0, facing * (-1.25 + .24 * i)], .92, 1 - progress);
  }
}

function drawWaterSurface(renderer, [x, y, z], size, time, attack) {
  const { age, swallowAt, biteAt, duration } = attack;
  const spread = ease((age - swallowAt + .15) / .19) * ease((duration - age) / .25);
  if (spread <= .02) return;
  const dip = pulse((age - swallowAt + .02) / .26);
  const burst = pulse((age - biteAt + .18) / .39);
  const height = Math.max(dip * .51, burst);
  const radius = (1.1 + spread * .82 + .42 * height) * size;
  renderer.object('disk', [x + attack.facing * .39 * size, y + .126, z + .94], [radius * 2, .094, radius * 1.24], '#3eb1e5', [0, time * .6, 0], .95, .58 * spread);
  renderer.object('disk', [x + attack.facing * .49 * size, y + .168, z + 1.1], [radius * 1.66, .048, radius * .91], '#276aab', [0, -time * .85, 0], .75, .65 * spread);
  for (let i = 0; i < 12; i++) {
    const theta = TAU * i / 12 + age * 5;
    const r = radius * (.78 + .16 * Math.sin(i * 1.82));
    const ripple = Math.sin(time * 19 + i * 2.1) * .11;
    renderer.object('leaf', [x + attack.facing * .36 * size + Math.cos(theta) * r, y + (.19 + height * (1.39 + ripple * 4)) * size, z + 1.17 + Math.sin(theta) * r * .51],
      [(.12 + .12 * height) * size, (.29 + .81 * height) * size, .17 * size], i % 2 ? water : foam,
      [0, theta, -.8 * Math.cos(theta)], .96, .86 * spread);
  }
}

export const portrait = { heading: -.43, targetY: 1.59, fov: .48 };

export function draw(renderer, fighter, position, time, options) {
  const { heading = .31, facing = 1, running = 0, airborne = false, verticalSpeed = 0, landing = 0,
    guarding = false, charging = false, attack = null, flash = false, pose = false, wobble = 0 } = options;
  const type = attack?.type;
  const age = attack?.age ?? 0;
  const slap = type === 'papaFlipper' ? pulse((age - .028) / .258) : 0;
  const thrusting = type === 'papaThrust';
  const spear = thrusting ? pulse((age - attack.from + .072) / .34) : 0;
  const gulping = type === 'papaGulp';
  const diving = type === 'papaDive';
  const biting = gulping || diving;
  const gape = biting ? ease((age - .026) / .154) * ease((attack.swallowAt + .041 - age) / .18) : 0;
  const full = gulping && attack.capture && age >= attack.swallowAt ? 1 : 0;
  const spit = biting ? pulse((age - attack.biteAt + .051) / .269) : 0;
  const dive = diving ? diveMotion(attack) : { submerged: 0, shift: 0 };
  const recover = type === 'recovery' ? pulse(age / attack.duration) : 0;
  const propel = Math.sin(time * 13.9) * running;
  const rise = airborne ? clamp(verticalSpeed / 8.6, -1, 1) : 0;
  const squat = landing * 1.3 + (guarding ? .21 : charging ? .2 : 0);
  const size = fighter.size;
  if (diving) drawWaterSurface(renderer, position, size, time, attack);
  if (dive.underwater) return;
  const afloat = [position[0], position[1] + dive.shift * size, position[2] + .71 * dive.submerged];
  const root = fighterRoot(afloat, size, [0, heading + facing * (.58 * slap + .13 * spear + .29 * spit),
    wobble - facing * (.083 * running + .21 * slap)], attack);
  const torso = multiply(root, transform([0, .045 * Math.sin(time * 4.7) + .069 * Math.abs(propel) - squat, .14 * spear + .13 * spit],
    [1 + .18 * full, 1 + .055 * full, 1 + .15 * full], [.16 * running + .25 * slap + .26 * spear + .31 * spit - .31 * recover + .29 * dive.submerged, 0, .105 * propel]));
  renderer.parts(body, torso, flash);
  renderer.parts(tail, joint(torso, [0, .48, -.417], [.188 + .23 * propel + .39 * rise - .26 * spear, .19 * Math.sin(time * 5.1) + .37 * propel, .095 * propel]), flash);
  const cheeks = joint(torso, [0, 1.776 - .19 * spear, .28 + .31 * gape + .23 * spit], [-.17 * slap - .29 * gape + .34 * spear - .35 * spit - .26 * recover, .084 * propel, .067 * full * Math.sin(time * 31)]);
  renderer.parts(head, cheeks, flash);
  const chin = joint(cheeks, [0, -.116, .169], [.14 + 1.03 * gape + .83 * spit - .08 * full, 0, 0]);
  renderer.parts(lower, chin, flash);

  for (const side of [-1, 1]) {
    const swing = side === facing ? slap : .28 * slap;
    const pitch = (guarding ? -1.05 : -.2) - side * .76 * propel - .44 * rise - 1.67 * swing - .52 * spear - .91 * recover - .62 * gape;
    const fluke = joint(torso, [side * .561, 1.521, .098], [pitch, side * (.22 + .64 * swing), side * (.41 + (pose ? .6 : 0) + .49 * swing + .42 * spear)]);
    renderer.parts(flipper, fluke, flash);
    if (side === facing && slap > .1 && age >= attack.from && age <= attack.until) {
      const [x, y, z] = transformPoint(fluke, [0, -.75, .17]);
      renderer.object('leaf', [x + facing * .29 * size, y + .14 * size, z + .26], [.25 * size, 1.02 * size, .12], foam,
        [0, 0, -1.26 * facing], .93, slap * .86);
    }
  }
  if (thrusting) drawWaterThrust(renderer, transformPoint(cheeks, [0, .053, .64]), facing, attack, size);
  if (gulping && spit > .08 && age >= attack.biteAt) {
    const [x, y, z] = transformPoint(chin, [0, .158, .48]);
    for (let i = 0; i < 4; i++) {
      renderer.object('leaf', [x + facing * (.27 + i * .24) * size, y + (i - 1.5) * .16 * size, z + .19],
        [.18 * size, .61 * size, .13], i % 2 ? foam : water, [0, 0, -facing * (1.6 + i * .19)], .97, spit);
    }
  }
}
