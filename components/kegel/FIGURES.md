# The drawn women on the Kegel pages

Every Kegel exercise page (`content/resources/kegel-exercises/`) shows a hand-drawn woman doing the move, in place of
the cat. The founders approved the first one (belly breathing) and asked for the same quality on every page. This file
is how a session draws the next one alone. `content/resources/PLAN.md` ("Drawing the woman") says when.

## The figures

| Id (`figure:`) | File | What moves, and how |
|---|---|---|
| `human-breathing` | `HumanBreathing.tsx` | On her back, knees bent. Soft tissue only: the belly rises by a `scaleY` around the line its 2 ends sit on, the hand on it rides up. Nothing else moves. |
| `human-kegel-lying` | `HumanKegelLying.tsx` | On her back, knees bent, arm by her side. The body is still. A small plum curve in her pelvis (the hammock) lifts and flattens on the squeeze, with a rose arrow. |
| `human-bridge` | `HumanBridge.tsx` | On her back, then a bridge. Whole-body motion by joints: the trunk turns around her upper back, the shin around the ankle, the thigh follows both (2-circle solve for the knee). Plus the hammock, as in lying down. |
| `human-kegel-sitting` | `HumanKegelSitting.tsx` | Sitting tall on a plain chair, side view, facing right, a hand on her thigh, feet flat on a floor line. The body is still; the head group of lying down turned 90 degrees as a group; hair to her shoulders. The hammock just above the seat lifts on the squeeze, as in lying down. |
| `human-kegel-standing` | `HumanKegelStanding.tsx` | Standing tall on a floor line, side view, facing right, knees soft. Head, hair, neck and top of sitting, unchanged. Hand on her hip: the sitting upper arm turned 30 degrees around the shoulder, the forearm from the elbow to the hip (round caps on one centre), fingers on the front of the hip, thumb behind. The body is still; the hammock in her pelvis lifts on the squeeze. |
| `human-knack` | `HumanKnack.tsx` | The standing woman, unchanged. The hammock lifts first, with the arrow; then 3 short puffs of a soft cough show in front of her mouth while it stays up; it settles on the let-go. 4 phases: the still frame stands the words in a column to her right. |
| `human-breathing-360` | `HumanBreathing360.tsx` | On her back, knees bent, as belly breathing. Her near hand on the side of her lower ribs, fingers toward the front, the thumb toward her head; the forearm from the elbow on the mat shows short, since it points away from us. Soft tissue only: the front line, peaking over the lower ribs, rises by a `scaleY` around the line its 2 ends sit on. The hand stays put: the ribs widen toward us under it. |
| `human-ball-squeeze` | `HumanBallSqueeze.tsx` | The sitting woman, unchanged, a soft ball between her knees (sky fill, plum line) drawn behind the near leg: it shows above the thigh, past her fingertips, and a little in front of the knee. The press is toward us, so the ball squashes on the squeeze (`scale(1.08, .92)` around its centre, the ball only) while the hammock lifts with the arrow. 3 phases (breathe in, squeeze, let go): the still frame stands the words in a column, with a dashed circle where the ball rests. |
| `human-pelvic-tilt` | `HumanPelvicTilt.tsx` | On her back, knees bent, as lying down, with the near arm of 360 breathing (elbow on the mat, hand on her lower ribs) so her low back shows. At rest a small gap under her low back; on the tilt it closes (a `scaleY` around the mat top) as the belly draws in (a `scaleY` around y 96) and the hammock lifts and rocks 6 degrees with the pelvis. A rose arrow presses down over the belly. No limb moves. |
| `human-ta-march` | `HumanTaMarch.tsx` | The bridge woman on her back, knees bent, arms long, trunk, head and arms still. The near leg (thigh, shin and foot in one group) turns 3.4 degrees around the hip, so the heel lifts about 1 inch and the knee keeps its bend. The hammock lifts with the arrow. Still frame: the foot up, a dashed outline where the foot rests, both words side by side. |
| `human-heel-slide` | `HumanHeelSlide.tsx` | The march woman on her back, knees bent, trunk, head and arms still. The near leg slides out until straight and back: the thigh turns around the hip, the shin around the knee (2-circle solve, as `knee()` in `HumanBridge.tsx`), the foot around the ankle from flat to toes up, and the ankle rides at the height that keeps the heel on the mat. The far leg stays bent behind (hidden at rest). The view is moved 10 units right (same width) and the mat 8 units right and 3 longer, so the long leg stays on it. Still frame: the leg out, a dashed track on the mat where the heel slid, 3 words side by side. |
| `human-gentle-crunch` | `HumanGentleCrunch.tsx` | The march woman on her back, knees bent, legs and trunk still. The head, its hair and neck turn 10 degrees as a group around the front of her neck, where the throat meets her top, so the chin comes toward her chest and the throat stays joined. The near arm turns 2.5 degrees around the shoulder, so the fingertips lift off the mat toward the knee. Fine lines under the hair and under the arm sit on the mat line at rest and show once they lift. The hammock lifts with the arrow. Still frame: the head up, a dashed outline on the mat where the head rests, both words side by side. |
| `human-oblique-press` | `HumanObliquePress.tsx` | The march woman on her back, knees bent, head, trunk and near arm still. Isometric: nothing moves. Her near leg is the march leg turned 52 degrees as one piece around the hip, so the thigh stands straight up and the shin lies level (hip and knee at 90 degrees); it is clipped inside her belly so its front line meets the belly line at the hip crease. Her far leg, a copy of the march leg, stays bent behind, foot flat. Her far (opposite) arm is the march arm turned 40 degrees around the shoulder, behind her chest and her near thigh, with its underside line added, so the hand meets the front of the lifted knee. On the press a rose arrow along the forearm points into the knee and the hammock lifts. The view is 130 units tall (`viewBox="4 10 354 130"`) for the raised foot. Still frame: the hammock up, the arrow, both words side by side. |
| `human-trunk-rotation` | `HumanTrunkRotation.tsx` | The march woman seen from above, on her back, knees bent, feet on the mat, arms long by her sides, palms down: the knees sway across her body, which a side view shows the same on both sides. The same head group, unchanged: from above it reads as her head turned a little to 1 side. Her trunk, both shoulders, the hips, both arms and both feet are redrawn from above and stay still. Each knee turns around the line from her hip to her foot (60 units high, 35 degrees each side): it moves across by the height times the sine of the turn. Each thigh turns around its hip and each shin around its ankle. A limb that turns toward us looks shorter from above, so each is 2 halves of the same tube, 1 from each joint, that slide over each other: nothing scales. The upper leg is drawn a second time on top while the knees rest on the lower side. No hammock: the pelvic floor rests. The view is 142 units tall (`viewBox="4 24 354 142"`). Still frame: the knees on the first side, faint dashed knees on the other side, the arrow, both words side by side. |
| `human-knee-to-chest` | `HumanKneeToChest.tsx` | The oblique press woman on her back, head, trunk and far leg still, the far foot flat. The near leg is off the mat the whole loop: the thigh turns 18 degrees around the hip toward her chest, the shin and its foot around the knee, more bent as it comes in, and the knee's round end goes further round. The near hand holds the back of the thigh and turns with it. The arm follows the hand by 2 joints (2-circle solve for the elbow, on the mat side): long while the knee is away, the elbow down on the mat once it is in. A rose arrow points from the knee to her chest. No hammock: the pelvic floor rests. The view is 143 units tall (`viewBox="4 -3 354 143"`). Still frame: the knee in, a dashed knee and shin where the hold starts, 3 words side by side. |
| `human-bridge-toes-up` | `HumanBridgeToesUp.tsx` | The bridge woman, unchanged, with the same joints and the same clock. Only the near foot is redrawn: the round heel on the mat, the sole off it, the toes up, still for the whole loop. The shin turns around the same ankle, and its front line stops at the cuff. Still frame: the top of the bridge, the dashed thigh, both lifted words side by side. |

