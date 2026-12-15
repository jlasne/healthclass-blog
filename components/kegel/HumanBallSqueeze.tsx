// Ball squeeze, drawn: the woman of Kegels sitting, unchanged (same chair, line, face, hair, hand on her thigh), with a
// soft ball between her knees. Seen from the side, the ball sits behind her near knee: it shows above the thigh, just past
// her fingertips, and a little in front of the knee. On the squeeze it flattens a little (a squash: wider, lower, the
// ball only; the press itself is toward us and does not show), and the small plum curve inside her pelvis (the hammock)
// lifts with it, with the rose arrow. Both settle on the let-go. Her body stays still.
//
// One clock: the keyframes are built from the page's cue with CueLoop's timing (a squeeze reaches the top in 0.6 s, a
// let-go settles in 1.2 s), in the same server render, so the ball, the curve, the words and the bar under her move
// together. Transform and opacity only, with non-scaling strokes so the pen stays even. Under reduced motion nothing
// moves: the ball and the curve hold the top of the squeeze, each with a faint dashed line where it rests, and the words
// stand in a column to her right, in the order of the rep (3 phases, as in HumanKnack.tsx).
// The head group is the one from HumanKegelLying.tsx, turned as a group (never redrawn).
import type { CuePhase } from '@/lib/resources';

const INK = '#4A2433'; // plumDeep, the cat's line
const SKY = '#DCEAF6'; // skySoft, the ball
const TOP = '#F9D5DB'; // roseTint
const PLUM = '#EADBE2'; // plumTint
const HAIR = '#7C2D4B'; // plum, a few strands in her hair, the curve in her pelvis, and the ball's line
const WHITE = '#FFFFFF';

// the drawing's units: 354 wide (x 4 to 358), as the other women; taller, since she sits upright (y -8 to 248).
const W = 354;
const PEN = 1.6;
const ARC = 2.4;
// the curve in her pelvis: its ends at y 158, its middle near y 161.4. It rises 6 units and flattens on a squeeze
const MID = { x: 133, y: 160 };
const LEVEL = { rest: 'translateY(0) scaleY(1)', up: 'translateY(-6px) scaleY(.4)', down: 'translateY(2px) scaleY(1.25)' } as const;
// the ball: centred at the inside of her knee, radius 16. On a squeeze it squashes 8% around its centre
const BALL = { x: 222, y: 152, r: 16 };
const SQUASH = { rest: 'scale(1,1)', up: 'scale(1.08,.92)', down: 'scale(1,1)' } as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

