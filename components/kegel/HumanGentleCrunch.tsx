// Gentle crunch, drawn: the woman of the lying march (HumanTaMarch.tsx, itself the bridge woman: same line, face, hair,
// top, leggings, mat, arm, legs and hammock) on her back, knees bent, feet flat, arms long by her sides and reaching
// toward her knees. She draws her deep belly in (the hammock in her pelvis lifts, with a rose arrow, for the light
// Kegel the page offers) and lifts only her head a little: the head, with its hair and neck, turns around the base of
// her throat, so the chin comes toward her chest. Her near arm turns a little around the shoulder, so the fingertips
// lift off the mat and reach toward her knee. She holds, then rests her head and lets go. Her shoulders, trunk and legs
// stay still.
//
// A real body, no stretching: two parts move, each by a rotation around its joint. The head group turns around the
// front of her neck where it meets her top, so the throat line stays joined to the neckline. The arm turns around the
// shoulder. The lift is small on purpose: the page says "lift only your head a little".
//
// One clock: the keyframes are built from the page's cue (the same phases and total as CueLoop), in the same server
// render, so the head, the words and the smile bar under it move together. Transform and opacity only. The head rises
// in each `up` phase in 0.8 s (a small body movement), eased and sampled every 0.1 s, and settles in 1.2 s on the
// let-go. The hammock follows CueLoop's timing (up in 0.6 s, let go in 1.2 s). Under reduced motion nothing moves: the
// head up, the hammock lifted, the arrow, a faint dashed line where the head rests, and both words side by side.
import type { CuePhase } from '@/lib/resources';

const INK = '#4A2433'; // plumDeep, the cat's line
const SKY = '#DCEAF6'; // skySoft
const TOP = '#F9D5DB'; // roseTint
const PLUM = '#EADBE2'; // plumTint
const HAIR = '#7C2D4B'; // plum, a few strands in her hair, and the pelvic floor
const WHITE = '#FFFFFF';

const W = 354;
const PEN = 1.6;
// the head turns around the front of her neck, where the throat meets her top (positive: the head comes up)
const P = [89.2, 100.2] as const;
const HEAD = 10;
// the near arm turns around the shoulder (negative: the hand comes up)
const S = [101, 116] as const;
const ARM = -2.5;
const r2 = (n: number) => Math.round(n * 100) / 100;
const turn = (j: readonly [number, number], deg: number) => `translate(${j[0]}px,${j[1]}px) rotate(${r2(deg)}deg) translate(${-j[0]}px,${-j[1]}px)`;
const headAt = (f: number) => turn(P, HEAD * f);
const armAt = (f: number) => turn(S, ARM * f);

// the pelvic floor: flattens toward her head on a lift, sags a little on an in-breath (as the cue's levels)
const PF = { rest: 'scaleX(1)', up: 'scaleX(.4)', down: 'scaleX(1.3)' } as const;

