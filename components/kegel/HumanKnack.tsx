// The Knack, drawn: the woman of Kegels standing (same line, face, hair, top, leggings, hand on her hip), unchanged.
// The Knack is a squeeze timed before a cough. So the small plum curve inside her pelvis (the brand's smile bar, the
// hammock) lifts first, with a small rose arrow. Then 3 short puffs of a soft cough show in front of her mouth, while
// the curve stays up. She holds 2 more seconds, then lets go and the curve settles. Her body stays still.
//
// One clock: the keyframes are built from the page's cue with CueLoop's timing (a squeeze reaches the top in 0.6 s, a
// let-go settles in 1.2 s), in the same server render, so the curve, the puffs, the words and the bar under her move
// together. Transform and opacity only, with a non-scaling stroke so the pen stays even. Under reduced motion nothing
// moves: the curve holds the top of the squeeze, with a faint dashed curve where it rests, the arrow and the puffs
// show, and the words stand in a column to her right, in the order of the rep.
// Everything but the puffs is HumanKegelStanding.tsx, unchanged.
import type { CuePhase } from '@/lib/resources';

const INK = '#4A2433'; // plumDeep, the cat's line
const TOP = '#F9D5DB'; // roseTint
const PLUM = '#EADBE2'; // plumTint
const HAIR = '#7C2D4B'; // plum, a few strands in her hair, and the curve in her pelvis
const WHITE = '#FFFFFF';

// the drawing's units: 354 wide (x 4 to 358), as the other women; taller, since she stands (y -8 to 306).
const W = 354;
const PEN = 1.6;
const ARC = 2.4;
// the curve in her pelvis: its ends at y 166, its middle near y 169.4. It rises 6 units and flattens on a squeeze
const MID = { x: 133, y: 168 };
const LEVEL = { rest: 'translateY(0) scaleY(1)', up: 'translateY(-6px) scaleY(.4)', down: 'translateY(2px) scaleY(1.25)' } as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

// the phase of the cough (or the sneeze, the laugh): the puffs show for it
const TRIGGER = /cough|sneeze|laugh/i;

function css(cls: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => r2((sec / T) * 100);
  const fade = Math.min(0.25, T / 60);
  let prev = phases[phases.length - 1].to;
  let at = 0;
  const arc = [`0%{transform:${LEVEL[prev]}}`];
  const arrow = ['0%{opacity:0}'];
  const puff = ['0%{opacity:0}'];
  const words = phases.map(() => [] as string[]);
  phases.forEach((p, i) => {
    // CueLoop's move times: a squeeze is quick, a let-go settles slower, a breath takes the whole phase
    const move = p.to === 'up' ? Math.min(0.6, p.s) : prev === 'up' ? Math.min(1.2, p.s) : p.s * 0.9;
    if (p.to !== prev) arc.push(`${pc(at)}%{transform:${LEVEL[prev]}}`, `${pc(at + move)}%{transform:${LEVEL[p.to]}}`);
    const a = at, b = at + p.s;
    words[i].push(i === 0 ? '0%{opacity:1}' : `0%,${pc(a)}%{opacity:0}`, `${pc(i === 0 ? 0 : a + fade)}%,${pc(b - fade)}%{opacity:1}`, i === phases.length - 1 ? '100%{opacity:1}' : `${pc(b)}%,100%{opacity:0}`);
    // the arrow: in with the lift, on while the lift holds through the cough, gone before the let-go
    if (p.to === 'up' && prev !== 'up') arrow.push(`${pc(a)}%{opacity:0;transform:translateY(1.5px)}`, `${pc(a + Math.min(0.6, p.s / 2))}%{opacity:1;transform:translateY(0)}`);
    if (p.to !== 'up' && prev === 'up') arrow.push(`${pc(a - fade * 2)}%{opacity:1;transform:translateY(-1px)}`, `${pc(a)}%{opacity:0;transform:translateY(-1px)}`);
    // the puffs: out with the cough, drifting a little away from her mouth, gone at its end
    if (TRIGGER.test(p.word)) puff.push(`${pc(a)}%{opacity:0;transform:translateX(-1.5px)}`, `${pc(a + Math.min(0.25, p.s / 4))}%{opacity:1;transform:translateX(0)}`, `${pc(b - fade)}%{opacity:1;transform:translateX(2px)}`, `${pc(b)}%{opacity:0;transform:translateX(2.5px)}`);
    prev = p.to;
    at = b;
  });
  arc.push(`100%{transform:${LEVEL[prev]}}`);
  arrow.push('100%{opacity:0}');
  puff.push('100%{opacity:0}');
  // still: the words in a column to her right, 26 units apart, in the order of the rep
  const n = phases.length;
  const still = [
    `.${cls}{container-type:inline-size;width:100%}`,
    `.${cls} svg{display:block;width:100%;height:auto;overflow:visible}`,
    `.${cls} .kn-arc{transform-box:view-box;transform-origin:${MID.x}px ${MID.y}px}`,
    `.${cls} .kn-arc .kn-pen{stroke-width:${r2((ARC / W) * 100)}cqw}`,
    `.${cls} .kn-arc .kn-pass{stroke-width:${r2((0.9 / W) * 100)}cqw}`,
    `.${cls} .kn-arrow,.${cls} .kn-puff{transform-box:view-box}`,
    `.${cls} text{font-family:var(--hand);font-weight:700;font-size:21px;fill:${INK}}`,
    `.${cls} text tspan{fill:var(--rose-ink)}`,
    // still: the top of the squeeze (the curve up, the arrow, the puffs), a faint curve where it rests, the words in a column
    `.${cls} .kn-arc{transform:${LEVEL.up}}`,
    ...phases.map((_, i) => `.${cls} [data-w="${i}"]{transform:translateY(${r2((i - (n - 1) / 2) * 26)}px)}`),
  ];
  const moving = [
    `.${cls} [data-w]{transform:none;opacity:0}`,
    `.${cls} .kn-arrow,.${cls} .kn-ghost,.${cls} .kn-puff{opacity:0}`,
    `@keyframes ${cls}-a{${arc.join('')}}`,
    `@keyframes ${cls}-r{${arrow.join('')}}`,
    `@keyframes ${cls}-p{${puff.join('')}}`,
    ...words.map((w, i) => `@keyframes ${cls}-w${i}{${w.join('')}}`),
    `.${cls} .kn-arc{animation:${cls}-a ${T}s cubic-bezier(.22,1,.36,1) infinite}`,
    `.${cls} .kn-arrow{animation:${cls}-r ${T}s ease-out infinite}`,
    `.${cls} .kn-puff{animation:${cls}-p ${T}s ease-out infinite}`,
    ...words.map((_, i) => `.${cls} [data-w="${i}"]{animation:${cls}-w${i} ${T}s linear infinite}`),
  ];
  return `${still.join('')}@media (prefers-reduced-motion:no-preference){${moving.join('')}}`;
}

