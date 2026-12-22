// Lower trunk rotation, drawn: the woman of the march (HumanTaMarch.tsx: same line, face, hair, top, leggings and mat)
// on her back, knees bent, feet on the mat, arms long by her sides, palms down, seen from above. From above, her head
// rests turned a little to 1 side, so it shows the same face in profile. Both knees fall together to 1 side and rest
// there, then sway over to the other side and rest there. Her shoulders, hips and feet stay put.
//
// Why from above: the knees sway across her body, so a side view shows both sides the same. From above, 1 side is up
// on the page and the other is down.
//
// A real body, no stretching. Each knee turns around the line from her hip to her foot: from above it moves across by
// the knee's height times the sine of the turn (60 units high, 35 degrees at most: the gentle range the page asks for).
// Each thigh turns around its hip and each shin around its ankle, so both stay joined to the knee. From above, a thigh
// that turns toward us looks shorter: each limb is drawn as 2 halves of the same tube, 1 from each joint, that slide
// over each other. Nothing is scaled. The thigh's round knee end sits over the shin's, both centred on the knee. The
// leg that ends up on top changes as the knees cross the middle.
//
// One clock: the keyframes are built from the page's cue (the same phases and total as CueLoop), in the same server
// render, so the knees, the words and the smile bar under it move together. Transform and opacity only. In each phase
// the knees sway to its side in 1.6 s (a big body movement, 0.8 of the phase at most), eased and sampled every 0.1 s,
// then rest there. The pelvic floor rests the whole time: this move has no squeeze. Under reduced motion nothing moves:
// the knees rest on the first side, a faint dashed outline where they rest on the other side, the arrow, and both
// words side by side.
import type { CuePhase } from '@/lib/resources';

const INK = '#4A2433'; // plumDeep, the cat's line
const SKY = '#DCEAF6'; // skySoft
const TOP = '#F9D5DB'; // roseTint
const PLUM = '#EADBE2'; // plumTint
const HAIR = '#7C2D4B'; // plum, a few strands in her hair
const WHITE = '#FFFFFF';

const W = 354;
const PEN = 1.6;
type Pt = [number, number];
const Y0 = 104; // the middle line of her body, from above
const KX = 270; // the knees, from above, when they point up
const KH = 60; // how high the knees stand over the line from hip to foot
const TURN = 35; // the turn at each side, in degrees
// each leg: its hip joint, its knee across the middle line when the knees point up, its ankle
const LEGS = {
  a: { h: [204, 117] as Pt, k: 11, an: [306, 116] as Pt }, // the leg on the lower side of the page
  b: { h: [204, 91] as Pt, k: -11, an: [306, 92] as Pt }, // the leg on the upper side of the page
};
const TH = 41; // half a thigh tube
const SH = 29; // half a shin tube
const r2 = (n: number) => Math.round(n * 100) / 100;
const deg = (a: Pt, b: Pt) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

function knee(leg: keyof typeof LEGS, t: number): Pt {
  const th = (t * TURN * Math.PI) / 180;
  return [KX, Y0 + LEGS[leg].k * Math.cos(th) + KH * Math.sin(th)];
}
// the 4 halves of a leg at a turn t (-1 the upper side, 1 the lower side): where each sits and its angle
function halves(leg: keyof typeof LEGS, t: number) {
  const { h, an } = LEGS[leg];
  const k = knee(leg, t);
  const phi = deg(h, k), psi = deg(k, an);
  const at = (p: Pt, a: number) => `translate(${r2(p[0])}px,${r2(p[1])}px) rotate(${r2(a)}deg)`;
  return { th: at(h, phi), tk: at(k, phi), sk: at(k, psi), sa: at(an, psi) };
}
const PARTS = ['th', 'tk', 'sk', 'sa'] as const;