function css(cls: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => r2((sec / T) * 100);
  const fade = Math.min(0.25, T / 60);
  const start = phases.map((_, i) => phases.slice(0, i).reduce((a, p) => a + p.s, 0));
  const up = phases.map((p) => p.to === 'up');
  const n = phases.length;

  // the head and the arm: up in every `up` phase, sampled every 0.1 s while they move, eased, still in between
  const ease = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;
  const f0 = up[n - 1] ? 1 : 0;
  const frames: [number, number][] = [[0, f0]];
  phases.forEach((p, i) => {
    const before = up[(i + n - 1) % n];
    if (up[i] === before) return;
    const a = start[i], b = start[i] + (up[i] ? Math.min(0.8, p.s * 0.8) : Math.min(1.2, p.s * 0.9));
    const from = before ? 1 : 0, to = up[i] ? 1 : 0;
    const steps = Math.max(2, Math.ceil((b - a) / 0.1));
    for (let k = 0; k <= steps; k++) frames.push([a + ((b - a) * k) / steps, from + (to - from) * ease(k / steps)]);
  });
  frames.push([T, f0]);
  const head = frames.map(([t, f]) => `${pc(t)}%{transform:${headAt(f)}}`).join('');
  const arm = frames.map(([t, f]) => `${pc(t)}%{transform:${armAt(f)}}`).join('');

  // the pelvic floor and the arrow, with CueLoop's timing; the words, one per phase
  let prev = phases[n - 1].to;
  let at = 0;
  const pf = [`0%{transform:${PF[prev]}}`];
  const arrow = ['0%{opacity:0}'];
  const words = phases.map(() => [] as string[]);
  phases.forEach((p, i) => {
    const move = p.to === 'up' ? Math.min(0.6, p.s) : prev === 'up' ? Math.min(1.2, p.s) : p.s * 0.9;
    if (p.to !== prev) pf.push(`${pc(at)}%{transform:${PF[prev]}}`, `${pc(at + move)}%{transform:${PF[p.to]}}`);
    const a = at, b = at + p.s;
    words[i].push(i === 0 ? '0%{opacity:1}' : `0%,${pc(a)}%{opacity:0}`, `${pc(i === 0 ? 0 : a + fade)}%,${pc(b - fade)}%{opacity:1}`, i === n - 1 ? '100%{opacity:1}' : `${pc(b)}%,100%{opacity:0}`);
    // the arrow: in with the lift, there while it holds, gone before the let-go
    if (p.to === 'up' && prev !== 'up') {
      let j = i;
      while (j + 1 < n && up[j + 1]) j++;
      const e = start[j] + phases[j].s;
      arrow.push(`${pc(a)}%{opacity:0;transform:translateX(3px)}`, `${pc(a + Math.min(0.6, p.s))}%{opacity:1;transform:translateX(0)}`, `${pc(e - fade * 2)}%{opacity:1;transform:translateX(-1.5px)}`, `${pc(e)}%{opacity:0;transform:translateX(-1.5px)}`);
    }
    prev = p.to;
    at = b;
  });
  pf.push(`100%{transform:${PF[prev]}}`);
  arrow.push('100%{opacity:0}');

  // still: both words side by side, apart by their length
  const gap = r2(Math.max(...phases.map((p) => `${p.word} ${p.s}`.length)) * 4.6 + 8);
  const still = [
    `.${cls}{container-type:inline-size;width:100%}`,
    `.${cls} svg{display:block;width:100%;height:auto;overflow:visible}`,
    `.${cls} .gc-head,.${cls} .gc-arm{transform-box:view-box;transform-origin:0 0}`,
    `.${cls} .gc-pf{transform-box:fill-box;transform-origin:0 50%}`,
    `.${cls} .gc-pf path{stroke-width:${r2((2.4 / W) * 100)}cqw}`, // the pelvic floor: 2.4 units, a little bolder than the pen
    `.${cls} .gc-arrow{transform-box:fill-box}`,
    `.${cls} text{font-family:var(--hand);font-weight:700;font-size:21px;fill:${INK}}`,
    `.${cls} text tspan{fill:var(--rose-ink)}`,
    // still: the head up, the hand up, the pelvic floor lifted, the arrow, the faint resting head
    `.${cls} .gc-head{transform:${headAt(1)}}`,
    `.${cls} .gc-arm{transform:${armAt(1)}}`,
    `.${cls} .gc-pf{transform:${PF.up}}`,
    ...(n === 2
      ? [`.${cls} [data-w="0"]{transform:translateX(${-gap}px)}`, `.${cls} [data-w="1"]{transform:translateX(${gap}px)}`]
      : phases.map((_, i) => `.${cls} [data-w="${i}"]{transform:translateX(${r2((i - (n - 1) / 2) * gap * 2)}px)}`)),
  ];
  const moving = [
    `.${cls} [data-w]{transform:none;opacity:0}`,
    `.${cls} .gc-arrow,.${cls} .gc-ghost{opacity:0}`,
    `@keyframes ${cls}-h{${head}}`,
    `@keyframes ${cls}-a{${arm}}`,
    `@keyframes ${cls}-p{${pf.join('')}}`,
    `@keyframes ${cls}-r{${arrow.join('')}}`,
    ...words.map((w, i) => `@keyframes ${cls}-w${i}{${w.join('')}}`),
    `.${cls} .gc-head{animation:${cls}-h ${T}s linear infinite}`,
    `.${cls} .gc-arm{animation:${cls}-a ${T}s linear infinite}`,
    `.${cls} .gc-pf{animation:${cls}-p ${T}s cubic-bezier(.22,1,.36,1) infinite}`,
    `.${cls} .gc-arrow{animation:${cls}-r ${T}s ease-out infinite}`,
    ...words.map((_, i) => `.${cls} [data-w="${i}"]{animation:${cls}-w${i} ${T}s linear infinite}`),
  ];
  return `${still.join('')}@media (prefers-reduced-motion:no-preference){${moving.join('')}}`;
}

