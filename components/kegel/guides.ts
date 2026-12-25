// The guided move at the top of a Kegel exercise page ("Do it with me"): which of the app's drawings plays, and how far
// the move goes in each phase. The seconds, the words and where the pelvic floor goes stay in the page's own `cue`, so
// the text, the count and the guide always say the same thing. Drawings: the app's loops (www/img/loops, copied to
// public/moves), frame sizes and pelvic floor curves from the app's js/poses.js. A page with no line here keeps its own drawn woman.
export type Art = {
  key: string;            // public/moves/<key>-<frame>.jpg, drawn 1264 wide and cropped to y, h
  y: number; h: number;
  frames: number[];       // the move goes through these, from the start position to its top
  pf?: number[];          // her pelvic floor on the first frame, when the drawing leaves it out: x1 y1, control, x2 y2
  pw?: number;
  alt: string;
};
export type Guide = {
  art: Art;
  move: number[];         // per phase of the cue: 0 the start position, 1 the top of the move
  hints: string[];        // per phase of the cue: one short line under the word
  reps: number;
  sets?: number; rest?: number;   // seconds of rest between 2 sets
  unit?: 'rep' | 'breath';
  inside: string;         // what the diagram shows
};

const SIT = { key: 'sit', y: 48, h: 736, frames: [1], pf: [519.2, 507.5, 547.9, 537.2, 578.8, 509.5], pw: 6.8 };
const STAND = { key: 'stand', y: 30, h: 764, frames: [1], pf: [592.4, 415, 603, 444.2, 654.4, 415.1], pw: 6 };
const BRIDGE = { key: 'bridge', y: 306, h: 478, pf: [710.9, 677.6, 769.8, 710.8, 801.1, 649], pw: 10.5 };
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
    art: { key: 'sit360', y: 32, h: 752, frames: [1, 3], alt: 'A woman sits on a chair and breathes into her ribs.' },
    move: [1, 0], reps: 10, unit: 'breath',
    hints: ['Your ribs widen front, sides and back.', 'Let your ribs fall on their own.'],
    inside: 'Your pelvic floor drops a little as your ribs widen.',
  },
};