export function HumanKnack({ id, phases }: { id: string; phases: CuePhase[] }) {
  const cls = `kn-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const sec = (n: number) => `${n} ${n === 1 ? 'second' : 'seconds'}`;
  // one short sentence per phase, in the order of the cue
  const said = phases.map((p, i) => {
    const w = p.word.toLowerCase();
    if (TRIGGER.test(w)) return `She gives a soft ${w} for ${sec(p.s)}, and the curve stays up.`;
    if (p.to === 'up' && (i === 0 || phases[i - 1].to !== 'up')) return `She lifts for ${sec(p.s)}: a small curve inside her pelvis rises.`;
    if (p.to === 'up') return `She holds it for ${sec(p.s)}.`;
    return `She lets go for ${sec(p.s)}: the curve drops back.`;
  });
  const label = `A woman stands tall, feet hip-width apart, knees soft, a hand on her hip. ${said.join(' ')} Her body stays still. On repeat.`;
  const line = { fill: 'none', stroke: INK, strokeWidth: PEN, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const fine = { ...line, strokeWidth: 1.15 };
  const off = 'translate(1.5 1.5)'; // the fills sit a little off their line
  return (
    <div className={cls}>
      <style dangerouslySetInnerHTML={{ __html: css(cls, phases) }} />
      <svg viewBox={`4 -8 ${W} 314`} role="img" aria-label={label}>
        {/* the words: one per phase, in the same place, to her right; still, side by side */}
        <g aria-hidden="true">
          {phases.map((p, i) => (
            <text key={i} data-w={i} x="272" y="104" textAnchor="middle">
              {p.word} <tspan>{p.s}</tspan>
            </text>
          ))}
        </g>

        {/* the floor line, with a second pass of the pen */}
        <path {...line} d="M12 300.4C80 299.6 160 300.8 240 300C290 299.6 330 300.4 352 300.2" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M40 301.8C110 301.2 200 302 320 301.4" />

        {/* her hair: over the top and the back of her head, falling behind her neck to her shoulders */}
        <path transform={off} fill={PLUM} d="M153.8 2.6C146 -3.6 134.4 -3.2 128.2 3.8C122.4 10.6 120.2 21.6 121 33.6C121.6 44 120.2 53.6 117.8 61.8C121.8 66 127.6 66.4 131.8 62.4C132 52 133 41.6 134.4 32.4C136.4 24.4 140.4 16.4 146 10.4C148.8 7.2 151.2 4.8 153.8 2.6Z" />
        <path {...line} d="M153.8 2.4C146 -3.6 134.4 -3.2 128.2 3.8C122.4 10.6 120.2 21.6 121 33.6C121.6 44 120.2 53.6 117.6 62" />
        <path {...fine} d="M117.8 62.2C121.8 66 127.6 66.4 131.6 62.6" />
        <path {...fine} stroke={HAIR} strokeWidth={0.9} d="M140.4 0.6C132.4 4.8 127.4 13.4 126.4 24.4M134.8 4.4C128.4 11 125.2 21 125.2 33.8M127.6 36.4C127.2 45 125.6 53 123 60.4M131.4 28.4C130.4 38 129.4 48 128.6 58.6" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M150.6 0.8C143.6 -2.8 134.6 -1.6 129.4 4.4C124.6 10.2 122.4 19.6 122.8 30.4" />

        {/* the leg in leggings: the buttock, the back of the thigh, the soft knee, the calf; the front of the hip, the thigh,
            the knee a little forward of the line from hip to ankle, the shin */}
        <path fill={WHITE} d="M112.2 140C108.6 150 107.4 162 110.6 172C111.8 176 113 178.4 114.6 180C116.4 196 118.6 212 121 226C121.4 228 121.4 229.4 121.4 230C118.2 244 118.8 262 124.4 276C125.8 280 127 284 128 288.2L143.8 288.2C145.8 270 148.6 250 150.6 236C151.6 233 151.8 229 150.8 226C149.4 214 150 198 151.6 182C153.2 166 153.6 150 152.4 137.2C140 137.4 124 138.4 112.2 140Z" />
        <path transform={off} fill={PLUM} d="M112.2 140C108.6 150 107.4 162 110.6 172C111.8 176 113 178.4 114.6 180C116.4 196 118.6 212 121 226C121.4 228 121.4 229.4 121.4 230C118.2 244 118.8 262 124.4 276C125.8 280 127 284 128 286.6L142.4 286.6C144.4 270 147.2 250 149.2 236C150.2 233 150.4 229 149.4 226C148 214 148.6 198 150.2 182C151.8 166 152.2 150 151 138.6C140 138.6 124 139.4 112.2 140Z" />
        <path {...line} d="M112.2 140C108.6 150 107.4 162 110.6 172C111.8 176 113 178.4 114.6 180C116.4 196 118.6 212 121 226C121.4 228 121.4 229.4 121.4 230C118.2 244 118.8 262 124.4 276C125.8 280 127 284 128 288.2" />
        <path {...line} d="M152.4 137.2C153.6 150 153.2 166 151.6 182C150 198 149.4 214 150.8 226C151.8 229 151.6 233 150.6 236C148.6 250 145.8 270 143.8 288.2" />
        {/* the fold under the buttock, the back of the knee, the kneecap, the ankle cuff; the pen's second pass on the thigh */}
        <path {...fine} d="M110.8 172.6C112.6 176.2 115.4 178.4 118.6 179.4M121.8 231.2C124.2 232.4 127 232.6 129.6 232M146.6 224.4C148.6 226.6 149 230.2 147.6 233M127.8 288.4C133 289.6 138.6 289.6 144 288.4" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M149.8 188C149 200 148.8 212 149.6 222" />

        {/* her bare foot, flat on the floor: the foot of Kegels sitting, moved under the ankle. The heel, the arch, the toes */}
        <g transform="translate(-93.4 58)">
          <path fill={WHITE} d="M220.2 230.4C219.2 234.4 218.6 238.8 220.4 241.8L262.6 242C266.4 241.6 266.4 238.4 263.2 237.4C254.4 234.8 245.4 232.8 237.2 230.4Z" />
          <path {...line} d="M220.2 230.6C219.2 234.4 218.6 238.8 220.4 241.8L262.6 242C266.4 241.6 266.4 238.4 263.2 237.4C254.4 234.8 245.4 232.8 237.2 230.6" />
          <path {...fine} d="M228.8 236.4C230.2 235.4 232 235.4 233.2 236.2M255.6 236.6C256.4 237.8 256.6 239.2 256.2 240.6M259.6 237.6C260.2 238.6 260.4 239.8 260 240.8" />
        </g>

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

        {/* the curve inside her pelvis: the hammock. Lifts on the squeeze, settles on the let-go */}
        <path className="kn-ghost" {...fine} stroke={HAIR} opacity={0.5} strokeDasharray="2.2 2" d="M121.4 166C126.8 169.2 139.2 169.8 144.6 166" />
        <g className="kn-arc">
          <path className="kn-pen" fill="none" stroke={HAIR} strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M121.4 166C126.8 169.2 139.2 169.8 144.6 166" />
          <path className="kn-pass" fill="none" stroke={HAIR} strokeLinecap="round" opacity={0.55} vectorEffect="non-scaling-stroke" d="M125.4 168.2C130 169.4 136 169.6 140.6 168.4" />
        </g>

        {/* the near upper arm in a short sleeve: the sitting one, turned 30 degrees around the shoulder, so the elbow points
            back. Its elbow is a round cap on the elbow's centre (114.25, 117.14) */}
        <g transform="rotate(30 135 76)">
          <path fill={WHITE} d="M126 68.4C125.4 86 126.8 104 129.6 122A8 8 0 0 0 145.6 122C145.4 106 144.8 88 144.2 70.2Z" />
          <path transform={off} fill={TOP} d="M126 68.4C125.6 76 125.6 84 125.8 92C132 93.4 139 94 145.2 93.6C145 86 144.6 78 144.2 70.2C138 68.4 131.6 68 126 68.4Z" />
          <path {...line} d="M126 68.6C125.4 86 126.8 104 129.6 122A8 8 0 0 0 145.6 122C145.4 106 144.8 88 144.2 70.4" />
          <path {...fine} d="M125.8 92.2C132 93.6 139 94.2 145.2 93.8" />
        </g>

        {/* the forearm, from the elbow forward and down to her hip, a round cap on the same elbow centre */}
        <path fill={WHITE} d="M119.63 111.22C127.1 116.3 132.8 125.2 138.77 131.86L131.23 140.14C123.5 135.1 115.5 130.3 108.87 123.06A8 8 0 0 1 119.63 111.22Z" />
        <path {...line} d="M108.87 123.06A8 8 0 0 1 119.63 111.22C127.1 116.3 132.8 125.2 138.77 131.86" />
        <path {...line} d="M108.87 123.06C115.5 130.3 123.5 135.1 131.23 140.14" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M121.4 114.8C127.6 119.2 133 125.4 137.4 130.4" />

        {/* her hand on her hip: the thumb behind, along her waist; the back of the hand; the fingers on the front of the hip */}
        <path fill={WHITE} d="M133.2 138C129.8 138.6 126.6 139.4 124 139.6C122.4 139.8 122.2 141.8 123.8 142.2C127 143 130.6 143.2 134 143.4Z" />
        <path {...line} d="M133.2 138C129.8 138.6 126.6 139.4 124 139.6C122.4 139.8 122.2 141.8 123.8 142.2C127 143 130.6 143.2 134 143.4" />
        <path fill={WHITE} d="M138.77 131.86C143.4 134.2 148 137.2 151.6 141C153.2 142.8 153 145.4 151 146C146.4 146.8 141.4 146.6 137 145.6C134 144.8 131.8 142.8 131.23 140.14Z" />
        <path {...line} d="M138.77 131.86C143.4 134.2 148 137.2 151.6 141C153.2 142.8 153 145.4 151 146C146.4 146.8 141.4 146.6 137 145.6C134 144.8 131.8 142.8 131.23 140.14" />
        <path {...fine} d="M144.6 139.6C146.6 141.2 148 143 148.8 145.6M140.8 140.4C142.6 142 143.8 143.8 144.4 146" />

        {/* the cough: 3 short puffs in front of her mouth, fanning out, while the curve stays up */}
        <g className="kn-puff" aria-hidden="true">
          <path {...fine} d="M166.6 25.2C168.8 24 171 22.8 173.4 21.2" />
          <path {...fine} d="M167.4 29.6C170.2 29.4 173 29.6 176 30" />
          <path {...fine} d="M166.6 34C168.8 35.4 171 36.8 173.2 38.6" />
        </g>

        {/* the arrow: the lift */}
        <g className="kn-arrow" aria-hidden="true">
          <path {...line} stroke="var(--rose-ink)" strokeWidth={1.4} d="M137.8 162C137 160.2 137 158.2 138 156.4" />
          <path {...line} stroke="var(--rose-ink)" strokeWidth={1.4} d="M135.2 159C136.2 157.8 137 157 138.2 156.2C139.2 157 140.2 158 141 159.2" />
        </g>
      </svg>
    </div>
  );
}
