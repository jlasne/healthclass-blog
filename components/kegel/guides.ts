// The guided move at the top of a Kegel exercise page ("Do it with me"): which of the app's drawings plays, and how far
// the move goes in each phase. The seconds, the words and where the pelvic floor goes stay in the page's own `cue`, so
// the text, the count and the guide always say the same thing.
// A line with no `art` plays the page's own drawn woman (Human*.tsx), on the same clock. A page with no line here gets
// its guide from its front matter (autoGuide), so a new exercise page has one from day 1. The drawing must show the
// position the page teaches. Drawings: the app's loops (www/img/loops, copied to
// public/moves), frame sizes and pelvic floor curves from the app's js/poses.js.
import type { Resource } from '@/lib/resources';

export type Art = {
  key: string;            // public/moves/<key>-<frame>.jpg, drawn 1264 wide and cropped to y, h
  y: number; h: number;
  frames: number[];       // the move goes through these, from the start position to its top
  pf?: number[];          // her pelvic floor on the first frame, when the drawing leaves it out: x1 y1, control, x2 y2
  pw?: number;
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
    reps: 10,
    hints: ['Heels down, toes up.', 'Breathe out. Lift your pelvic floor first.', 'Press through your heels.', 'Lower your hips and soften.'],
    inside: 'Your pelvic floor lifts first. Then your hips rise, with your heels down and your toes up.',
  },
  'gentle-crunch': {
    reps: 10,
    hints: ['Draw your deep belly in. Head up a little.', 'Head on the floor. Soften.'],
    inside: 'Your pelvic floor lifts with a light Kegel as your belly draws in and your head comes up a little.',
  },
  'heel-slides': {
    reps: 10,
    hints: ['Belly on. 1 heel along the floor.', 'Belly still on.', 'Soften. Next, the other leg.'],
    inside: 'Your pelvic floor lifts with a light Kegel as your belly turns on. It stays up while the heel slides out and back.',
  },
  'isometric-oblique-hold': {
    reps: 10,
    hints: ['Opposite hand into the lifted knee. Keep breathing.', 'Soften. Then switch sides.'],
    inside: 'Your hand and knee press into each other, and the knee barely moves. A light Kegel lifts your pelvic floor with it.',
  },
  'knee-to-chest-stretch': {
    reps: 6,
    hints: ['Draw 1 thigh toward your chest.', 'Slow breaths. Let your pelvic floor rest.', 'Then the other side.'],
    inside: 'Your knee comes toward your chest and stays there. Your pelvic floor rests the whole time.',
  },
  'lower-trunk-rotation': {
    reps: 10,
    hints: ['Both knees fall gently. Stay comfortable.', 'Both knees fall the other way.'],
    inside: 'Your knees fall together to 1 side, then to the other. Your pelvic floor rests the whole time.',
  },
  'posterior-pelvic-tilt': {
    reps: 10,
    hints: ['Flatten your low back onto the floor. Keep breathing.', 'Soften your belly and your back.'],
    inside: 'Your low back flattens as your belly draws in. A light Kegel lifts your pelvic floor with it.',
  },
  'transverse-abdominis-march': {
    reps: 10,
    hints: ['Lower belly tight. 1 foot up about 1 inch.', 'Soften. Then the other foot.'],
    inside: 'Your pelvic floor lifts with a light Kegel as your belly tightens. Then your foot comes up.',
  },
};

// a page with no line above: the count and the hints from its own rows, the caption of its drawn woman
export function autoGuide(r: Resource, caption?: string): Guide | null {
  const rows = r.counts ?? [];
  const row = rows.find((c) => /^(reps|breaths)$/i.test(c.label));
  const n = parseInt(row?.value ?? '', 10);
  if (!row || !n || n > 30 || !r.cue?.length || !caption) return null;
  return {
    reps: /each (side|leg|foot)/i.test(row.value) ? n * 2 : n,
    unit: /breaths/i.test(row.label) ? 'breath' : 'rep',
    hints: r.cue.map((p) => { const v = rows.find((c) => c.label.toLowerCase().startsWith(p.word.toLowerCase()))?.value; return v ? `${v[0].toUpperCase()}${v.slice(1)}.` : ''; }),
    inside: caption,
  };
}
