// The exercise at a glance: the cat in the position (hand-drawn, on the paper), the cue loop under it, and the count
// as hairline rows. No panel, no disc: the drawings sit on the page like the letters' sketches. A page with a drawn
// person (front matter `figure`) shows her in place of the cat, wide, with the count under her.
import { Cat } from '@/components/Cat';
import { LEVELS, type Resource } from '@/lib/resources';
import { CueLoop } from './CueLoop';
import { HumanBallSqueeze } from './HumanBallSqueeze';
import { HumanBreathing } from './HumanBreathing';
import { HumanBreathing360 } from './HumanBreathing360';
import { HumanBridge } from './HumanBridge';
import { HumanBridgeToesUp } from './HumanBridgeToesUp';
import { HumanGentleCrunch } from './HumanGentleCrunch';
import { HumanHeelSlide } from './HumanHeelSlide';
import { HumanKegelLying } from './HumanKegelLying';
import { HumanKegelSitting } from './HumanKegelSitting';
import { HumanKegelStanding } from './HumanKegelStanding';
import { HumanKnack } from './HumanKnack';
import { HumanKneeToChest } from './HumanKneeToChest';
import { HumanObliquePress } from './HumanObliquePress';
import { HumanPelvicTilt } from './HumanPelvicTilt';
import { HumanTaMarch } from './HumanTaMarch';
import { HumanTrunkRotation } from './HumanTrunkRotation';
import s from './kegel.module.css';

// under a drawn person, one line on what the smile bar is
export const CAPTION: Record<NonNullable<Resource['figure']>, string> = {
  'human-ball-squeeze': 'The ball flattens a little as you squeeze. Your pelvic floor lifts with it, then both let go.',
  'human-breathing': 'Your pelvic floor drops a little as your belly rises.',
  'human-breathing-360': 'Your pelvic floor drops a little as your ribs widen.',
  'human-bridge': 'Your pelvic floor lifts first. Then your hips rise.',
  'human-bridge-toes-up': 'Your pelvic floor lifts first. Then your hips rise, with your heels down and your toes up.',
  'human-gentle-crunch': 'Your pelvic floor lifts with a light Kegel as your belly draws in and your head comes up a little.',
  'human-heel-slide': 'Your pelvic floor lifts with a light Kegel as your belly turns on. It stays up while the heel slides out and back.',
  'human-kegel-lying': 'Your pelvic floor lifts as you squeeze and drops as you let go.',
  'human-kegel-sitting': 'Your pelvic floor lifts off the seat as you squeeze and drops as you let go.',
  'human-kegel-standing': 'Your pelvic floor lifts as you squeeze, against the most weight, and drops as you let go.',
  'human-knack': 'Your pelvic floor lifts first, stays up through the cough, and drops as you let go.',
  'human-knee-to-chest': 'Your knee comes toward your chest and stays there. Your pelvic floor rests the whole time.',
  'human-oblique-press': 'Your hand and knee press into each other, and the knee barely moves. A light Kegel lifts your pelvic floor with it.',
  'human-pelvic-tilt': 'Your low back flattens as your belly draws in. A light Kegel lifts your pelvic floor with it.',
  'human-ta-march': 'Your pelvic floor lifts with a light Kegel as your belly tightens. Then your foot comes up.',
  'human-trunk-rotation': 'Your knees fall together to 1 side, then to the other. Your pelvic floor rests the whole time.',
};

// each drawn person, by its front matter `figure`
export const FIGURE: Record<NonNullable<Resource['figure']>, typeof HumanBridge> = {
  'human-ball-squeeze': HumanBallSqueeze,
  'human-breathing': HumanBreathing,
  'human-breathing-360': HumanBreathing360,
  'human-bridge': HumanBridge,
  'human-bridge-toes-up': HumanBridgeToesUp,
  'human-gentle-crunch': HumanGentleCrunch,
  'human-heel-slide': HumanHeelSlide,
  'human-kegel-lying': HumanKegelLying,
  'human-kegel-sitting': HumanKegelSitting,
  'human-kegel-standing': HumanKegelStanding,
  'human-knack': HumanKnack,
  'human-knee-to-chest': HumanKneeToChest,
  'human-oblique-press': HumanObliquePress,
  'human-pelvic-tilt': HumanPelvicTilt,
  'human-ta-march': HumanTaMarch,
  'human-trunk-rotation': HumanTrunkRotation,
};

// facts: the count alone, for a page whose drawing is the guided move above it (GuidedMove.tsx)
export function ExerciseFigure({ r, facts }: { r: Resource; facts?: boolean }) {
  const human = !!r.figure && !!r.cue?.length;
  const Fig = FIGURE[r.figure ?? 'human-breathing'];
  return (
    <section className={human ? `${s.fig} ${s.figWide}` : s.fig} aria-labelledby="fig-t">
      {!facts && <div className={s.figArt}>
        {human ? <Fig id={r.slug} phases={r.cue!} /> : <Cat pose={r.cat} width={300} priority />}
        {r.cue?.length ? <CueLoop id={r.slug} phases={r.cue} words={!human} caption={human ? CAPTION[r.figure!] : undefined} /> : null}
      </div>}
      <div className={s.figFacts}>
        <h2 id="fig-t" className={s.k}>The exercise</h2>
        <dl className={s.rows}>
          {r.level && (
            <div><dt>Level</dt><dd>{LEVELS[r.level].label}, {LEVELS[r.level].short}</dd></div>
          )}
          {r.position && (
            <div><dt>Position</dt><dd>{r.position}</dd></div>
          )}
          {(r.counts ?? []).map((c) => (
            <div key={c.label}><dt>{c.label}</dt><dd>{c.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