Each is one self-contained file: the drawing, its keyframes built from the page's cue, its reduced-motion still frame
and its description. There is no shared module on purpose: the 3 drawings are approved as they are. Copy, do not import.

## Which one to copy

Every line of "The planned Kegel exercises" in `content/resources/PLAN.md` ends with "figure:", the file to copy for
that page. "Once drawn" names a woman from an earlier line (a sitting or standing woman, the first bird dog): copy her
if she exists by then, else the file after "else". The table below adds what to redraw for the first planned pages.

Start from the closest file, keep everything that does not change (the ink, the head, the face, the hair strands, the
mat, the words, the arrow, the CSS scaffolding) and redraw only what the new position needs.

| Planned page | Copy | What to redraw |
|---|---|---|
| `kegels-sitting`, `kegels-standing`, `the-knack` | `HumanKegelLying.tsx` (still body, moving hammock) | The body upright on a chair or on her feet, seen from the side. The head group turned so she faces right, hair falling to her shoulders (not spread on a mat). Drop the mat for standing on a floor line; a plain chair in plum line and plum tint for sitting. |
| `360-breathing` | `HumanBreathing.tsx` | The ribs and belly widen: a `scaleY` (side view) around the line on her back, as the belly does today. Hands on her lower ribs. |
| `ball-squeeze` | `HumanKegelLying.tsx` | A ball between her knees (sky fill, plum line), squeezed a little on the squeeze (`scaleX` of the ball only). |
| `bridge-with-a-ball` | `HumanBridge.tsx` | The ball rides with the knee: put it in the thigh's group, so it turns with her knee. |
| `clamshell` | `HumanBridge.tsx` (joints) | Side-lying, head on her lower arm. The top knee opens by a rotation around the hip; the feet stay together. |
| `dead-bug` | `HumanBridge.tsx` (joints) | On her back, arms up, knees over hips. One arm turns around the shoulder, the opposite leg around the hip (and knee), then back. |
| `bird-dog` | `HumanBridge.tsx` (joints) | On all fours. One arm reaches forward around the shoulder, the opposite leg back around the hip. Back flat. |
| `plank-on-your-knees` | `HumanBridge.tsx` (joints) | Forearms and knees on the mat. The trunk turns around the knee to lift into a straight line from head to knees. |