function css(cls: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => r2((sec / T) * 100);
  const fade = Math.min(0.25, T / 60);
  let prev = phases[phases.length - 1].to;
  let at = 0;
  const arc = [`0%{transform:${LEVEL[prev]}}`];
  const ball = [`0%{transform:${SQUASH[prev]}}`];
  const arrow = ['0%{opacity:0}'];
  const words = phases.map(() => [] as string[]);
  phases.forEach((p, i) => {
    // CueLoop's move times: a squeeze is quick, a let-go settles slower, a breath takes the whole phase
    const move = p.to === 'up' ? Math.min(0.6, p.s) : prev === 'up' ? Math.min(1.2, p.s) : p.s * 0.9;
    if (p.to !== prev) {
      arc.push(`${pc(at)}%{transform:${LEVEL[prev]}}`, `${pc(at + move)}%{transform:${LEVEL[p.to]}}`);
      ball.push(`${pc(at)}%{transform:${SQUASH[prev]}}`, `${pc(at + move)}%{transform:${SQUASH[p.to]}}`);
    }
    const a = at, b = at + p.s;
    words[i].push(i === 0 ? '0%{opacity:1}' : `0%,${pc(a)}%{opacity:0}`, `${pc(i === 0 ? 0 : a + fade)}%,${pc(b - fade)}%{opacity:1}`, i === phases.length - 1 ? '100%{opacity:1}' : `${pc(b)}%,100%{opacity:0}`);
    // the arrow: in with the lift, gone before the let-go
    if (p.to === 'up') arrow.push(`${pc(a)}%{opacity:0;transform:translateY(1.5px)}`, `${pc(a + Math.min(0.6, p.s / 3))}%{opacity:1;transform:translateY(0)}`, `${pc(b - fade * 2)}%{opacity:1;transform:translateY(-1px)}`, `${pc(b)}%{opacity:0;transform:translateY(-1px)}`);
    prev = p.to;
    at = b;
  });
  arc.push(`100%{transform:${LEVEL[prev]}}`);
  ball.push(`100%{transform:${SQUASH[prev]}}`);
  arrow.push('100%{opacity:0}');
  // the words in a column in the still frame, 26 units apart, in the order of the rep
  const n = phases.length;
  const still = [
    `.${cls}{container-type:inline-size;width:100%}`,
    `.${cls} svg{display:block;width:100%;height:auto;overflow:visible}`,
    `.${cls} .bq-arc{transform-box:view-box;transform-origin:${MID.x}px ${MID.y}px}`,
    `.${cls} .bq-arc .bq-pen{stroke-width:${r2((ARC / W) * 100)}cqw}`,
    `.${cls} .bq-arc .bq-pass{stroke-width:${r2((0.9 / W) * 100)}cqw}`,
    `.${cls} .bq-arrow{transform-box:view-box}`,
    `.${cls} .bq-ball{transform-box:view-box;transform-origin:${BALL.x}px ${BALL.y}px}`,
    `.${cls} .bq-ball .bq-bpen{stroke-width:${r2((PEN / W) * 100)}cqw}`,
    `.${cls} text{font-family:var(--hand);font-weight:700;font-size:21px;fill:${INK}}`,
    `.${cls} text tspan{fill:var(--rose-ink)}`,
    // still: the top of the squeeze (the ball flat, the curve up, the arrow), a faint line where each rests, the words in a column
    `.${cls} .bq-arc{transform:${LEVEL.up}}`,
    `.${cls} .bq-ball{transform:${SQUASH.up}}`,
    ...phases.map((_, i) => `.${cls} [data-w="${i}"]{transform:translateY(${r2((i - (n - 1) / 2) * 26)}px)}`),
  ];
  const moving = [
    `.${cls} [data-w]{transform:none;opacity:0}`,
    `.${cls} .bq-arrow,.${cls} .bq-ghost{opacity:0}`,
    `@keyframes ${cls}-a{${arc.join('')}}`,
    `@keyframes ${cls}-b{${ball.join('')}}`,
    `@keyframes ${cls}-r{${arrow.join('')}}`,
    ...words.map((w, i) => `@keyframes ${cls}-w${i}{${w.join('')}}`),
    `.${cls} .bq-arc{animation:${cls}-a ${T}s cubic-bezier(.22,1,.36,1) infinite}`,
    `.${cls} .bq-ball{animation:${cls}-b ${T}s cubic-bezier(.22,1,.36,1) infinite}`,
    `.${cls} .bq-arrow{animation:${cls}-r ${T}s ease-out infinite}`,
    ...words.map((_, i) => `.${cls} [data-w="${i}"]{animation:${cls}-w${i} ${T}s linear infinite}`),
  ];
  return `${still.join('')}@media (prefers-reduced-motion:no-preference){${moving.join('')}}`;
}