function css(cls: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => r2((sec / T) * 100);
  const fade = Math.min(0.25, T / 60);
  const start = phases.map((_, i) => phases.slice(0, i).reduce((a, p) => a + p.s, 0));
  const n = phases.length;
  const side = (i: number) => (i % 2 === 0 ? 1 : -1); // phase 0 to the lower side, the next to the upper side, and so on

  // the turn: at each phase's start the knees leave the last side and reach this one, eased, sampled every 0.1 s
  const ease = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;
  const t0 = side(n - 1);
  const frames: [number, number][] = [[0, t0]];
  const cross: number[] = [];
  phases.forEach((p, i) => {
    const from = side((i + n - 1) % n), to = side(i);
    if (from === to) return;
    const a = start[i], b = start[i] + Math.min(1.6, p.s * 0.8);
    const steps = Math.max(2, Math.ceil((b - a) / 0.1));
    for (let k = 0; k <= steps; k++) frames.push([a + ((b - a) * k) / steps, from + (to - from) * ease(k / steps)]);
    cross.push((a + b) / 2);
  });
  frames.push([T, t0]);
  const keys: string[] = [];
  for (const leg of ['a', 'b'] as const)
    for (const part of PARTS)
      keys.push(`@keyframes ${cls}-${leg}${part}{${frames.map(([t, f]) => `${pc(t)}%{transform:${halves(leg, f)[part]}}`).join('')}}`);

  // the upper leg on top while the knees rest on the lower side: it shows from the crossing on the way down to the
  // crossing on the way up
  const over: string[] = [`0%{opacity:${t0 > 0 ? 1 : 0}}`];
  phases.forEach((_, i) => {
    const from = side((i + n - 1) % n), to = side(i);
    if (from === to) return;
    const c = cross.shift()!;
    over.push(`${pc(c)}%{opacity:${from > 0 ? 1 : 0}}`, `${r2(pc(c) + 0.01)}%{opacity:${to > 0 ? 1 : 0}}`);
  });
  over.push(`100%{opacity:${t0 > 0 ? 1 : 0}}`);

  // the arrows, 1 per side: in as the knees start to sway, gone before they rest; the words, 1 per phase
  const arrows = [[] as string[], [] as string[]];
  const words = phases.map(() => [] as string[]);
  phases.forEach((p, i) => {
    const a = start[i], b = a + p.s;
    words[i].push(i === 0 ? '0%{opacity:1}' : `0%,${pc(a)}%{opacity:0}`, `${pc(i === 0 ? 0 : a + fade)}%,${pc(b - fade)}%{opacity:1}`, i === n - 1 ? '100%{opacity:1}' : `${pc(b)}%,100%{opacity:0}`);
    const w = arrows[side(i) > 0 ? 0 : 1];
    const e = a + Math.min(1.6, p.s * 0.8) + 0.6;
    w.push(`${pc(a)}%{opacity:0}`, `${pc(a + 0.3)}%{opacity:1}`, `${pc(e - 0.3)}%{opacity:1}`, `${pc(e)}%{opacity:0}`);
  });
  const arrow = (w: string[]) => `0%{opacity:0}${w.join('')}100%{opacity:0}`;

  // still: both words side by side, apart by their length
  const gap = r2(Math.max(...phases.map((p) => `${p.word} ${p.s}`.length)) * 4.6 + 8);
  const rest = (leg: 'a' | 'b') => halves(leg, 1);
  const still = [
    `.${cls}{container-type:inline-size;width:100%}`,
    `.${cls} svg{display:block;width:100%;height:auto;overflow:visible}`,
    `.${cls} [data-p]{transform-box:view-box;transform-origin:0 0}`,
    `.${cls} text{font-family:var(--hand);font-weight:700;font-size:21px;fill:${INK}}`,
    `.${cls} text tspan{fill:var(--rose-ink)}`,
    // still: the knees on the lower side, the upper leg on top, the arrow down, the faint knees on the upper side
    ...(['a', 'b'] as const).flatMap((leg) => PARTS.map((part) => `.${cls} [data-p="${leg}${part}"]{transform:${rest(leg)[part]}}`)),
    `.${cls} .lt-over{opacity:1}`,
    `.${cls} .lt-up{opacity:0}`,
    ...(n === 2
      ? [`.${cls} [data-w="0"]{transform:translateX(${-gap}px)}`, `.${cls} [data-w="1"]{transform:translateX(${gap}px)}`]
      : phases.map((_, i) => `.${cls} [data-w="${i}"]{transform:translateX(${r2((i - (n - 1) / 2) * gap * 2)}px)}`)),
  ];
  const moving = [
    `.${cls} [data-w]{transform:none;opacity:0}`,
    `.${cls} .lt-ghost{opacity:0}`,
    ...keys,
    `@keyframes ${cls}-o{${over.join('')}}`,
    `@keyframes ${cls}-d{${arrow(arrows[0])}}`,
    `@keyframes ${cls}-u{${arrow(arrows[1])}}`,
    ...words.map((w, i) => `@keyframes ${cls}-w${i}{${w.join('')}}`),
    ...(['a', 'b'] as const).flatMap((leg) => PARTS.map((part) => `.${cls} [data-p="${leg}${part}"]{animation:${cls}-${leg}${part} ${T}s linear infinite}`)),
    `.${cls} .lt-over{animation:${cls}-o ${T}s step-end infinite}`,
    `.${cls} .lt-down{animation:${cls}-d ${T}s linear infinite}`,
    `.${cls} .lt-up{animation:${cls}-u ${T}s linear infinite}`,
    ...words.map((_, i) => `.${cls} [data-w="${i}"]{animation:${cls}-w${i} ${T}s linear infinite}`),
  ];
  return `${still.join('')}@media (prefers-reduced-motion:no-preference){${moving.join('')}}`;
}

