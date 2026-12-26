// The guided move at the top of a Kegel exercise page ("Do it with me"): which of the app's drawings plays, and how far
// the move goes in each phase. The seconds, the words and where the pelvic floor goes stay in the page's own `cue`, so
// the text, the count and the guide always say the same thing.
// `READY` holds drawings made ahead for pages to come: the page picks its own up on the day it is written.
// A line with no `art` plays the page's own drawn woman (Human*.tsx), on the same clock. A page with no line here gets
// its guide from its front matter (autoGuide), so a new exercise page has one from day 1. The drawing must show the
// position the page teaches. Drawings: the app's loops (www/img/loops, copied to
// public/moves), frame sizes and pelvic floor curves from the app's js/poses.js.
import type { CuePhase, Resource } from '@/lib/resources';
import next from './next.json';

export type Art = {
  key: string;            // public/moves/<key>-<frame>.jpg, drawn 1264 wide and cropped to y, h
  y: number; h: number;
  frames: number[];       // the move goes through these, from the start position to its top
  pf?: number[];          // her pelvic floor on the first frame, when the drawing leaves it out: x1 y1, control, x2 y2
  pw?: number;
  pfs?: (number[] | null)[]; // the same curve on each frame, for a move that carries her pelvis; null where a leg or an arm hides it
  wide?: true;            // tall, but as wide as the mat: the list shows it whole
  alt: string;
};
export type Guide = {
  art?: Art;
  move?: number[];        // with art, per phase of the cue: 0 the start position, 1 the top of the move
  hints: string[];        // per phase of the cue: one short line under the word
  reps: number;
  sets?: number; rest?: number;   // seconds of rest between 2 sets
  unit?: 'rep' | 'breath';
  inside: string;         // what the diagram shows
};

const SIT = { key: 'sit', y: 48, h: 736, frames: [1], pf: [519.2, 507.5, 547.9, 537.2, 578.8, 509.5], pw: 6.8 };
const STAND = { key: 'stand', y: 30, h: 764, frames: [1], pf: [592.4, 415, 603, 444.2, 654.4, 415.1], pw: 6 };
const BRIDGE = { key: 'bridge', y: 306, h: 478, pf: [710.9, 677.6, 769.8, 710.8, 801.1, 649], pw: 10.5 };
// the woman on her back, redrawn from the app's own drawing: 4 frames from the start position to the top of the move
const BACK = [711, 575, 770, 608, 801, 546];
const lie = (key: string, alt: string, pfs?: (number[] | null)[], y = 165, h = 546): Art => ({ key, y, h, frames: [1, 2, 3, 4], pfs, pw: 10, alt });
const HOLD = ['Lift up and in, as if you hold in gas. Keep breathing.', 'Soften all the way down.'];