export function HumanBallSqueeze({ id, phases }: { id: string; phases: CuePhase[] }) {
  const cls = `bq-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const sec = (n: number) => `${n} ${n === 1 ? 'second' : 'seconds'}`;
  // each phase in the order of the rep: a squeeze, the let-go after it, any other phase by its word (a breath in)
  const said = phases.map((p, i) => {
    const before = phases[(i + phases.length - 1) % phases.length].to;
    if (p.to === 'up') return `She squeezes the ball for ${sec(p.s)} as she breathes out: it flattens a little, and a small curve inside her pelvis lifts.`;
    if (before === 'up') return `She lets go for ${sec(p.s)}: both settle back.`;
    return `${p.word} for ${sec(p.s)}.`;
  });
  const label = `A woman sits tall on a firm chair, feet flat on the floor, a soft ball between her knees and a hand on her thigh. ${said.join(' ')} Her body stays still. On repeat.`;
  const line = { fill: 'none', stroke: INK, strokeWidth: PEN, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const fine = { ...line, strokeWidth: 1.15 };
  const off = 'translate(1.5 1.5)'; // the fills sit a little off their line
  return (
    <div className={cls}>
      <style dangerouslySetInnerHTML={{ __html: css(cls, phases) }} />
      <svg viewBox={`4 -8 ${W} 256`} role="img" aria-label={label}>
        {/* the words: one per phase, in the same place, to her right; still, in a column */}
        <g aria-hidden="true">
          {phases.map((p, i) => (
            <text key={i} data-w={i} x="272" y="66" textAnchor="middle">
              {p.word} <tspan>{p.s}</tspan>
            </text>
          ))}
        </g>

        {/* the floor line, with a second pass of the pen */}
        <path {...line} d="M12 242.4C80 241.6 160 242.8 240 242C290 241.6 330 242.4 352 242.2" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M40 243.8C110 243.2 200 244 320 243.4" />

        {/* the chair: a plain back, the seat, 2 legs and a rail, in plum line and plum tint */}
        <path transform={off} fill={PLUM} d="M91.6 98.4C92.6 95.6 99 95.2 100.8 97.8L104.2 165.6L94.4 165.8Z" />
        <path {...line} d="M94.4 165.8L91.6 98.4C92.6 95.6 99 95.2 100.8 97.8L104.2 165.6" />
        <path transform={off} fill={PLUM} d="M94 165.8C130 165.2 170 165.8 200.6 165.4C203 165.6 203.2 172.4 200.8 172.8C170 173.2 130 172.8 95.4 173.2C92.8 173 92.4 166.2 94 165.8Z" />
        <path {...line} d="M94 165.8C130 165.2 170 165.8 200.6 165.4C203 165.6 203.2 172.4 200.8 172.8C170 173.2 130 172.8 95.4 173.2C92.8 173 92.4 166.2 94 165.8" />
        <path {...line} d="M99.6 173.4C98.8 196 98 220 97.2 241.4M194.4 173C195 196 195.6 220 196.2 241.6" />
        <path {...fine} d="M98.6 214.2C130 213.6 165 214.4 195.4 213.8" />

        {/* her hair: over the top and the back of her head, falling behind her neck to her shoulders */}
        <path transform={off} fill={PLUM} d="M153.8 2.6C146 -3.6 134.4 -3.2 128.2 3.8C122.4 10.6 120.2 21.6 121 33.6C121.6 44 120.2 53.6 117.8 61.8C121.8 66 127.6 66.4 131.8 62.4C132 52 133 41.6 134.4 32.4C136.4 24.4 140.4 16.4 146 10.4C148.8 7.2 151.2 4.8 153.8 2.6Z" />
        <path {...line} d="M153.8 2.4C146 -3.6 134.4 -3.2 128.2 3.8C122.4 10.6 120.2 21.6 121 33.6C121.6 44 120.2 53.6 117.6 62" />
        <path {...fine} d="M117.8 62.2C121.8 66 127.6 66.4 131.6 62.6" />
        <path {...fine} stroke={HAIR} strokeWidth={0.9} d="M140.4 0.6C132.4 4.8 127.4 13.4 126.4 24.4M134.8 4.4C128.4 11 125.2 21 125.2 33.8M127.6 36.4C127.2 45 125.6 53 123 60.4M131.4 28.4C130.4 38 129.4 48 128.6 58.6" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M150.6 0.8C143.6 -2.8 134.6 -1.6 129.4 4.4C124.6 10.2 122.4 19.6 122.8 30.4" />

        {/* the ball between her knees, behind the near leg: it shows above the thigh and a little in front of the knee.
            The faint dashed circle is where it rests (the still frame); the ball squashes on the squeeze */}
        <circle className="bq-ghost" {...fine} stroke={HAIR} opacity={0.45} strokeDasharray="2.4 2.2" cx={BALL.x} cy={BALL.y} r={BALL.r} />
        <g className="bq-ball">
          <circle transform={off} fill={SKY} cx={BALL.x} cy={BALL.y} r={BALL.r} />
          <circle className="bq-bpen" fill="none" stroke={HAIR} vectorEffect="non-scaling-stroke" cx={BALL.x} cy={BALL.y} r={BALL.r} />
          <path {...fine} stroke={HAIR} strokeWidth={0.9} opacity={0.55} d="M211.6 143.2C213.4 140.4 216.4 138.4 219.8 137.8M230.2 139.4C233.6 141.6 236 144.8 237.2 148.6" />
        </g>

        {/* the leg in leggings: the hip and the buttock on the seat, the thigh along it, the knee, the shin down */}
        <path fill={WHITE} d="M112 140C110 148 110.4 158 114 165.4L196 165.4C204 165.4 210 165.6 214 166.4C211.4 184 213.6 206 220 230L237 230C236.6 206 237 184 234.6 164C234 152 228 146 220 145.4C196 145.6 170 146 152.4 145.2C151.8 142.4 152 139.6 152.4 137Z" />
        <path transform={off} fill={PLUM} d="M112 140C110 148 110.4 158 114 164.4L196 164.4C204 164.4 210 164.6 213.4 165.4C211 184 213 206 219 228.6L235.4 228.6C235 206 235.4 184 233.2 164C232.6 153 227 147.4 220 146.8C196 147 170 147.4 152.4 146.6C151.8 143.4 151.8 140.4 152.2 138Z" />
        {/* the buttock down to the seat; the thigh top from the hip crease to the knee; the knee and the shin; the calf */}
        <path {...line} d="M112.2 140C110 148 110.4 158 114 165.4" />
        <path {...line} d="M152.4 145.2C170 146 196 145.6 220 145.4C228 146 234 152 234.6 164C237 184 236.6 206 237 230" />
        <path {...line} d="M196 165.4C204 165.4 210 165.6 214 166.4C211.4 184 213.6 206 220 230" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M158 147.6C178 148.2 200 147.8 220 147.6" />
        {/* the back of the knee, the ankle cuff */}
        <path {...fine} d="M214.2 166.6C217.4 168.6 221 169.4 224.6 169M219.8 230.2C225.4 231.4 231.2 231.4 237.2 230.2" />

        {/* her bare foot, flat on the floor: the heel, the arch, the toes */}
        <path fill={WHITE} d="M220.2 230.4C219.2 234.4 218.6 238.8 220.4 241.8L262.6 242C266.4 241.6 266.4 238.4 263.2 237.4C254.4 234.8 245.4 232.8 237.2 230.4Z" />
        <path {...line} d="M220.2 230.6C219.2 234.4 218.6 238.8 220.4 241.8L262.6 242C266.4 241.6 266.4 238.4 263.2 237.4C254.4 234.8 245.4 232.8 237.2 230.6" />
        <path {...fine} d="M228.8 236.4C230.2 235.4 232 235.4 233.2 236.2M255.6 236.6C256.4 237.8 256.6 239.2 256.2 240.6M259.6 237.6C260.2 238.6 260.4 239.8 260 240.8" />

        {/* her body: white, then her top in rose tint, the neckline to the hem at her waist */}
        <path fill={WHITE} d="M112 140C109.6 122 110.6 100 116 82C118.6 74 122.6 66 128.6 61.4L131 58.4L148 58.6L148.4 60.4C150 66 154 72 158 78C162 84 163 90 159 95C155 99 152 104 152 112C152 120 154 128 152.4 137Z" />
        <path transform={off} fill={TOP} d="M112 140C109.6 122 110.6 100 116 82C118.6 74 122.6 66 128.6 61.4C132.4 63 136.4 64 140 64C143 64 145.6 63 148 61.2C150 66 154 72 158 78C162 84 163 90 159 95C155 99 152 104 152 112C152 120 154 128 152.4 137C140 137.4 124 138.4 112 140Z" />
        {/* the back, from her waist up to her neck; the front: the chest, the soft dip under it, the belly */}
        <path {...line} d="M112.2 140C109.6 122 110.6 100 116 82C118.6 74 122.6 66 128.4 61.6" />
        <path {...line} d="M148.2 60.6C150 66 154 72 158 78C162 84 163 90 159 95C155 99 152 104 152 112C152 120 154 128 152.4 137.2" />
        {/* the hem of her top at her waist, the neckline */}
        <path {...fine} d="M112.4 139.8C124 138.2 140 137.2 152.4 137.2M129 61.8C132.4 63.4 136.4 64.2 140 64.2C143 64.2 145.6 63.2 148 61.4" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M113.4 128C112.2 112 113.4 96 117.8 84" />

        {/* her neck: the nape and the throat */}
        <path fill={WHITE} d="M131 58.6C132.4 48 133.4 39 134.6 31L142 26L150.2 38.4C149.4 45 148.6 52 148.6 59.4Z" />
        <path {...line} d="M134.6 31.4C133.4 40 132.4 49 131.2 58.4" />
        <path {...line} d="M149.6 40.4C149 46 148.4 52 148.4 59.2" />

        {/* her head: the head of Kegels lying down, turned as a group so she faces right */}
        <g transform="translate(95 -75) rotate(90 51 95)">
          <g transform="rotate(6 33.4 87.4)">
            <path fill={WHITE} d="M33.4 87.4C36.2 84.4 40 82.6 44 82.2C45.8 82 47 82.6 48 83C49.8 81.6 51.4 79.4 52.8 77.6C53.8 76.4 55.6 76.4 56 77.8C56.4 79.2 56 80.2 57 80.6C58.2 80.8 59 80.4 59.8 81C60.6 81.6 61.6 81.4 62.2 82.2C62.6 83.2 63.4 83.8 64.8 83.6C67.6 83.2 70.2 84.8 70.4 87.6L70 98L56 110C50 112 46 111 42 108C40.6 106 40.4 104 40.6 101.8C38.6 96.4 36 92 33.4 87.4Z" />
            <path {...line} d="M33.4 87.4C36.2 84.4 40 82.6 44 82.2C45.8 82 47 82.6 48 83C49.8 81.6 51.4 79.4 52.8 77.6C53.8 76.4 55.6 76.4 56 77.8C56.4 79.2 56 80.2 57 80.6C58.2 80.8 59 80.4 59.8 81C60.6 81.6 61.6 81.4 62.2 82.2C62.6 83.2 63.4 83.8 64.8 83.6C67.6 83.2 70.2 84.8 70.4 87.6" />
            {/* the closed eye and its lashes, the brow, the nostril, the ear, the jaw */}
            <path {...fine} d="M42.6 87.2C44.4 89 47.4 89 49 87.2M43.6 88.6L42.6 90M45.8 89.2L45.4 90.8M41.4 85.2C43.4 84.4 46 84.4 47.6 85.4M54.4 80.2C55 80.6 55.6 80.6 56.2 80.2" />
            <path {...fine} d="M41.6 102.6C41 108.4 46 112.4 50.6 110.6C53 109.6 52.8 106.8 51 106.2M45 105.4C45.2 107.6 47 108.6 48.6 108M55 107.8C59.6 102.4 65 95 68.2 88.6" />
          </g>
        </g>

        {/* the curve inside her pelvis, just above the seat: the hammock. Lifts on the squeeze, settles on the let-go */}
        <path className="bq-ghost" {...fine} stroke={HAIR} opacity={0.5} strokeDasharray="2.2 2" d="M121.4 158C126.8 161.2 139.2 161.8 144.6 158" />
        <g className="bq-arc">
          <path className="bq-pen" fill="none" stroke={HAIR} strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M121.4 158C126.8 161.2 139.2 161.8 144.6 158" />
          <path className="bq-pass" fill="none" stroke={HAIR} strokeLinecap="round" opacity={0.55} vectorEffect="non-scaling-stroke" d="M125.4 160.2C130 161.4 136 161.6 140.6 160.4" />
        </g>

        {/* the near arm: the upper arm in a short sleeve down her side, the elbow, the forearm forward to her thigh */}
        <path fill={WHITE} d="M126 68.4C125 86 127 104 130.2 120.4C130.4 126 134 130.6 138.4 131.6C150 136 165 141 180 144.4L183 133.2C172 128.4 160 122.4 147 118.4C146 104 145 88 144.2 70.2Z" />
        <path transform={off} fill={TOP} d="M126 68.4C125.6 76 125.6 84 125.8 92C132 93.4 139 94 145.2 93.6C145 86 144.6 78 144.2 70.2C138 68.4 131.6 68 126 68.4Z" />
        <path {...line} d="M126 68.6C125 86 127 104 130.2 120.4C130.8 126 134 130.6 138.4 131.6C150 136 165 141 180.4 144.4" />
        <path {...line} d="M144.2 70.4C145 88 146 104 147 118.4C160 122.4 172 128.4 183 133.4" />
        <path {...fine} d="M125.8 92.2C132 93.6 139 94.2 145.2 93.8M141.6 122.6C142.8 125.4 142.4 128 140.6 130" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M150.4 123.4C160 126.4 170 130.6 180 134.8" />

        {/* her hand, resting on her thigh: the back of the hand, the fingers along the thigh toward her knee */}
        <path fill={WHITE} d="M180.6 144.4C182 140 182.4 136 183 133.2C188.4 134.8 194 137 199.4 139.6C203.6 141.6 207.4 143.2 210.6 144.2C212.4 144.8 212.6 145.6 211 145.8L196 145.8C190.8 145.6 185.6 145.2 180.6 144.4Z" />
        <path {...line} d="M183 133.4C188.4 134.8 194 137 199.4 139.6C203.6 141.6 207.4 143.2 210.6 144.2C212.4 144.8 212.6 145.6 211 145.8L196.4 145.8" />
        <path {...fine} d="M182.2 137.4C183.8 138.4 185.6 138.8 187.4 138.6M196 141.2C197.4 142.2 199.2 142.6 200.8 142.2M201.6 143.2C203 144 204.6 144.4 206 144.2" />

        {/* the arrow: the lift */}
        <g className="bq-arrow" aria-hidden="true">
          <path {...line} stroke="var(--rose-ink)" strokeWidth={1.4} d="M137.8 154C137 152.2 137 150.2 138 148.4" />
          <path {...line} stroke="var(--rose-ink)" strokeWidth={1.4} d="M135.2 151C136.2 149.8 137 149 138.2 148.2C139.2 149 140.2 150 141 151.2" />
        </g>
      </svg>
    </div>
  );
}
