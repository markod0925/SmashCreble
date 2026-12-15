import { clamp, smoothStep } from '../../math.js';
import { fighterRoot } from '../../render/attack-animation.js';
import { multiply, one, transform, zero } from '../../render/math.js';
import { part } from '../../render/parts.js';
import { attacks, hatStarHeight } from './profile.js';

const blue = '#379bcf';
const sky = '#76cbeb';
const navy = '#31568a';
const stripe = '#ace6f8';
const skin = '#efc19c';
const gold = '#ffcb56';
const joint = (parent, position, angles = zero) => multiply(parent, transform(position, one, angles));
const ease = t => smoothStep(clamp(t, 0, 1));
const pulse = t => Math.sin(Math.PI * clamp(t, 0, 1));
const snap = (age, at, recovery = .2) =>
  ease((age - at + .095) / .095) * ease((at + recovery - age) / recovery);

const robe = [
  part('plate', [0, 1.435, -.008], [.91, 1.117, .642], blue, [.022, 0, .035]),
  part('bevel', [0, .936, .007], [.956, .147, .664], navy),
  part('plate', [0, 1.967, .016], [.59, .183, .452], '#3c71a9'),
];
for (const x of [-.27, -.09, .09, .27]) {
  robe.push(part('bevel', [x, 1.442, .302 - Math.abs(x) * .09], [.072, .926, .047], stripe,
    [0, x * 1.15, x * .26]));
}
const head = [
  part('bevel', [0, .348, .035], [.79, .756, .705], skin),
  part('bevel', [.033, .3, .406], [.177, .133, .114], '#f3c9a7'),
  part('grin', [.037, .163, .389], [.386, .264, .072], '#8f464d', [.16, 0, -.13]),
  part('bevel', [.027, .203, .428], [.231, .053, .048], '#fff0d9', [0, 0, -.08]),
  part('bevel', [.038, .105, .418], [.155, .065, .035], '#d77f7b'),
];
for (const side of [-1, 1]) {
  head.push(
    part('bevel', [side * .178, .441, .365], [.101, .152, .045], '#384052', [0, side * .17, side * .14]),
    part('box', [side * .181, .531, .357], [.155, .046, .044], '#665049', [0, side * .18, side * .14]),
    part('bevel', [side * .318, .291, .309], [.129, .082, .049], '#e39e86', [0, side * .35, 0]),
  );
}

const hat = [
  part('disk', [0, .045, 0], [1.223, .134, .935], '#439acb', [0, .16, -.082]),
  part('horn', [.066, .438, -.017], [.944, 1.021, .776], sky, [-.068, 0, -.152]),
  part('bevel', [.011, .121, .005], [.863, .124, .691], '#346da5', [0, .11, -.08]),
  part('leaf', [.181, .427, .182], [.187, .641, .126], '#b4e8f8', [-.11, 0, -.197]),
];
const starBadge = [
  part('star', [.018, .348, .303], [.392, .39, .142], '#e19335', [-.27, 0, -.16], .37),
  part('star', [.018, .353, .367], [.315, .314, .059], gold, [-.26, 0, -.16], .68),
];
const sleeve = [part('plate', [0, -.168, 0], [.35, .455, .348], sky)];
const arm = [
  part('bevel', [0, -.13, 0], [.267, .368, .272], sky),
  part('plate', [0, -.262, .004], [.281, .123, .283], stripe),
  part('bevel', [0, -.352, .031], [.277, .227, .266], skin),
];
const trousers = [part('plate', [0, -.202, .004], [.317, .518, .353], blue)];
const boot = [
  part('bevel', [0, -.169, 0], [.23, .402, .274], '#469bd0'),
  part('bevel', [0, -.408, .133], [.313, .226, .513], sky, [-.1, 0, 0]),
  part('box', [0, -.508, .15], [.303, .064, .465], navy),
];
const wand = [
  part('bevel', [0, -.102, 0], [.102, .26, .109], '#473b50'),
  part('horn', [.014, .332, 0], [.072, .589, .074], '#6c5360', [0, 0, -.03]),
  part('tube', [.003, .064, 0], [.106, .069, .109], '#d4a972'),
  part('gem', [.021, .615, .002], [.081, .142, .083], '#d5faff', zero, .56),
];

export const portrait = { heading: .28, targetY: 1.78, fov: .56 };