export const GUIDES: Record<string, Guide> = {
  'bridge-with-a-kegel': {
    art: { ...BRIDGE, frames: [1, 2, 3], alt: 'A woman on her back with her knees bent raises her hips into a bridge.' },
    move: [0, 0, 1, 0], reps: 8,
    hints: ['Let your belly and ribs widen.', 'Breathe out. Lift your pelvic floor first.', 'Keep the lift. Keep breathing out.', 'Lower your hips and soften.'],
    inside: 'Your pelvic floor lifts first. Then your hips rise.',
  },
  'kegels-lying-down': {
    art: { ...BRIDGE, frames: [1], alt: 'A woman lies on her back with her knees bent and her feet flat.' },
    move: [0, 0], reps: 6, sets: 2, rest: 20, hints: HOLD, inside: 'Your pelvic floor lifts as you squeeze and drops as you let go.',
  },
  'kegels-sitting': {
    art: { ...SIT, alt: 'A woman sits tall on a chair with her feet flat on the floor.' },
    move: [0, 0], reps: 6, sets: 2, rest: 20, hints: HOLD, inside: 'Your pelvic floor lifts off the seat as you squeeze and drops as you let go.',
  },
  'kegels-standing': {
    art: { ...STAND, alt: 'A woman stands tall with her arms by her sides.' },
    move: [0, 0], reps: 6, sets: 2, rest: 20, hints: HOLD, inside: 'Your pelvic floor lifts as you squeeze, against the most weight, and drops as you let go.',
  },
  'ball-squeeze': {
    art: { key: 'ballsqueeze', y: 48, h: 736, frames: [1, 3], alt: 'A woman sits on a chair with a soft ball between her knees and squeezes it.' },
    move: [0, 1, 0], reps: 10,
    hints: ['Sit tall. Let your ribs widen.', 'Breathe out. Lift and press the ball.', 'Soften your knees and your pelvic floor.'],
    inside: 'The ball flattens a little as you squeeze. Your pelvic floor lifts with it, then both let go.',
  },
  'belly-breathing': {
    art: { key: 'belly', y: 300, h: 484, frames: [1, 3], alt: 'A woman lies on her back with 1 hand on her chest and 1 on her belly as she breathes.' },
    move: [1, 0], reps: 6, unit: 'breath',
    hints: ['Through your nose. Your belly rises.', 'Slowly. Your belly falls.'],
    inside: 'Your pelvic floor drops a little as your belly rises.',
  },
  '360-breathing': {
    art: lie('360-breathing', 'A woman on her back with her hand on the side of her lower ribs breathes in, and her ribs widen.', Array(4).fill(BACK)),
    move: [1, 0],
    reps: 10, unit: 'breath',
    hints: ['Push your ribs into your hands.', 'Let your ribs fall on their own.'],
    inside: 'Your pelvic floor drops a little as your ribs widen.',
  },
  'the-knack': {
    art: { ...SIT, alt: 'A woman sits tall on a chair with her feet flat on the floor.' },
    move: [0, 0, 0, 0], reps: 5, sets: 2, rest: 30,
    hints: ['Breathe out. Lift up and in.', '1 soft pretend cough. Keep the lift.', 'Still lifted.', 'Soften and breathe.'],
    inside: 'Your pelvic floor lifts first, stays up through the cough, and drops as you let go.',
  },
  'bridge-toes-up': {
    art: lie('heel-bridge', 'A woman on her back, on her heels with her toes up, raises her hips into a bridge.', [BACK, [699.5, 528.9, 752.7, 564.8, 785.2, 500.6], [685.4, 472.6, 731.6, 512, 765.8, 445.2], [679, 447, 722, 488, 757, 420]]),
    move: [0, 0, 1, 0],
    reps: 10,
    hints: ['Heels down, toes up.', 'Breathe out. Lift your pelvic floor first.', 'Press through your heels.', 'Lower your hips and soften.'],
    inside: 'Your pelvic floor lifts first. Then your hips rise, with your heels down and your toes up.',
  },
  'gentle-crunch': {
    art: lie('gentle-crunch', 'A woman on her back lifts her head a little and reaches toward her knees.', [BACK, BACK, BACK, null]),
    move: [1, 0],
    reps: 10,
    hints: ['Draw your deep belly in. Head up a little.', 'Head on the floor. Soften.'],
    inside: 'Your pelvic floor lifts with a light Kegel as your belly draws in and your head comes up a little.',
  },
  'heel-slides': {
    art: lie('heel-slides', 'A woman on her back slides 1 heel along the mat until the leg is straight.', [[676, 585, 722, 612, 752, 558], null, null, null]),
    move: [1, 0, 0],
    reps: 10,
    hints: ['Belly on. 1 heel along the floor.', 'Belly still on.', 'Soften. Next, the other leg.'],
    inside: 'Your pelvic floor lifts with a light Kegel as your belly turns on. It stays up while the heel slides out and back.',
  },
  'isometric-oblique-hold': {
    art: lie('oblique-press', 'A woman on her back lifts 1 knee and presses the opposite hand into it.', Array(4).fill(BACK), 25, 686),
    move: [1, 0],
    reps: 10,
    hints: ['Opposite hand into the lifted knee. Keep breathing.', 'Soften. Then switch sides.'],
    inside: 'Your hand and knee press into each other, and the knee barely moves. A light Kegel lifts your pelvic floor with it.',
  },
  'knee-to-chest-stretch': {
    art: lie('knee-to-chest', 'A woman on her back holds 1 thigh behind the knee and draws it toward her chest.', undefined, 25, 686),
    move: [1, 1, 0],
    reps: 6,
    hints: ['Draw 1 thigh toward your chest.', 'Slow breaths. Let your pelvic floor rest.', 'Then the other side.'],
    inside: 'Your knee comes toward your chest and stays there. Your pelvic floor rests the whole time.',
  },
  'lower-trunk-rotation': {
    art: lie('trunk-rotation', 'A woman on her back, seen from above, lets both bent knees fall to 1 side, then to the other.', undefined, 110, 480),
    move: [0, 1],
    reps: 10,
    hints: ['Both knees fall gently. Stay comfortable.', 'Both knees fall the other way.'],
    inside: 'Your knees fall together to 1 side, then to the other. Your pelvic floor rests the whole time.',
  },
  'posterior-pelvic-tilt': {
    art: lie('pelvic-tilt', 'A woman on her back with her knees bent flattens her low back onto the mat.', Array(4).fill([708, 610, 776, 634, 811, 575])),
    move: [1, 0],
    reps: 10,
    hints: ['Flatten your low back onto the floor. Keep breathing.', 'Soften your belly and your back.'],
    inside: 'Your low back flattens as your belly draws in. A light Kegel lifts your pelvic floor with it.',
  },
  'transverse-abdominis-march': {
    art: lie('lying-march', 'A woman on her back with her knees bent lifts 1 foot a little off the mat.', Array(4).fill(BACK)),
    move: [1, 0],
    reps: 10,
    hints: ['Lower belly tight. 1 foot up about 1 inch.', 'Soften. Then the other foot.'],
    inside: 'Your pelvic floor lifts with a light Kegel as your belly tightens. Then your foot comes up.',
  },
  'clamshell': {
    art: { key: 'clamshell-bent', y: 0, h: 471, frames: [1, 2, 3, 4], alt: 'A woman on her side, knees bent and feet together, opens her top knee.' },
    move: [0, 1, 0], reps: 10, sets: 2, rest: 10,   // 1 set a side, 10 seconds to turn over
    hints: ['Knees bent, feet together.', 'Breathe out. Lift, then open your top knee.', 'Soften. 10 on each side.'],
    inside: 'Your pelvic floor lifts lightly as your knee opens. The muscles at the side and back of your hip raise the knee, and your hips stay still.',
  },
};