## Register a new figure (5 places)

1. The file: `components/kegel/Human<Name>.tsx`, exporting `Human<Name>({ id, phases })`. CSS class prefix: 2 or 3
   letters of its own (`hb-`, `hk-`, `bb-` are taken), so 2 figures never share a rule.
2. `components/kegel/ExerciseFigure.tsx`: the import, an entry in `FIGURE`, and an entry in `CAPTION`. The caption is
   one line on what the smile bar under her does ("Your pelvic floor lifts as you squeeze and drops as you let go.").
3. `lib/resources.ts`: add the id to the `figure?:` union type.
4. The page's front matter: `figure: human-<slug>`. Keep `cat:` too: the cat still shows on the page's cards and its
   share image.
5. Run `npm run check:resources`: it reads the ids in `FIGURE` and `CAPTION` and fails on a `figure:` missing from either.

## The quality checklist

Every line must pass, at every moment of the loop. Look at the shots, not at the code.

**Style: the cat's ink**
- One plum pen line: `stroke` `INK` (plumDeep #4A2433), `strokeWidth` 1.6 for outlines, 1.15 for details, round caps
  and joins. A little uneven: curves drawn by hand, never perfect arcs or straight rules.
- The second pass of the pen, a hair off, on 2 to 4 long lines (0.8 wide, opacity 0.5): the mat, a thigh, a forearm.
- Fills flat and few, each set 1.5 units off its line (`transform="translate(1.5 1.5)"`): skin white, top in rose tint,
  leggings and hair in plum tint, the mat in sky. A few plum strands in the hair (0.9 wide).
- Colors: only the named token constants, with their names in a comment: `INK` plumDeep, `SKY` skySoft, `TOP` roseTint,
  `PLUM` plumTint, `HAIR` plum, `WHITE`, and `var(--rose-ink)` for the arrow and the seconds. Nothing else
  (`brand/tokens.json`; `npm run brand:check`).
- The same face: copy the head group (closed eye, lashes, brow, nostril, lips, ear, jaw) from an existing file. Turn
  it as a group; never redraw it.
- The words above her in `var(--hand)`, 21 px, the seconds in rose ink. The arrow: 2 short rose strokes, in with the
  movement, gone before the let-go.
- The drawing is 354 units wide (`viewBox="4 24 354 116"` or taller if the pose needs it), so she has the same size on
  the page as the other women.

**Anatomy: a real body at every frame**
- Proportions: head about 1/7 of her height, the thigh longer than the shin, the upper arm reaches mid-trunk, the hand
  reaches mid-thigh with the arm long. Measure against `HumanBridge.tsx`.
- Joints stay joined: limbs move only by a rotation around a joint (shoulder, elbow, hip, knee, ankle, the upper back).
  Never stretch or `scale` a limb. Only soft tissue (the belly, the ribs, a ball) may scale.
- 2 parts that meet at a joint end in round caps centred on it, one over the other, so nothing gaps as it turns. When
  2 joints move together (hip and knee), solve the angles from fixed lengths, as `knee()` in `HumanBridge.tsx`, and
  sample every 0.1 s.
- What touches the mat stays on it: head, a planted foot, an elbow. Clip a turning part to the mat top if it could
  dip below it (`clipPath` in `HumanBridge.tsx`).
- Hands and feet read: a palm, a thumb on the right side, toes. Arms reach where they should (a hand on the belly
  touches the belly).

**Movement: one clock with the page**
- Keyframes built in the same server render from the page's `cue` (`phases`), with the same total as `CueLoop.tsx`,
  so the woman, the words and the smile bar move together.
- The order and the seconds come from the cue: a squeeze tops out in 0.6 s, a let-go settles in 1.2 s, a breath moves
  the whole phase (0.9 of it), a big body movement 0.8 of its phase (1.6 s at most), eased.
- Transform and opacity only. `transform-box: view-box` with the joint as origin, or the rotation written out as
  `translate(joint) rotate() translate(-joint)`.
- Under `prefers-reduced-motion: reduce` nothing moves. The still frame shows the top of the movement, a faint dashed
  line where the moving part rests (`strokeDasharray="2.4 2.2"`, opacity 0.45), the arrow, and the words side by side
  without touching (compute the gap from the word length, as `HumanKegelLying.tsx`).

**Words for the reader**
- `role="img"` and an `aria-label` built from the cue: the position, then each phase with its seconds, then "On repeat."
- The label and the caption follow the copy rules: no em or en dashes, sentences under 30 words, plain words, nothing
  the page does not say.

**Our own drawing**
- Never trace or copy a figure from NAFC, another exercise sheet, a photo or another site. Draw from the joints and
  the existing women.

## The screenshot check

With the site built and running (`npx next start -p 3005`):

```
node tests/figure-shots.mjs http://localhost:3005 <slug> <closest existing slug>
```

It pauses every animation at 4 moments of the loop (taken from the cue), shoots the figure at 390 px and 1280 px wide,
adds the reduced-motion still frame, and puts the new figure above the existing one at the same moments in
`tests/screens/figures/<slug>-390.png` and `<slug>-1280.png`.

Open both files with the Read tool and go through the checklist: same line weight, same face and fills as the row
below, joints joined, nothing cut or below the mat, words clear of each other and of her body, the arrow where the
movement is. Fix what fails and run it again. One fix and a new pair of shots is a round.
