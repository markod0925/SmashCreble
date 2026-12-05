import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { multiply, one, TAU, transform, transformPoint, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';
import { beardBindSeconds } from './profile.js';

const blue = '#348fcd';
const navy = '#315786';
const sky = '#7dd8ed';
const red = '#ed514b';
const crimson = '#b53952';
const skin = '#f3d1a4';
const white = '#fffae8';
const ice = '#c1dee9';
const gold = '#f2c685';
const joint = (parent, position, rotation = zero) => multiply(parent, transform(position, one, rotation));
const ease = value => smoothStep(clamp(value, 0, 1));
const pulse = value => Math.sin(Math.PI * clamp(value, 0, 1));

const robe = [
  part('bevel', [0, 1.14, -.035], [.87, 1.45, .69], blue, [.09, 0, -.035]),
  part('plate', [0, .559, -.014], [.905, .194, .699], navy, [0, 0, -.063]),
  part('bevel', [.153, 1.147, .264], [.139, 1.019, .12], '#61bee3', [.08, 0, -.16]),
  part('leaf', [-.176, 1.51, .31], [.173, .546, .103], sky, [0, .29, -.39]),
  part('plate', [0, 1.745, -.034], [.846, .188, .687], navy, [.105, 0, .068]),
  part('gem', [.005, 1.682, .364], [.201, .241, .099], gold, [0, 0, -.08], .2),
];
const face = [
  part('bombShell', [0, .193, 0], [.73, .929, .713], skin, [.11, 0, .021]),
  part('bevel', [0, .131, .276], [.631, .551, .219], '#f6d8aa', [.18, 0, .019]),
  part('bevel', [-.007, .098, .429], [.163, .175, .161], '#efba91', [.22, 0, .063]),
  part('grin', [.023, -.075, .421], [.283, .255, .057], '#9c3d52', [.127, 0, .14]),
];
for (const side of [-1, 1]) {
  face.push(part('bevel', [side * .166, .227, .372], [.087, .096, .038], '#443f58', [0, side * .14, side * -.27]),
    part('bevel', [side * .173, .323, .358], [.165, .071, .059], white, [-.089, side * .17, side * .28]),
    part('bevel', [side * .352, .091, -.006], [.116, .178, .206], '#e3b989', [0, 0, side * -.21]));
}
const beard = [
  part('bevel', [0, -.133, .298], [.65, .295, .305], ice, [-.23, 0, 0]),
  ...[-2, -1, 0, 1, 2].map(i => part('leaf', [i * .102, -.23 + Math.abs(i) * .059, .424 - Math.abs(i) * .053],
    [.207, .57 - Math.abs(i) * .093, .19], i % 2 ? '#f6ead8' : white, [Math.PI + .13, 0, -.19 * i])),
];
const hat = [
  part('plate', [0, .501, .023], [1.08, .125, .881], crimson, [.08, -.07, -.115]),
  part('horn', [.039, .971, -.019], [.897, 1.166, .796], red, [-.17, 0, -.18]),
  part('leaf', [.138, .976, .284], [.184, .826, .099], '#ff8b60', [-.13, -.11, -.16]),
  part('plate', [.001, .565, .036], [.875, .111, .777], '#a9435a', [.04, -.07, -.115]),
];
const arm = [
  part('bevel', [0, -.178, .028], [.326, .595, .357], blue),
  part('plate', [0, -.4, .045], [.294, .163, .322], sky, [.05, 0, .098]),
  part('bevel', [0, -.537, .094], [.25, .213, .25], skin),
];
const foot = [
  part('tube', [0, -.168, 0], [.177, .433, .196], navy),
  part('bevel', [0, -.389, .116], [.28, .178, .419], '#346699', [-.097, 0, .035]),
];
const staff = [
  part('tube', [0, .173, 0], [.127, 2.229, .131], '#8d624b', [.03, 0, .048]),
  part('tube', [0, -.128, .005], [.164, .317, .159], '#593e4e'),
  part('plate', [-.052, 1.229, .005], [.335, .173, .321], '#ac795a'),
  part('bombShell', [-.058, 1.509, .018], [.586, .581, .537], '#e7e8ce', [0, 0, -.07]),
  part('gem', [-.055, 1.529, .248], [.315, .331, .153], '#4b72d5', [.11, 0, -.2], .52),
  part('leaf', [-.075, 1.574, .327], [.106, .159, .049], sky, [0, 0, -.22], .7),
];

export function drawBeardWrap(renderer, [x, y, z], size, halfWidth, seconds, time) {
  const grow = ease((beardBindSeconds - seconds + .09) / .19);
  const width = Math.max(.5 * size, halfWidth) + .29 * size;
  for (let i = 0; i < 6; i++) {
    const twist = Math.sin(time * 14 + i * .92) * .073;
    const h = (.51 + i * .263) * size;
    const radius = width * (.92 + .087 * Math.sin(i * 1.67)) * grow;
    renderer.object('bevel', [x + .12 * size * Math.sin(i * 1.3), y + h, z + .61 * size],
      [radius * 2, .326 * size, .351 * size], i % 2 ? ice : white, [.13, twist, -.28 + .09 * i], .54);
    renderer.object('leaf', [x + radius * (i % 2 ? -.79 : .86), y + h - .11 * size, z + .8 * size],
      [.282 * size * grow, .453 * size, .122 * size], white, [Math.PI, 0, i % 2 ? .49 : -.55], .57);
    for (const strand of [-1, 0, 1]) {
      renderer.object('leaf', [x + radius * (strand * .46 + .085 * Math.sin(i)), y + h - .105 * size, z + .84 * size],
        [.188 * size * grow, .398 * size, .105 * size], i % 2 ? white : '#ede9d9', [Math.PI, 0, -.26 + .13 * strand], .51);
    }
  }
}

export const portrait = { heading: .26, targetY: 1.69, fov: .55 };

export function draw(renderer, fighter, position, time, options) {
  const { heading = .27, facing = 1, running = 0, airborne = false, verticalSpeed = 0, landing = 0,
    guarding = false, charging = false, attack = null, flash = false, pose = false, wobble = 0 } = options;
  const type = attack?.type;
  const age = attack?.age ?? 0;
  const punches = type === 'aaaaPunches';
  const jab = punches ? pulse((age - .026) / .197) : 0;
  const cross = punches ? pulse((age - .181) / .215) : 0;
  const binding = type === 'aaaaBeard';
  const flick = binding ? pulse((age - .034) / .254) : 0;
  const casting = type === 'aaaaStaff';
  const windup = casting ? pulse(age / attack.from) : 0;
  const spell = casting ? pulse((age - attack.from + .09) / .286) : 0;
  const summon = type === 'aaaaClones' ? pulse(age / attack.duration) : 0;
  const recover = type === 'recovery' ? pulse(age / attack.duration) : 0;
  const stride = Math.sin(time * 15.1) * running;
  const rise = airborne ? clamp(verticalSpeed / 8.5, -1, 1) : 0;
  const squat = landing * 1.33 + (guarding ? .26 : charging ? .19 : 0);
  const size = fighter.size;
  const root = fighterRoot(position, size, [0, heading + facing * (.4 * jab - .53 * cross - .49 * windup + .36 * spell),
    wobble - facing * (.11 * running + .13 * jab + .1 * flick)], attack);
  const body = joint(root, [0, Math.abs(stride) * .086 + Math.sin(time * 5.2) * .027 - squat, .18 * jab + .12 * cross],
    [.17 * running + .27 * jab + .28 * cross + .35 * flick - .3 * windup + .36 * spell - .32 * recover, 0, .096 * stride]);
  renderer.parts(robe, body, flash);
  const head = joint(body, [0, 1.956 - .081 * flick, .049 + .23 * flick], [wobble - .26 * windup + .24 * flick, -.11 * stride, .1 * Math.sin(time * 4.6) * summon]);
  renderer.parts(face, head, flash);
  renderer.parts(hat, joint(head, [0, -.013, 0], [.15 * stride - .34 * flick + .21 * spell, 0, .13 * stride + .33 * windup]), flash);
  renderer.parts(beard, multiply(head, transform([0, -.013, .14 * flick], [1 + .17 * flick, 1 + .34 * flick, 1 + .52 * flick], [-.14 * stride - .63 * flick, 0, .086 * stride])), flash);

  for (const side of [-1, 1]) {
    renderer.parts(foot, joint(root, [side * .238, .472 - .41 * squat, -.051],
      [airborne ? side * .41 - .56 * rise : side * stride * .93, 0, side * (.117 + .22 * summon)]), flash);
    const staffHand = side === facing;
    const strike = staffHand ? cross : jab;
    const pitch = (guarding ? -1.25 : -.33 - side * stride * .63 - .22 * rise) - 1.94 * strike - .84 * recover - .93 * summon +
      (staffHand ? 1.15 * windup - 1.88 * spell : -.66 * windup - .51 * spell);
    const wrist = joint(body, [side * .407, 1.487, -.014], [pitch, side * .137, side * (.51 + .41 * Number(pose) + .75 * summon + .39 * windup)]);
    renderer.parts(arm, options.reachLedge?.(wrist, side, .537) ?? wrist, flash);
    if (!staffHand) continue;
    const grip = joint(wrist, [0, -.547, .098], [-pitch - .12 - 1.07 * spell, facing * -.19, -.25 * side + .57 * side * windup]);
    renderer.parts(staff, grip, flash);
    if (charging || spell > .11 || summon > .11) {
      const tip = transformPoint(grip, [-.058, 1.53, .299]);
      const spark = size * (.26 + .51 * spell + .22 * summon);
      renderer.object('star', tip, [spark, spark, .51 * spark], '#d6ffff', [0, time * 6.7, time * 10], 1, .88);
    }
  }
  if (summon > .02) {
    for (let i = 0; i < 5; i++) {
      const offset = i - 2;
      const orbit = (i * .28 + age * 2.6) % 1;
      const mark = (.21 + .24 * summon) * size;
      renderer.object('star', [position[0] + offset * summon * 1.62, position[1] + (.56 + 1.8 * orbit) * size, position[2] + .87],
        [mark, mark, .17 * size], i % 2 ? gold : sky, [0, time * 7, time * 8 + i], .96, summon);
    }
  }
}

export const projectiles = {
  aaaaBeardTuft(renderer, { x, y, scale, vx, remaining }, time) {
    const facing = Math.sign(vx);
    for (let i = 0; i < 5; i++) {
      const offset = i * .27 * scale;
      const curl = Math.sin(time * 30 + i * .84);
      renderer.object('leaf', [x - facing * offset, y + curl * .18 * scale, .61 + i * .027],
        [(.42 + .044 * i) * scale, (.72 - .04 * i) * scale, .27 * scale], i % 2 ? ice : white,
        [0, .13 * curl, -facing * (1.54 + .46 * curl)], .75, Math.min(1, remaining * 14 + .39));
    }
  },
  aaaaStaffBolt(renderer, { x, y, vx, scale }, time) {
    const facing = Math.sign(vx);
    renderer.object('gem', [x, y, .73], [.83 * scale, .79 * scale, .52 * scale], '#8ee7ff', [time * 6, time * 8, time * 11], 1);
    renderer.object('star', [x, y, .98], [.437 * scale, .437 * scale, .2 * scale], '#e9fbff', [0, time * 7, time * 10], .99);
    for (let i = 0; i < 4; i++) {
      const angle = TAU * i / 4 + time * 17;
      renderer.object('leaf', [x - facing * (.34 + i * .16) * scale, y + Math.sin(angle) * .25 * scale, .67 + Math.cos(angle) * .23 * scale],
        [.25 * scale, .71 * scale, .19 * scale], i % 2 ? '#9c9ef6' : sky, [0, angle, -facing * 1.4], .96, .71);
    }
  },
};