// drawings made ahead, by page slug (the page may not exist yet)
export const READY: Record<string, Art> = {
  'ab-bracing-sitting': { key: 'ab-bracing-sitting', y: 0, h: 813, frames: [1, 2, 3, 4], alt: 'A woman sits tall on a chair with her fingertips on her belly as it draws in.' },
  'seated-marching': { key: 'seated-marching', y: 0, h: 812, frames: [1, 2, 3, 4], alt: 'A woman sits tall on a chair and lifts 1 knee against an elastic band.' },
  'seated-oblique-twist': { key: 'seated-oblique-twist', y: 0, h: 808, frames: [1, 2, 3, 4], alt: 'A woman on a chair brings 1 knee and the opposite elbow together.' },
  'wall-push-up': { key: 'wall-push-up', y: 0, h: 813, frames: [1, 2, 3, 4], alt: 'A woman leans toward a wall on bent elbows, her body in 1 straight line.' },
  'weight-shift': { key: 'weight-shift', y: 0, h: 797, frames: [1, 2, 3, 4], alt: 'A woman stands with her hands on her hips and shifts her weight onto 1 leg.' },
  'plie-squat': { key: 'plie-squat', y: 0, h: 846, frames: [1, 2, 3, 4], alt: 'A woman with her feet wide apart bends her knees and lowers her hips.' },
  'bird-dog-arms': { key: 'bird-dog-arms', y: 0, h: 607, frames: [1, 2, 3, 4], alt: 'A woman on her hands and knees reaches 1 arm forward.' },
  'straight-leg-raise': { key: 'straight-leg-raise', y: 0, h: 619, frames: [1, 2, 3, 4], alt: 'A woman on her back with 1 knee bent lifts the other leg straight.' },
  'pelvic-tilt-crunch': { key: 'pelvic-tilt-crunch', y: 0, h: 502, frames: [1, 2, 3, 4], alt: 'A woman on her back with her arms crossed on her chest lifts her head.' },
  'oblique-curl-up': { key: 'oblique-curl-up', y: 0, h: 508, frames: [1, 2, 3, 4], alt: 'A woman on her back curls up and reaches both hands past 1 knee.' },
  'oblique-reach': { key: 'oblique-reach', y: 0, h: 741, frames: [1, 2, 3, 4], alt: 'A woman on her back lifts 1 straight leg and reaches the opposite hand toward that foot.', wide: true },
  'bird-dog-leg-reach': { key: 'bird-dog-leg-reach', y: 0, h: 608, frames: [1, 2, 3, 4], alt: 'A woman on her hands and knees reaches 1 leg straight back.' },
  'ball-arm-leg-raise': { key: 'ball-arm-leg-raise', y: 0, h: 859, frames: [1, 2, 3, 4], alt: 'A woman on an exercise ball lifts 1 arm and the opposite foot.' },
  'single-leg-reach': { key: 'single-leg-reach', y: 0, h: 823, frames: [1, 2, 3, 4], alt: 'A woman stands on 1 leg, leans forward and reaches 1 arm in front of her.' },
  'tabletop-toe-taps': { key: 'tabletop-toe-taps', y: 0, h: 528, frames: [1, 2, 3, 4], alt: 'A woman on her back with her knees over her hips lowers 1 foot until it almost touches the mat.' },
  'band-knee-pull': { key: 'band-knee-pull', y: 0, h: 457, frames: [1, 2, 3, 4], alt: 'A woman on her back pulls 1 knee toward her chest against a band around her feet.' },
  'bicycle-brace': { key: 'bicycle-brace', y: 0, h: 430, frames: [1, 2, 3, 4], alt: 'A woman on her back with her knees over her hips straightens 1 leg.' },
  'foam-roller-march': { key: 'foam-roller-march', y: 0, h: 682, frames: [1, 2, 3, 4], alt: 'A woman lies along a foam roller and lifts 1 knee.' },
  'dumbbell-pullover': { key: 'dumbbell-pullover', y: 0, h: 573, frames: [1, 2, 3, 4], alt: 'A woman on her back takes 2 light dumbbells up and back over her head.' },
  'lateral-lunge': { key: 'lateral-lunge', y: 0, h: 769, frames: [1, 2, 3, 4], alt: 'A woman steps to 1 side and bends that knee into a lunge.' },
  'band-bicycle': { key: 'band-bicycle', y: 0, h: 496, frames: [1, 2, 3, 4], alt: 'A woman on her back straightens 1 leg against a band around her feet.' },
  'ball-crunch-touch': { key: 'ball-crunch-touch', y: 0, h: 624, frames: [1, 2, 3, 4], alt: 'A woman on her back brings a ball and both knees together over her chest.' },
  'side-plank-crunch': { key: 'side-plank-crunch', y: 0, h: 690, frames: [1, 2, 3, 4], alt: 'A woman in a side plank brings her top elbow and her top knee together.' },
  'ball-marching': { key: 'ball-marching', y: 20, h: 691, frames: [1, 2, 3, 4], alt: 'A woman sits tall on an exercise ball and lifts 1 foot off the mat.', pfs: [[510, 446, 532, 480, 560, 452], [510, 446, 532, 480, 560, 452], [510, 446, 532, 480, 560, 452], [510, 446, 532, 480, 560, 452]], pw: 6 },
  'standing-march': { key: 'march', y: 18, h: 776, frames: [1, 2], alt: 'A woman stands tall and lifts 1 knee.' },
  'mini-squat': { key: 'minisquat', y: 62, h: 722, frames: [3, 2, 1], alt: 'A woman bends her knees and sits back with her arms forward.' },
  'bridge-with-a-ball': { key: 'bridgeball', y: 286, h: 498, frames: [1, 2, 3], alt: 'A woman on her back with a ball between her knees raises her hips.' },
  'dead-bug': { key: 'deadbug', y: 138, h: 558, frames: [1, 2], alt: 'A woman on her back straightens 1 leg as the opposite arm goes back.' },
  'plank-on-your-knees': { key: 'plank', y: 226, h: 558, frames: [1, 2], alt: 'A woman on her forearms and knees lifts her hips into a straight line.' },
  'bird-dog': { key: 'superman', y: 200, h: 584, frames: [1, 2], alt: 'A woman on her hands and knees reaches 1 leg back and the opposite arm forward.' },
};
// the 30 pages to come (next.json), with the lines the voice already says (voice.ts, 2026-12-26): each guide with its
// drawing. The page copies the `cue` from there word for word (npm run check:resources compares them).
for (const [slug, { cue: _cue, ...g }] of Object.entries(next as Record<string, Guide & { cue: CuePhase[] }>)) GUIDES[slug] ??= { ...g, art: READY[slug] };

export const artOf = (slug: string): Art | undefined => GUIDES[slug]?.art ?? READY[slug];

// a page with no line above: the count and the hints from its own rows, the caption of its drawn woman
export function autoGuide(r: Resource, caption?: string): Guide | null {
  const rows = r.counts ?? [];
  const row = rows.find((c) => /^(reps|breaths)$/i.test(c.label));
  const n = parseInt(row?.value ?? '', 10);
  if (!row || !n || n > 30 || !r.cue?.length || !caption) return null;
  const art = READY[r.slug], lifts = r.cue.some((p) => p.to === 'up'), last = r.cue.length - 1;
  return {
    art, move: art && r.cue.map((p, i) => ((lifts ? p.to === 'up' : i < last) ? 1 : 0)),
    reps: /each (side|leg|foot)/i.test(row.value) ? n * 2 : n,
    unit: /breaths/i.test(row.label) ? 'breath' : 'rep',
    hints: r.cue.map((p) => { const v = rows.find((c) => c.label.toLowerCase().startsWith(p.word.toLowerCase()))?.value; return v ? `${v[0].toUpperCase()}${v.slice(1)}.` : ''; }),
    inside: caption,
  };
}