export function HumanTrunkRotation({ id, phases }: { id: string; phases: CuePhase[] }) {
  const cls = `lt-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const sec = (n: number) => `${n} ${n === 1 ? 'second' : 'seconds'}`;
  // the label, from the cue: each side and its seconds
  const said = [
    'A woman lies on her back on a mat, seen from above, knees bent, feet on the mat and arms long by her sides.',
    ...phases.map((p, i) =>
      i === 0
        ? `Both knees fall gently together to 1 side and rest there for ${sec(p.s)}.`
        : `Then they sway over to the other side and rest there for ${sec(p.s)}.`,
    ),
    'Her shoulders and feet stay on the mat. On repeat.',
  ].join(' ');
  const line = { fill: 'none', stroke: INK, strokeWidth: PEN, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const fine = { ...line, strokeWidth: 1.15 };
  const pass = { ...fine, strokeWidth: 0.8, opacity: 0.5 };
  const off = 'translate(1.5 1.5)'; // the fills sit a little off their line
  const side = 'translate(0 1.5)'; // on a tube that turns, the fill sits off its line across the tube only

  // a tube half: from its joint (0, 0) along x for `len`, `w` wide, a round end on the joint. `dir` 1 runs toward +x
  const tube = (len: number, w: number, dir: 1 | -1) => {
    const e = dir * len;
    const sweep = dir === 1 ? 1 : 0;
    return {
      fill: `M0 ${-w}L${e} ${-w}L${e} ${w}L0 ${w}A${w} ${w} 0 0 ${sweep} 0 ${-w}Z`,
      edges: `M${e} ${-w}L0 ${-w}M${e} ${w}L0 ${w}`,
      cap: `M0 ${-w}A${w} ${w} 0 0 ${1 - sweep} 0 ${w}`,
    };
  };
  const thH = tube(TH, 11, 1), thK = tube(TH, 11, -1), shK = tube(SH, 7, 1), shA = tube(SH, 7, -1);

  // a foot from above, flat on the mat: the heel just behind the ankle, the toes ahead. `s` 1 or -1 puts the big toe
  // on the side toward the middle line
  const foot = (an: Pt, s: 1 | -1) => {
    const [x, y] = an;
    const Y = (d: number) => r2(y + s * d);
    return (
      <g>
        <path transform={off} fill={WHITE} d={`M${x - 7} ${Y(-5)}C${x + 4} ${Y(-6.6)} ${x + 16} ${Y(-6.8)} ${x + 24} ${Y(-5.6)}C${x + 30} ${Y(-4.6)} ${x + 32} ${Y(1)} ${x + 30} ${Y(4.6)}C${x + 26} ${Y(7)} ${x + 18} ${Y(6.6)} ${x + 8} ${Y(5.8)}C${x + 1} ${Y(5.4)} ${x - 5} ${Y(5.6)} ${x - 7.6} ${Y(3.4)}C${x - 9.4} ${Y(1.4)} ${x - 9.2} ${Y(-3.4)} ${x - 7} ${Y(-5)}Z`} />
        <path {...line} d={`M${x - 7} ${Y(-5)}C${x + 4} ${Y(-6.6)} ${x + 16} ${Y(-6.8)} ${x + 24} ${Y(-5.6)}C${x + 30} ${Y(-4.6)} ${x + 32} ${Y(1)} ${x + 30} ${Y(4.6)}C${x + 26} ${Y(7)} ${x + 18} ${Y(6.6)} ${x + 8} ${Y(5.8)}C${x + 1} ${Y(5.4)} ${x - 5} ${Y(5.6)} ${x - 7.6} ${Y(3.4)}C${x - 9.4} ${Y(1.4)} ${x - 9.2} ${Y(-3.4)} ${x - 7} ${Y(-5)}`} />
        {/* the toes: the big toe toward the middle, then the small ones */}
        <path {...fine} d={`M${x + 25.4} ${Y(-5.4)}C${x + 24.6} ${Y(-3)} ${x + 25} ${Y(-1.2)} ${x + 26.6} ${Y(-0.4)}M${x + 27} ${Y(1.6)}C${x + 26.4} ${Y(2.8)} ${x + 26.6} ${Y(4)} ${x + 27.6} ${Y(5.2)}M${x + 23.6} ${Y(3.2)}C${x + 23.2} ${Y(4.6)} ${x + 23.4} ${Y(5.8)} ${x + 24} ${Y(6.4)}`} />
      </g>
    );
  };

  // a leg: the foot, then the shin's 2 halves, then the thigh's 2 halves (its round knee end over the shin's)
  const leg = (k: 'a' | 'b') => {
    const L = LEGS[k];
    const half = (part: (typeof PARTS)[number], t: ReturnType<typeof tube>, layer: 'base' | 'fill' | 'line', knee = false) => (
      <g data-p={`${k}${part}`}>
        {layer === 'base' && <path fill={WHITE} d={t.fill} />}
        {layer === 'fill' && <path transform={side} fill={PLUM} d={t.fill} />}
        {layer === 'line' && (
          <>
            <path {...line} d={t.edges} />
            {knee && <path {...line} d={t.cap} />}
          </>
        )}
      </g>
    );
    return (
      <g>
        {foot(L.an, k === 'a' ? -1 : 1)}
        {half('sk', shK, 'base')}{half('sa', shA, 'base')}
        {half('sk', shK, 'fill')}{half('sa', shA, 'fill')}
        {half('sk', shK, 'line')}{half('sa', shA, 'line', true)}
        {/* the ankle cuff of her leggings */}
        <g data-p={`${k}sa`}><path {...fine} d="M-2.4 -6.6C-1.4 -2.4 -1.4 2.4 -2.4 6.6" /></g>
        {half('th', thH, 'base')}{half('tk', thK, 'base')}
        {half('th', thH, 'fill')}{half('tk', thK, 'fill')}
        {half('th', thH, 'line')}{half('tk', thK, 'line', true)}
        {/* the kneecap, a small round under the skin of her leggings */}
        <g data-p={`${k}tk`}><path {...fine} d="M-1.2 -5.2C2.8 -5 4.6 -1.6 4.2 1.2C3.8 3.8 1.6 5.4 -1 5.2" /></g>
      </g>
    );
  };
  const ghost = (['a', 'b'] as const).map((k) => knee(k, -1));

  return (
    <div className={cls}>
      <style dangerouslySetInnerHTML={{ __html: css(cls, phases) }} />
      <svg viewBox={`4 24 ${W} 142`} role="img" aria-label={said}>
        {/* the words: one per phase, in the same place; still, side by side */}
        <g aria-hidden="true">
          {phases.map((p, i) => (
            <text key={i} data-w={i} x="172" y="42" textAnchor="middle">
              {p.word} <tspan>{p.s}</tspan>
            </text>
          ))}
        </g>

        {/* the mat, from above */}
        <path transform={off} fill={SKY} d="M14 51.6C90 50.6 170 52 250 51S330 51.8 346 51.4C350.4 51.6 351 54 351 58C351.4 90 350.6 120 351.2 152C351 156.4 349.6 158.4 345.6 158.6C270 159.6 110 158.2 15 159C10.6 158.8 9.4 156.6 9.4 152.4C9 120 9.8 88 9.2 58C9.4 53.6 10.8 51.8 14 51.6Z" />
        <path {...line} d="M14 51.6C90 50.6 170 52 250 51S330 51.8 346 51.4C350.4 51.6 351 54 351 58C351.4 90 350.6 120 351.2 152C351 156.4 349.6 158.4 345.6 158.6C270 159.6 110 158.2 15 159C10.6 158.8 9.4 156.6 9.4 152.4C9 120 9.8 88 9.2 58C9.4 53.6 10.8 51.8 14 51.6" />
        <path {...pass} d="M40 157.2C110 156.6 200 157.4 320 156.8" />

        {/* her hair, around the back of her head and spread a little on the mat */}
        <path transform={off} fill={PLUM} d="M33.4 87.6C30 85.6 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.4 24.6 128.6C30 132.6 40 134 48 133C54 132.4 58.6 130.6 60 128C52 121 47.6 115 46 111.6C42 110 40.4 106 40.6 101.8C38.6 96.4 36 92 33.4 87.6Z" />
        <path {...line} d="M33.6 87.4C30 85.4 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.4 24.6 128.6C30 132.6 40 134 48 133C54 132.4 58.6 130.6 60.2 127.8" />
        <path {...fine} d="M33.4 87.8C36.4 92.4 39.2 97 40.6 101.8M46.4 112C49 117.6 53.6 123 59.6 127.6" />
        <path {...fine} stroke={HAIR} strokeWidth={0.9} d="M27.4 89.4C22.4 93.4 19.8 100 19.8 107.6M33.2 91.6C28.2 95.4 25.6 101.6 25.8 108.8M38.4 98.6C34.6 102.6 33.2 108.4 34.2 114.6M21.8 113.4C23 118.6 25.6 123 29.4 126.4M30.4 116.6C32.4 121.4 35.6 124.8 40 127.4M42 116.4C44.4 120.8 48 124.4 52.4 127.2" />
        <path {...pass} d="M31.6 86.4C27.8 85.2 23 86.4 19.8 90.4C15.6 95.8 15 104 16.6 111.8" />
        <path {...fine} d="M30.6 89.6C25.6 92.6 22.6 99 22.4 106.4M36 94.2C31 97.6 28.6 104 29 111.2M25.6 116.4C27 121 30 124.8 34 127.4M36.8 110.6C38.2 116.6 41.4 121.6 46 125.6" />

        {/* a faint outline where the knees rest on the other side: shown in the still frame only */}
        <g className="lt-ghost" opacity={0.45}>
          {ghost.map(([x, y], i) => (
            <circle key={i} {...fine} strokeDasharray="2.4 2.2" cx={r2(x)} cy={r2(y)} r={11} />
          ))}
        </g>

        {/* the legs. The upper leg is drawn twice: under the lower leg, and over it while the knees rest on the lower
            side, where the upper leg crosses over */}
        {leg('b')}
        {leg('a')}
        <g className="lt-over">{leg('b')}</g>

        {/* her trunk from above: her top in rose tint from the shoulders to the hem, then her leggings to the round
            of her hips, where the thighs start */}
        <path fill={WHITE} d="M86 92C89 84 92 76 97.4 71.4C100 70 104 69.6 108 69.8C122 70.4 136 74 150 78.6C155 79.4 160 79.2 164 78.8C176 76 188 73.4 199 73.6C210 74 218.4 82 221.4 92C222.6 98 222.6 110 221.4 116C218.4 126 210 134 199 134.4C188 134.6 176 132 164 129.2C160 128.8 155 128.6 150 129.4C136 134 122 137.6 108 138.2C104 138.4 100 138 97.4 136.6C92 132 89 124 86 116Z" />
        <path transform={off} fill={TOP} d="M86 92C89 84 92 76 97.4 71.4C100 70 104 69.6 108 69.8C122 70.4 136 74 150 78.6C155 79.4 160 79.2 164 78.8C165.4 96 165.4 112 164 129.2C160 128.8 155 128.6 150 129.4C136 134 122 137.6 108 138.2C104 138.4 100 138 97.4 136.6C92 132 89 124 86 116Z" />
        <path transform={off} fill={PLUM} d="M164 78.8C176 76 188 73.4 199 73.6C210 74 218.4 82 221.4 92C222.6 98 222.6 110 221.4 116C218.4 126 210 134 199 134.4C188 134.6 176 132 164 129.2C165.4 112 165.4 96 164 78.8Z" />
        <path {...line} d="M86.2 92C89 84 92 76 97.4 71.4C100 70 104 69.6 108 69.8C122 70.4 136 74 150 78.6C155 79.4 160 79.2 164 78.8C176 76 188 73.4 199 73.6C210 74 218.4 82 221.4 92C222.6 98 222.6 110 221.4 116C218.4 126 210 134 199 134.4C188 134.6 176 132 164 129.2C160 128.8 155 128.6 150 129.4C136 134 122 137.6 108 138.2C104 138.4 100 138 97.4 136.6C92 132 89 124 86.2 116" />
        {/* the hem of her top, her neckline, the line between her legs at the top of the thighs */}
        <path {...fine} d="M164 79.2C165.4 96 165.4 112 164 128.8M86.4 92.4C91.6 97 92.4 110 86.4 115.6M214.6 104C217.4 104.4 219.8 104.4 222.2 104" />
        <path {...pass} d="M110 69C124 69.8 138 73.4 150 77.4" />

        {/* her arms, long by her sides on the mat, palms down: a short sleeve, the elbow, the back of the hand, the
            thumb toward her body. Still */}
        {([-1, 1] as const).map((s) => {
          const Y = (d: number) => r2(Y0 + s * d);
          return (
            <g key={s}>
              <path fill={WHITE} d={`M96 ${Y(34)}C96 ${Y(41.6)} 104 ${Y(46)} 112 ${Y(46.2)}C129.7 ${Y(46.6)} 144.8 ${Y(46.4)} 160 ${Y(46)}C174 ${Y(45.4)} 186 ${Y(45.6)} 198 ${Y(45.8)}C204 ${Y(46.6)} 210 ${Y(47)} 215 ${Y(46)}C218 ${Y(45)} 218 ${Y(40.6)} 215 ${Y(39.4)}C210 ${Y(38.4)} 205 ${Y(38.4)} 200 ${Y(38.6)}C196 ${Y(37.4)} 193 ${Y(37)} 190 ${Y(37)}C178 ${Y(37)} 168 ${Y(36.6)} 160 ${Y(36.4)}C144.8 ${Y(36)} 127.2 ${Y(36)} 112 ${Y(35.4)}L96 ${Y(34)}Z`} />
              <path transform={off} fill={TOP} d={`M96 ${Y(34)}C96 ${Y(41.6)} 104 ${Y(46)} 112 ${Y(46.2)}C115.8 ${Y(46.2)} 119.6 ${Y(46.2)} 123.4 ${Y(46.2)}C125.1 ${Y(42.6)} 125.1 ${Y(39)} 123.4 ${Y(35.8)}C119.6 ${Y(35.6)} 114.5 ${Y(35.4)} 112 ${Y(35.4)}L96 ${Y(34)}Z`} />
              <path {...line} d={`M96.2 ${Y(34.4)}C96 ${Y(41.6)} 104 ${Y(46)} 112 ${Y(46.2)}C129.7 ${Y(46.6)} 144.8 ${Y(46.4)} 160 ${Y(46)}C174 ${Y(45.4)} 186 ${Y(45.6)} 198 ${Y(45.8)}C204 ${Y(46.6)} 210 ${Y(47)} 215 ${Y(46)}C218 ${Y(45)} 218 ${Y(40.6)} 215 ${Y(39.4)}C210 ${Y(38.4)} 205 ${Y(38.4)} 200 ${Y(38.6)}C196 ${Y(37.4)} 193 ${Y(37)} 190 ${Y(37)}C178 ${Y(37)} 168 ${Y(36.6)} 160 ${Y(36.4)}C144.8 ${Y(36)} 134.7 ${Y(36)} 124.1 ${Y(35.8)}`} />
              {/* the sleeve's hem, the elbow, the wrist, the knuckles, the thumb along the side toward her body */}
              <path {...fine} d={`M123.4 ${Y(35.8)}C125.1 ${Y(39)} 125.1 ${Y(42.6)} 123.4 ${Y(46.2)}M154.9 ${Y(42.4)}C157.5 ${Y(43.6)} 160.6 ${Y(43.8)} 162.8 ${Y(43.2)}M197.4 ${Y(39.4)}C196.6 ${Y(41.6)} 196.8 ${Y(43.8)} 198 ${Y(45.6)}M209.4 ${Y(41.4)}L216 ${Y(41.6)}M209 ${Y(43.8)}L215.6 ${Y(44.2)}M200.4 ${Y(38.6)}C204 ${Y(36.4)} 208 ${Y(35.8)} 210.6 ${Y(36.8)}C211.8 ${Y(37.4)} 211.4 ${Y(38.6)} 209.8 ${Y(38.8)}`} />
              {s === 1 && <path {...pass} d={`M129.7 ${Y(47.6)}C154.9 ${Y(47.8)} 176 ${Y(47.2)} 196 ${Y(47.4)}`} />}
            </g>
          );
        })}

        {/* her neck, short, from under her jaw to her neckline */}
        <path fill={WHITE} d="M66.8 90.4L70.2 91.4C74 92 80 92 86.4 92.4L86.4 115.6C76 115 64 113.6 54 112.4L47 109L52 100Z" />
        <path {...line} d="M70.2 91.4C74 92 80 92 86.4 92.4" />
        <path {...fine} d="M53.6 112.4C62 112.6 72 113.4 86.4 115" />

        {/* her head, turned a little to 1 side on the mat: the same face, in profile */}
        <g transform="rotate(6 33.4 87.4)">
          <path fill={WHITE} d="M33.4 87.4C36.2 84.4 40 82.6 44 82.2C45.8 82 47 82.6 48 83C49.8 81.6 51.4 79.4 52.8 77.6C53.8 76.4 55.6 76.4 56 77.8C56.4 79.2 56 80.2 57 80.6C58.2 80.8 59 80.4 59.8 81C60.6 81.6 61.6 81.4 62.2 82.2C62.6 83.2 63.4 83.8 64.8 83.6C67.6 83.2 70.2 84.8 70.4 87.6L70 98L56 110C50 112 46 111 42 108C40.6 106 40.4 104 40.6 101.8C38.6 96.4 36 92 33.4 87.4Z" />
          <path {...line} d="M33.4 87.4C36.2 84.4 40 82.6 44 82.2C45.8 82 47 82.6 48 83C49.8 81.6 51.4 79.4 52.8 77.6C53.8 76.4 55.6 76.4 56 77.8C56.4 79.2 56 80.2 57 80.6C58.2 80.8 59 80.4 59.8 81C60.6 81.6 61.6 81.4 62.2 82.2C62.6 83.2 63.4 83.8 64.8 83.6C67.6 83.2 70.2 84.8 70.4 87.6" />
          {/* the closed eye and its lashes, the brow, the nostril, the ear, the jaw */}
          <path {...fine} d="M42.6 87.2C44.4 89 47.4 89 49 87.2M43.6 88.6L42.6 90M45.8 89.2L45.4 90.8M41.4 85.2C43.4 84.4 46 84.4 47.6 85.4M54.4 80.2C55 80.6 55.6 80.6 56.2 80.2" />
          <path {...fine} d="M41.6 102.6C41 108.4 46 112.4 50.6 110.6C53 109.6 52.8 106.8 51 106.2M45 105.4C45.2 107.6 47 108.6 48.6 108M55 107.8C59.6 102.4 65 95 68.2 88.6" />
        </g>

        {/* the arrows: the way the knees sway, 1 for each side, by the knees */}
        <g aria-hidden="true">
          <g className="lt-down">
            <path {...line} stroke="var(--rose-ink)" d="M298.6 58.4C301.2 63 302.4 68 302.2 73.6" />
            <path {...line} stroke="var(--rose-ink)" d="M298.8 70.6C300 71.6 301.1 72.6 302.2 73.6C303.4 72.4 304.4 71.2 305.4 70" />
          </g>
          <g className="lt-up">
            <path {...line} stroke="var(--rose-ink)" d="M298.6 153.6C301.2 149 302.4 144 302.2 138.4" />
            <path {...line} stroke="var(--rose-ink)" d="M298.8 141.4C300 140.4 301.1 139.4 302.2 138.4C303.4 139.6 304.4 140.8 305.4 142" />
          </g>
        </g>
      </svg>
    </div>
  );
}
