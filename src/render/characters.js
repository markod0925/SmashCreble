import { ledgeGrips } from '../combat/ledge.js';
import * as rivet from '../fighters/rivet/model.js';
import * as bramble from '../fighters/bramble/model.js';
import * as vesper from '../fighters/vesper/model.js';
import * as kiln from '../fighters/kiln/model.js';
import * as dragonBoy from '../fighters/dragon-boy/model.js';
import * as eid from '../fighters/eid/model.js';
import * as incantus from '../fighters/incantus/model.js';
import * as beina from '../fighters/beina/model.js';
import * as gangar from '../fighters/gangar/model.js';
import * as vi from '../fighters/vi/model.js';
import * as bomm from '../fighters/bomm/model.js';
import * as gioppino from '../fighters/gioppino/model.js';
import * as huuuuu from '../fighters/huuuuu/model.js';
import * as shark67 from '../fighters/shark-67/model.js';
import * as ingaInga from '../fighters/inga-inga/model.js';
import * as bid from '../fighters/bid/model.js';
import * as olivar from '../fighters/olivar/model.js';
import * as packman from '../fighters/packman/model.js';
import * as ciclope from '../fighters/ciclope/model.js';
import * as vidarr from '../fighters/vidarr/model.js';
import * as funnyKings from '../fighters/funny-kings/model.js';
import * as nuvol from '../fighters/nuvol/model.js';
import * as ii from '../fighters/ii/model.js';
import * as dragonball from '../fighters/dragonball/model.js';
import * as luffy from '../fighters/luffy/model.js';
import * as maestra from '../fighters/maestra/model.js';
import * as nurofenCaps from '../fighters/nurofen-caps/model.js';
import * as pincoPalino from '../fighters/pinco-palino/model.js';
import * as cheAddominali from '../fighters/che-addominali/model.js';
import * as budino from '../fighters/budino/model.js';
import * as superLibroGirl from '../fighters/super-libro-girl/model.js';
import * as murenaMan from '../fighters/murena-man/model.js';
import * as harriPotter from '../fighters/harri-potter/model.js';
import * as cerbero from '../fighters/cerbero/model.js';
import * as zunchy from '../fighters/zunchy/model.js';
import * as dragaMamma from '../fighters/draga-mamma/model.js';
import * as maradona from '../fighters/maradona/model.js';
import * as hoHoHo from '../fighters/ho-ho-ho/model.js';
import * as killyWilly from '../fighters/killy-willy/model.js';
import * as mimora from '../fighters/mimora/model.js';
import * as markok from '../fighters/markok/model.js';
import * as aaaa from '../fighters/aaaa/model.js';
import * as ramen from '../fighters/ramen/model.js';
import * as papa from '../fighters/papa/model.js';
import * as aaah from '../fighters/aaah/model.js';
import * as che from '../fighters/che/model.js';
import * as dragoPapa from '../fighters/drago-papa/model.js';
import * as ee from '../fighters/ee/model.js';
import * as niente from '../fighters/niente/model.js';
import * as uuuuEAiah from '../fighters/uuuu-e-aiah/model.js';
import { cross, normalize, sub } from './math.js';

const models = { rivet, bramble, vesper, kiln, 'dragon-boy': dragonBoy, eid, incantus, beina, gangar, vi, bomm, gioppino, huuuuu, 'shark-67': shark67, 'inga-inga': ingaInga, bid, olivar, packman, ciclope, vidarr, 'funny-kings': funnyKings, nuvol, ii, dragonball, luffy, maestra, 'nurofen-caps': nurofenCaps, 'pinco-palino': pincoPalino, 'che-addominali': cheAddominali, budino, 'super-libro-girl': superLibroGirl, 'murena-man': murenaMan, 'harri-potter': harriPotter, cerbero, zunchy, 'draga-mamma': dragaMamma, maradona, 'ho-ho-ho': hoHoHo, 'killy-willy': killyWilly, mimora, markok, aaaa, ramen, papa, aaah, che, 'drago-papa': dragoPapa, ee, niente, 'uuuu-e-aiah': uuuuEAiah };
const projectileModels = Object.assign({}, ...Object.values(models).map(({ projectiles }) => projectiles));

export function drawCharacter(renderer, fighter, position, time, options = {}) {
  if (options.zombie) renderer.setZombie(.81);
  const model = models[fighter.id];
  if (options.ledgeGrip) drawLedgeGrip(renderer, fighter, model, position, time, options);
  else model.draw(renderer, fighter, position, time, options);
  if (options.zombie) renderer.setZombie(0);
  if (options.guarding) renderer.object('bevel', [position[0], position[1] + 1.27, position[2]], [2.45, 2.94, 2], '#77dcff', [0, time, 0], .85, .24);
}

function drawLedgeGrip(renderer, fighter, model, [x, y, z], time, options) {
  const { facing, ledgeGrip: [edgeX, edgeY] } = options;
  const { size, color, id } = fighter;
  const pose = { ...options, heading: facing * 1.2, verticalSpeed: 0, wobble: facing * .13 };
  if (ledgeGrips[id]) {
    // Turn the character's gripping appendage toward the lip.
    const tail = id === 'papa' || id === 'vi';
    model.draw(renderer, fighter, [x, y, z], time,
      { ...pose, heading: (tail ? -1 : 1) * facing * (id === 'vi' ? 1.15 : 1.48), wobble: id === 'papa' ? facing * .49 : 0 });
    return;
  }
  const handX = edgeX + facing * .07 * size;
  const handY = edgeY + .07 * size;
  const handZ = z + .48 * size;
  let posedHand = false;
  pose.reachLedge = (joint, side, reach) => {
    if (side !== facing) return joint;
    const origin = [joint[12], joint[13], joint[14]];
    const arm = sub(origin, [handX, handY, handZ]);
    const up = normalize(arm);
    const right = normalize(cross(up, [0, 0, 1]));
    const forward = cross(right, up);
    posedHand = true;
    return [...right.map((n) => n * size), 0, ...arm.map((n) => n / reach), 0,
      ...forward.map((n) => n * size), 0, ...origin, 1];
  };
  model.draw(renderer, fighter, [x, y, z], time, pose);
  if (posedHand) return;
  const shoulderX = x + facing * .18 * size;
  const shoulderY = y + 1.62 * size;
  const dx = handX - shoulderX;
  const dy = handY - shoulderY;
  renderer.object('bevel', [shoulderX + dx * .5, shoulderY + dy * .5, handZ],
    [.23 * size, Math.hypot(dx, dy), .24 * size], color, [0, 0, Math.atan2(-dx, dy)]);
  renderer.object('bevel', [handX, handY, handZ], [.29 * size, .2 * size, .31 * size], color);
}

export function portraitCamera(fighter) {
  return models[fighter.id].portrait ?? {};
}

export function drawProjectiles(renderer, projectiles, time) {
  for (const projectile of projectiles) projectileModels[projectile.kind](renderer, projectile, time);
}