export function draw(renderer, fighter, position, time, options) {
  const { heading = .28, facing = 1, attack, running = 0, airborne = false, verticalSpeed = 0, landing = 0,
    charging = false, guarding = false, flash = false, wobble = 0 } = options;
  const age = attack?.age ?? 0;
  const punch = attack?.type === 'dragoPapaPunches';
  const single = attack?.type === 'dragoPapaSpell';
  const twin = attack?.type === 'dragoPapaTwinSpell';
  const stars = attack?.type === 'dragoPapaStarFan';
  const punchTimings = attacks.dragoPapaPunches;
  const jab = punch ? snap(age, punchTimings.from, .155) : 0;
  const cross = punch ? snap(age, punchTimings.followUp.from) : 0;
  const mainCast = single || twin ? snap(age, attack.from) : 0;
  const offCast = twin ? snap(age, attack.from + attack.volleyEvery) : 0;
  const salute = stars ? snap(age, attack.from, .43) : 0;
  const wind = single || twin || stars ? pulse(age / attack.from) : 0;
  const recovery = attack?.type === 'recovery' ? pulse(age / attack.duration) : 0;
  const stride = Math.sin(time * 15.1) * running;
  const rise = airborne ? clamp(verticalSpeed / 10, -1, 1) : 0;
  const squat = landing * 1.16 + (guarding ? .25 : charging ? .18 : 0);
  const root = fighterRoot(position, fighter.size,
    [0, heading + facing * (.32 * (jab + mainCast) - .32 * (cross + offCast) + .09 * salute),
      wobble + facing * (.15 * jab - .15 * cross + .12 * salute)], attack);
  const lean = .14 * running + .31 * (jab + cross) + .25 * (mainCast + offCast) - .28 * wind - .17 * salute - .4 * recovery;
  const body = joint(root, [0, .082 * Math.abs(stride) + Math.sin(time * 4.9) * .024 - squat, .13 * (jab + cross)],
    [lean, .12 * stride, .1 * stride]);
  renderer.parts(robe, body, flash);
  const face = joint(body, [0, 1.93, .039], [-.24 * (jab + cross) - .23 * salute, -.12 * stride, -.1 * stride]);
  renderer.parts(head, face, flash);
  const cap = joint(face, [.011, hatStarHeight - 1.93 - .353, -.027],
    [Math.sin(time * 5.4) * .033 + .29 * salute + .13 * rise, 0, .22 * (cross - jab) + .17 * stride]);
  renderer.parts(hat, cap, flash);
  renderer.parts(starBadge, cap, flash);
  if (stars || charging) {
    const glow = stars ? .35 * wind + .79 * salute : .24 + Math.sin(time * 10) * .09;
    if (glow > 0) {
      const shine = transform([.018, .353, .409], [.47, .47, .055], [-.26, 0, -.16]);
      renderer.mesh('star', multiply(cap, shine), '#fff2a1', .97, glow);
    }
  }

  for (const side of [-1, 1]) {
    const leading = side === facing;
    const punchOut = leading ? jab : cross;
    const spellOut = leading ? mainCast : offCast;
    const drawBack = (leading ? cross : jab) * .48 + wind * (leading ? .88 : 1.13);
    const shoulder = joint(body, [side * .46, 1.851 + .066 * punchOut, .105 * punchOut],
      [-side * .82 * stride - 1.78 * punchOut - 1.83 * spellOut + drawBack - .91 * salute -
        .56 * rise - .91 * recovery - (guarding ? .63 : 0), 0, side * (.28 + .36 * salute + .31 * drawBack)]);
    renderer.parts(sleeve, shoulder, flash);
    const elbow = joint(shoulder, [0, -.335 - .075 * punchOut, 0], [-.24 - .57 * drawBack - .23 * spellOut - .62 * salute, 0, side * .085]);
    renderer.parts(arm, options.reachLedge?.(elbow, side, .352) ?? elbow, flash);
    if (!options.reachLedge || side !== facing) {
      const grip = joint(elbow, [side * .073, -.353, .102],
        [-1.22 + 1.41 * spellOut + .78 * salute - .8 * punchOut, .17 * side, side * (.36 + .6 * punchOut)]);
      renderer.parts(wand, grip, flash);
    }

    const step = airborne ? side * .5 - .45 * rise : side * stride * .94;
    const hip = joint(root, [side * .22, 1.02 - squat * .62, -.06 * wind],
      [step - .26 * (leading ? jab : cross) + .23 * wind - .38 * recovery, 0, side * .093]);
    renderer.parts(trousers, hip, flash);
    renderer.parts(boot, joint(hip, [0, -.478, 0], [Math.max(0, step * .41) + .26 * salute, 0, 0]), flash);
  }
}

export const projectiles = {
  dragoPapaSpark(renderer, { x, y, vx, scale, second }, time) {
    const facing = Math.sign(vx);
    const color = second ? '#adadff' : '#61d8fc';
    const rotation = [0, time * 11, -facing * Math.PI / 2];
    renderer.object('gem', [x, y, .49], [.48 * scale, .93 * scale, .47 * scale], color, rotation, .89);
    renderer.object('gem', [x + facing * .13 * scale, y + .031 * scale, .69],
      [.295 * scale, .48 * scale, .245 * scale], '#effcff', rotation, 1);
    for (let i = 0; i < 3; i++) {
      renderer.object('gem', [x - (.38 + i * .203) * facing * scale, y + Math.sin(i * 2 + time * 22) * .124 * scale, .58],
        [.183 * scale, .13 * scale, .104 * scale], color, [0, time * 6, time * 15], .9, .8 - i * .18);
    }
  },
  dragoPapaStar(renderer, { x, y, vx, vy, scale, lane }, time) {
    const spin = time * (8.4 + lane) + lane * .66;
    const turn = [Math.sin(spin * .71) * .39, Math.sin(spin) * .53, spin];
    renderer.object('star', [x, y, .59], [.79 * scale, .79 * scale, .34 * scale], gold, turn, .87);
    renderer.object('star', [x, y, .727], [.501 * scale, .501 * scale, .16 * scale], '#fff2b1', turn, .98);
    for (let i = 1; i <= 3; i++) {
      renderer.object('gem', [x - vx * i * .015, y - vy * i * .015 + Math.sin(spin + i) * .12 * scale, .53],
        [.13 * scale, .169 * scale, .127 * scale], '#ffde78', [0, time, spin], .9, 1 - i * .21);
    }
  },
};
