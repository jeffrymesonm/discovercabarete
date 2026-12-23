/**
 * kitesurfer.mjs — The rest of the scene in the home page's opening: the silhouette of a
 * kitesurfer holding the kite of kite.mjs by its lines, on a board that throws spray.
 *
 * It is one inline SVG in the units of kite.mjs (hundredths of the window's width, origin at the
 * window's middle, y down), so the lines end on the wing tips at any size. The viewBox covers the
 * whole scene, kite included: preloader.js reads it to size the scene and to centre it on screen.
 *
 * The rider is drawn in units of their own (about 100 from head to board) and placed by RIDER. The
 * body is a set of limbs, each a list of joints [x, y, radius]: to change the pose, move the joints.
 */
import { wingTips } from './kite.mjs';

const round = (n) => Math.round(n * 10) / 10;
const pair = ([x, y]) => `${round(x)} ${round(y)}`;

/** Box of the whole scene, kite included: x, y, width, height. */
export const SCENE = [-41, -21.5, 88, 119];

/** Where the rider's own drawing sits in the scene. */
const RIDER = { x: -7, y: 50, scale: 0.38 };

/** Joints of the body, leaning back against the pull of the kite: [x, y, radius]. */
const LIMBS = [
  [[70, 64, 6.2], [74, 56, 5.6], [81, 46, 7.2], [86, 40, 6.4]], // torso
  [[85, 41, 4.6], [90, 34, 3.4], [94, 28, 4]], // neck
  [[86, 40, 4], [71, 39, 3.1], [58, 30, 2.5], [49, 22, 2.4]], // far arm
  [[83, 43, 4], [68, 45, 3.2], [52, 37, 2.6], [40, 29, 2.5]], // near arm
  [[70, 64, 6.4], [59, 63, 6], [47, 65, 4.8], [36, 73, 4.2], [28, 82, 2.9], [23, 82, 2.2]], // front leg
  [[70, 65, 6.4], [68, 74, 5.8], [64, 82, 4.6], [58, 88, 4], [53, 92, 2.9], [48, 91, 2.2]], // back leg
];

/** The control bar: its two ends, where the lines are tied, and the strap to the harness. */
const BAR = { left: [33, 33], right: [55, 17], middle: [44.5, 25], harness: [68, 60] };

const BOARD = 'M2 77C4.6 74.8 9 77.4 14 79.4L67 96C73 98 77 101.4 75.2 103.2C73.4 105 68 104 63 102.2L10.6 85.4C4.6 83.4 0 79 2 77Z';
const SPRAY = 'M70 104C84 103 97 97 108 84C106 94 102 100 97 104C106 102 114 97 121 90C117 100 109 107 98 109C88 111 76 109 66 106Z';
const DROPS = [[113, 77, 1.8], [125, 84, 1.5], [103, 79, 1.3], [119, 70, 1.1]];
const WAVES = 'M-24 104C-14 98-6 98 4 104S22 110 32 106M52 117C62 112 70 112 80 117S98 122 108 117S126 112 134 116';

/**
 * Outline of a limb: a smooth curve through its joints (Catmull-Rom), as thick as they say, with
 * round ends.
 * @param {Array<[number, number, number]>} joints - x, y and radius; at least two.
 * @returns {string} SVG path data.
 */
export function limbPath(joints) {
  const STEPS = 3; // points per stretch between two joints
  const all = [joints[0], ...joints, joints.at(-1)];
  const spine = [];
  for (let i = 1; i < all.length - 2; i += 1) {
    for (let k = 0; k < STEPS; k += 1) {
      const u = k / STEPS;
      spine.push([0, 1, 2].map((axis) => {
        const [a, b, c, d] = all.slice(i - 1, i + 3).map((joint) => joint[axis]);
        return (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3) / 2;
      }));
    }
  }
  spine.push(joints.at(-1));

  /** One side of the limb: the spine moved sideways by the radius. */
  const side = (sign) => spine.map(([x, y, r], i) => {
    const [ax, ay] = spine[Math.max(0, i - 1)];
    const [bx, by] = spine[Math.min(spine.length - 1, i + 1)];
    const length = Math.hypot(bx - ax, by - ay);
    return [x - (sign * r * (by - ay)) / length, y + (sign * r * (bx - ax)) / length];
  });
  /** Curves through the middle of each pair of points, so no corner shows. */
  const curve = (points) => points.slice(1).map((p, i, rest) => (
    i === rest.length - 1 ? `L${pair(p)}` : `Q${pair(p)} ${pair([(p[0] + rest[i + 1][0]) / 2, (p[1] + rest[i + 1][1]) / 2])}`
  )).join('');
  const cap = (r, to) => `A${round(r)} ${round(r)} 0 0 0 ${pair(to)}`;

  const left = side(1);
  const right = side(-1).reverse();
  return `M${pair(left[0])}${curve(left)}${cap(joints.at(-1)[2], right[0])}${curve(right)}${cap(joints[0][2], left[0])}Z`;
}

/**
 * The two lines in scene units: from behind the wing, over its tip, to the end of the bar.
 * @returns {Array<{inside: [number, number], tip: [number, number], bar: [number, number]}>} Left
 *   line, right line.
 */
export function kiteLines() {
  const inScene = ([x, y]) => [RIDER.x + x * RIDER.scale, RIDER.y + y * RIDER.scale];
  const [left, right] = wingTips();
  return [{ ...left, bar: inScene(BAR.left) }, { ...right, bar: inScene(BAR.right) }];
}

/**
 * The kitesurfer as inline SVG, in the text colour of its parent. It sits inside the opening,
 * which is hidden from assistive technology.
 * @returns {string} SVG markup.
 */
export function kitesurferSvg() {
  const lines = kiteLines().map(({ inside, tip, bar }) => `M${pair(inside)}L${pair(tip)}L${pair(bar)}`).join('');
  const drops = DROPS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  return `<svg class="preloader__rider" data-preloader-rider viewBox="${SCENE.join(' ')}">
      <path class="preloader__lines" d="${lines}"/>
      <g transform="translate(${RIDER.x} ${RIDER.y}) scale(${RIDER.scale})">
        <g fill="none" stroke="currentColor" stroke-linecap="round">
          <path stroke-width="3" d="M${pair(BAR.left)}L${pair(BAR.right)}"/>
          <path stroke-width="1.2" d="M${pair(BAR.harness)}L${pair(BAR.middle)}"/>
          <path stroke-width="2.4" d="${WAVES}"/>
        </g>
        <g fill="currentColor">
          ${[...LIMBS.map(limbPath), BOARD, SPRAY].map((d) => `<path d="${d}"/>`).join('\n          ')}
          <circle cx="95.5" cy="25.5" r="7.6"/>${drops}
        </g>
      </g>
    </svg>`;
}