export function HumanGentleCrunch({ id, phases }: { id: string; phases: CuePhase[] }) {
  const cls = `gc-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const sec = (n: number) => `${n} ${n === 1 ? 'second' : 'seconds'}`;
  // the label, from the cue: each lift and each let-go
  const said = [
    'A woman lies on her back on a mat, knees bent, feet flat and arms long by her sides, reaching toward her knees.',
    ...phases.map((p) =>
      p.to === 'up'
        ? `She draws her belly in and lifts her head a little for ${sec(p.s)}. Her fingertips reach toward her knees. A small curve inside her pelvis rises toward her head.`
        : `She rests her head and lets go for ${sec(p.s)}.`,
    ),
    'Her shoulders stay on the mat. On repeat.',
  ].join(' ');
  const line = { fill: 'none', stroke: INK, strokeWidth: PEN, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const fine = { ...line, strokeWidth: 1.15 };
  const pass = { ...fine, strokeWidth: 0.8, opacity: 0.5 };
  const off = 'translate(1.5 1.5)'; // the fills sit a little off their line
  return (
    <div className={cls}>
      <style dangerouslySetInnerHTML={{ __html: css(cls, phases) }} />
      <svg viewBox={`4 24 ${W} 116`} role="img" aria-label={said}>
        {/* the words: one per phase, in the same place; still, side by side */}
        <g aria-hidden="true">
          {phases.map((p, i) => (
            <text key={i} data-w={i} x="172" y="44" textAnchor="middle">
              {p.word} <tspan>{p.s}</tspan>
            </text>
          ))}
        </g>

        {/* the mat */}
        <path transform={off} fill={SKY} d="M12 128.4C80 127.4 160 128.8 230 127.8S320 128.6 350 128.2C354.6 128.4 355.2 135.4 350.4 136.1C270 136.7 110 135.5 13 136.3C8 136.1 7.6 128.8 12 128.4Z" />
        <path {...line} d="M12 128.4C80 127.4 160 128.8 230 127.8S320 128.6 350 128.2C354.6 128.4 355.2 135.4 350.4 136.1C270 136.7 110 135.5 13 136.3C8 136.1 7.6 128.8 12 128.4" />
        <path {...pass} d="M44 129.8C110 129.2 190 130 300 129.4" />

        {/* her trunk, from under her chest to her hips, still: her top in rose tint to the hem, then her leggings; the
            round of her hip and her bottom; her back */}
        <path fill={WHITE} d="M128 89.6C134 91.4 139 93.8 142.4 96C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 198.6 96.2C203 96.5 207 96.3 212 96A16 16 0 0 1 212 128L110 128L114 104Z" />
        <path transform={off} fill={TOP} d="M128 91.4C134 92.8 139 94.6 142.4 96C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 196.4 96C197.8 106 198.8 117 199.2 126.6L112 126.6L114 104Z" />
        <path transform={off} fill={PLUM} d="M196.8 96.2C203 96.5 207 96.3 212 96A16 16 0 0 1 212 128L199.2 127.6C198.8 117 198 106 196.8 96.2Z" />
        <path {...line} d="M130 90.2C135 92 139.6 94.4 142.6 96.1C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 198.6 96.2C203 96.5 207 96.3 212.4 96A16 16 0 0 1 222.4 99.6" />
        <path {...fine} d="M196.6 96.4C198 106 198.8 117 199.2 127.4" />
        <path {...line} d="M112 127.6C140 127.9 172 127.5 200 127.9C204 128 208 128.1 212 128A16 16 0 0 0 226 120" />
        <path {...pass} d="M150 126.2C170 126 188 126.4 206 126.6" />

        {/* her chest and shoulders: still, on the mat. Its right edge has no line: the trunk carries on under it. Its left
            edge sits under her neck, so the lifted neck covers it */}
        <path fill={WHITE} d="M80 97.8C83 99.2 86 100 89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.4 96L130 128L84 128Z" />
        <path transform={off} fill={TOP} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.4 96L131 126.6L87.6 126.6C86 118 86.4 108 89 100.2Z" />
        <path {...line} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.6 96.2" />
        <path {...fine} d="M88.8 100.6C86.4 108 86 118 87.6 127.4" />
        <path {...pass} d="M104 91.4C110 88.4 117 85.6 124 84.4" />

        {/* the leg: thigh, shin and foot, still, the knee bent, the foot flat */}
        <g>
          {/* the foot: bare, flat on the mat */}
          <path fill={WHITE} d="M301.2 119.6L302.4 113.6L312.6 110.6L314.6 115.4C322 117.6 332 120.4 340 124.2C342.8 125.4 342.6 128 339 128.2L303 128.1C298.4 127.4 298.4 122.6 301.2 119.6Z" />
          <path {...line} d="M314.6 115.4C322 117.6 332 120.4 340 124.2C342.8 125.4 342.6 128 339 128.2L303 128.1C298.4 127.4 298.4 122.6 301.2 119.6" />
          <path {...fine} d="M306.6 120C307.8 119 309.4 119 310.4 119.8M334.4 122.4C335.4 123.6 335.8 125 335.6 126.4" />

          {/* the shin in leggings: the knee's round end, the back of the knee, the ankle cuff */}
          <path fill={WHITE} d="M280.15 58.6C290 76 304 98 314.6 115.6L301.2 119.8C297 113 292 106 286 98C279 88 272 80 266.6 75A11.5 11.5 0 0 1 261.2 71.4L270 64Z" />
          <path transform={off} fill={PLUM} d="M280.15 58.6C290 76 304 98 313.4 112.6C308.6 113 304 115 301.2 118.4C297 113 292 106 286 98C279 88 272 80 266.6 75A11.5 11.5 0 0 1 261.2 71.4L270 64Z" />
          <path {...line} d="M280.15 58.6C290 76 304 98 314.6 115.6" />
          <path {...line} d="M266.6 75C272 80 279 88 286 98C292 106 297 113 301.2 119.8" />
          <path {...fine} d="M266.6 75A11.5 11.5 0 0 1 261.6 71.8M313.4 112.6C308.6 113 304 115 301.2 118.4" />
          <path {...pass} d="M281.6 61.6C291 77 302 95 312.4 111.6" />
          {/* the thigh in leggings: its hip end on the trunk's hip, its knee end over the shin's */}
          <path fill={WHITE} d="M201.8 99.7C220.2 82.6 240.6 67.8 262.7 55.1A11.5 11.5 0 0 1 280.15 58.6L270 64L266.6 75C253.2 93.1 238.6 109.8 222.2 124.3L212 112Z" />
          <path transform={off} fill={PLUM} d="M201.8 99.7C220.2 82.6 240.6 67.8 262.7 55.1A11.5 11.5 0 0 1 280.15 58.6L270 64L266.6 75C253.2 93.1 238.6 109.8 222.2 124.3L209.6 114.4L199.6 101.4Z" />
          <path {...line} d="M202.4 99.2C220.2 82.6 240.6 67.8 262.7 55.1A11.5 11.5 0 0 1 280.15 58.6" />
          <path {...line} d="M266.6 75C253.2 93.1 238.6 109.8 222 124.5" />
          <path {...fine} d="M267.6 72.4C270.2 69.6 273.4 68.2 276.6 68.2" />
          <path {...pass} d="M215 91.6C228 81 243 70.6 258.6 61.4" />
        </g>

        {/* her pelvic floor: a small plum hammock across the bottom of her pelvis, sagging toward her feet. On a lift it
            flattens toward her head. Drawn over the thigh, like an x-ray */}
        <g aria-hidden="true">
          <g className="gc-pf">
            <path fill="none" stroke={HAIR} strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M205.4 100.6C212 104.8 212.6 114.4 205.4 118.4" />
          </g>
          <g className="gc-arrow">
            <path {...line} stroke="var(--rose-ink)" d="M200.4 109.6C197 109 193.6 109 190.2 109.8" />
            <path {...line} stroke="var(--rose-ink)" d="M193.2 106.8C192.2 107.8 191.2 108.8 190.2 109.8C191.4 110.8 192.6 111.8 193.6 112.8" />
          </g>
        </g>

        {/* the near arm, long by her side, palm down, reaching toward her knee: a short sleeve, the elbow, the hand. It turns
            a little around the shoulder, so the fingertips lift off the mat */}
        <g className="gc-arm">
          <path fill={WHITE} d="M97 104C108 104.6 124 108.4 140 111.8C146 113 150 113.4 154 113.6C168 114.6 184 116.6 198 118.2C204 118.8 210 119.8 215 121.6C219 123 222.6 125 224.6 126.8C225.6 127.8 224.8 128.4 223.2 128.3L106 128C101 126 97.2 122 94.8 116.4C94.4 112 95.2 107.6 97 104Z" />
          <path transform={off} fill={TOP} d="M97 104C104 104.2 110.6 105.6 117 107.6C115 113.6 114.6 120.6 115.6 126.6L94.6 126.6C93 119 93.6 110 97 104Z" />
          <path {...line} d="M97.2 103.8C108 104.6 124 108.4 140 111.8C146 113 150 113.4 154 113.6C168 114.6 184 116.6 198 118.2C204 118.8 210 119.8 215 121.6C219 123 222.6 125 224.6 126.8C225.6 127.8 224.8 128.4 223 128.3" />
          <path {...line} d="M94.8 116.4C97.2 122 101 126 106 127.8" />
          <path {...fine} d="M117 107.6C115 113.6 114.6 120.6 115.6 127.4" />
          {/* the elbow, the wrist, the knuckles and the fingers */}
          <path {...fine} d="M148.6 124.8C151.4 126 154.4 126.6 157.4 126.8M209.6 120.4C210.2 121.4 211.4 122 212.6 122M211.6 124.4C214.6 125.2 217.4 126.6 219.6 128.2" />
          <path {...pass} d="M120 106.6C134 109.2 150 112.6 166 113.8" />
          {/* the underside of the arm: on the mat line at rest, it shows when the hand lifts */}
          <path {...fine} d="M106 127.9C140 128.1 180 127.9 223 128.3" />
        </g>

        {/* a faint line where her head rests on the mat: shown in the still frame only, under the lifted head */}
        <path className="gc-ghost" {...fine} opacity={0.45} strokeDasharray="2.4 2.2" d="M33.6 87.4C30 85.4 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.2 24.4 127.8" />

        {/* her head, hair and neck: they turn together around the front of her neck, so the chin comes toward her chest */}
        <g className="gc-head">
        {/* her hair, around the back of her head and a little on the mat */}
        <path transform={off} fill={PLUM} d="M33.4 87.6C30 85.6 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.4 24.6 128L60 128C52 121 47.6 115 46 111.6C42 110 40.4 106 40.6 101.8C38.6 96.4 36 92 33.4 87.6Z" />
        <path {...line} d="M33.6 87.4C30 85.4 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.2 24.4 127.8" />
        <path {...fine} d="M33.4 87.8C36.4 92.4 39.2 97 40.6 101.8M46.4 112C49 117.6 53.6 123 59.6 127.6" />
        <path {...fine} stroke={HAIR} strokeWidth={0.9} d="M27.4 89.4C22.4 93.4 19.8 100 19.8 107.6M33.2 91.6C28.2 95.4 25.6 101.6 25.8 108.8M38.4 98.6C34.6 102.6 33.2 108.4 34.2 114.6M21.8 113.4C23 118.6 25.6 123 29.4 126.4M30.4 116.6C32.4 121.4 35.6 124.8 40 127.4M42 116.4C44.4 120.8 48 124.4 52.4 127.2" />
        <path {...pass} d="M31.6 86.4C27.8 85.2 23 86.4 19.8 90.4C15.6 95.8 15 104 16.6 111.8" />
        <path {...fine} d="M30.6 89.6C25.6 92.6 22.6 99 22.4 106.4M36 94.2C31 97.6 28.6 104 29 111.2M25.6 116.4C27 121 30 124.8 34 127.4M36.8 110.6C38.2 116.6 41.4 121.6 46 125.6" />
        {/* the underside of her hair and the back of her neck: on the mat line at rest, it shows when the head lifts */}
        <path {...fine} d="M24.4 127.8C40 128.2 62 127.8 84 128" />

        {/* her head, face up and resting level: the chin a little toward her chest */}
        <path fill={WHITE} d="M66.8 90.4L70.2 91.4C70.4 94.4 73.6 96.6 78.6 98.2C82.4 99.4 85.6 100 89.2 100.2L89 128L60 128C52 121 47.6 115 46 111.6L52 100Z" />
        <g transform="rotate(6 33.4 87.4)">
          <path fill={WHITE} d="M33.4 87.4C36.2 84.4 40 82.6 44 82.2C45.8 82 47 82.6 48 83C49.8 81.6 51.4 79.4 52.8 77.6C53.8 76.4 55.6 76.4 56 77.8C56.4 79.2 56 80.2 57 80.6C58.2 80.8 59 80.4 59.8 81C60.6 81.6 61.6 81.4 62.2 82.2C62.6 83.2 63.4 83.8 64.8 83.6C67.6 83.2 70.2 84.8 70.4 87.6L70 98L56 110C50 112 46 111 42 108C40.6 106 40.4 104 40.6 101.8C38.6 96.4 36 92 33.4 87.4Z" />
          <path {...line} d="M33.4 87.4C36.2 84.4 40 82.6 44 82.2C45.8 82 47 82.6 48 83C49.8 81.6 51.4 79.4 52.8 77.6C53.8 76.4 55.6 76.4 56 77.8C56.4 79.2 56 80.2 57 80.6C58.2 80.8 59 80.4 59.8 81C60.6 81.6 61.6 81.4 62.2 82.2C62.6 83.2 63.4 83.8 64.8 83.6C67.6 83.2 70.2 84.8 70.4 87.6" />
          {/* the closed eye and its lashes, the brow, the nostril, the ear, the jaw */}
          <path {...fine} d="M42.6 87.2C44.4 89 47.4 89 49 87.2M43.6 88.6L42.6 90M45.8 89.2L45.4 90.8M41.4 85.2C43.4 84.4 46 84.4 47.6 85.4M54.4 80.2C55 80.6 55.6 80.6 56.2 80.2" />
          <path {...fine} d="M41.6 102.6C41 108.4 46 112.4 50.6 110.6C53 109.6 52.8 106.8 51 106.2M45 105.4C45.2 107.6 47 108.6 48.6 108M55 107.8C59.6 102.4 65 95 68.2 88.6" />
        </g>
        {/* the throat, short, down to her neckline, and the side of the neck */}
        <path {...line} d="M70.2 91.4C70.4 94.4 73.6 96.6 78.6 98.2C82.4 99.4 85.6 100 89.2 100.2" />
        <path {...fine} d="M53.6 115.6C58.4 113.2 62.6 111.6 67.4 110.4" />
        </g>
      </svg>
    </div>
  );
}
