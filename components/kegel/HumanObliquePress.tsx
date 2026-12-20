// Oblique press (isometric oblique), drawn: the woman of the lying march (HumanTaMarch.tsx, itself the woman of the
// bridge: same line, face, hair, top, leggings, mat, arm and hammock) on her back, knees bent. Her near knee is up, hip
// and knee at 90 degrees: the near leg of the march, turned 52 degrees as one piece around the hip (the march knee is
// bent about 90 degrees, so the thigh stands straight up and the shin lies level). Her far leg stays bent, foot flat:
// a copy of the march leg, behind the trunk. Her opposite (far) arm is the march arm turned 40 degrees around the
// shoulder, behind her chest and her near thigh, so the hand meets the front of the lifted knee. Her near arm, head
// and shoulders stay on the mat.
//
// An isometric hold: nothing moves. The hand and the knee press into each other (a rose arrow along the forearm,
// into the knee) while the hammock in her pelvis lifts for the light Kegel the page offers, then both let go. The pose
// is set by rotations around joints only (hip, shoulder); no limb is stretched. The lifted thigh is clipped where it
// would show inside her belly, so its front line meets the belly line at the hip crease and covers it from there to the hip.
//
// One clock: the keyframes are built from the page's cue (the same phases and total as CueLoop), in the same server
// render, so the hammock, the arrow, the words and the smile bar under it move together. Transform and opacity only.
// The hammock follows CueLoop's timing (up in 0.6 s, let go in 1.2 s). Under reduced motion nothing moves: the hammock
// lifted, the arrow, and both words side by side.
import type { CuePhase } from '@/lib/resources';

const INK = '#4A2433'; // plumDeep, the cat's line
const SKY = '#DCEAF6'; // skySoft
const TOP = '#F9D5DB'; // roseTint
const PLUM = '#EADBE2'; // plumTint
const HAIR = '#7C2D4B'; // plum, a few strands in her hair, and the pelvic floor
const WHITE = '#FFFFFF';

const W = 354;
const PEN = 1.6;
// the hip and the shoulder, where the lifted leg and the far arm turn, and by how much (negative: up, toward her head)
const HIP = [212, 112] as const;
const LEG = -52;
const SHOULDER = [101, 111] as const;
const ARM = -40;
const r2 = (n: number) => Math.round(n * 100) / 100;

// the pelvic floor: flattens toward her head on a lift, sags a little on an in-breath (as the cue's levels)
const PF = { rest: 'scaleX(1)', up: 'scaleX(.4)', down: 'scaleX(1.3)' } as const;

function css(cls: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => r2((sec / T) * 100);
  const fade = Math.min(0.25, T / 60);
  const start = phases.map((_, i) => phases.slice(0, i).reduce((a, p) => a + p.s, 0));
  const up = phases.map((p) => p.to === 'up');
  const n = phases.length;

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
    // the arrow: in with the press, there while it holds, gone before the let-go
    if (p.to === 'up' && prev !== 'up') {
      let j = i;
      while (j + 1 < n && up[j + 1]) j++;
      const e = start[j] + phases[j].s;
      arrow.push(`${pc(a)}%{opacity:0;transform:translateX(-3px)}`, `${pc(a + Math.min(0.6, p.s))}%{opacity:1;transform:translateX(0)}`, `${pc(e - fade * 2)}%{opacity:1;transform:translateX(1.5px)}`, `${pc(e)}%{opacity:0;transform:translateX(1.5px)}`);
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
    `.${cls} .op-pf{transform-box:fill-box;transform-origin:0 50%}`,
    `.${cls} .op-pf path{stroke-width:${r2((2.4 / W) * 100)}cqw}`, // the pelvic floor: 2.4 units, a little bolder than the pen
    `.${cls} .op-arrow{transform-box:fill-box}`,
    `.${cls} text{font-family:var(--hand);font-weight:700;font-size:21px;fill:${INK}}`,
    `.${cls} text tspan{fill:var(--rose-ink)}`,
    // still: the pelvic floor lifted, the arrow
    `.${cls} .op-pf{transform:${PF.up}}`,
    ...(n === 2
      ? [`.${cls} [data-w="0"]{transform:translateX(${-gap}px)}`, `.${cls} [data-w="1"]{transform:translateX(${gap}px)}`]
      : phases.map((_, i) => `.${cls} [data-w="${i}"]{transform:translateX(${r2((i - (n - 1) / 2) * gap * 2)}px)}`)),
  ];
  const moving = [
    `.${cls} [data-w]{transform:none;opacity:0}`,
    `.${cls} .op-arrow{opacity:0}`,
    `@keyframes ${cls}-p{${pf.join('')}}`,
    `@keyframes ${cls}-r{${arrow.join('')}}`,
    ...words.map((w, i) => `@keyframes ${cls}-w${i}{${w.join('')}}`),
    `.${cls} .op-pf{animation:${cls}-p ${T}s cubic-bezier(.22,1,.36,1) infinite}`,
    `.${cls} .op-arrow{animation:${cls}-r ${T}s ease-out infinite}`,
    ...words.map((_, i) => `.${cls} [data-w="${i}"]{animation:${cls}-w${i} ${T}s linear infinite}`),
  ];
  return `${still.join('')}@media (prefers-reduced-motion:no-preference){${moving.join('')}}`;
}

export function HumanObliquePress({ id, phases }: { id: string; phases: CuePhase[] }) {
  const cls = `op-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const sec = (n: number) => `${n} ${n === 1 ? 'second' : 'seconds'}`;
  // the label, from the cue: each press and each let-go
  const said = [
    'A woman lies on her back on a mat, knees bent. Her near knee is lifted, hip and knee at 90 degrees, and her opposite hand rests on the front of that knee.',
    ...phases.map((p) =>
      p.to === 'up'
        ? `She presses her hand into the knee for ${sec(p.s)}, and the knee presses back and barely moves. A small curve inside her pelvis rises toward her head.`
        : `She lets go for ${sec(p.s)}.`,
    ),
    'Her head and shoulders stay down. On repeat.',
  ].join(' ');
  const line = { fill: 'none', stroke: INK, strokeWidth: PEN, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const fine = { ...line, strokeWidth: 1.15 };
  const pass = { ...fine, strokeWidth: 0.8, opacity: 0.5 };
  const off = 'translate(1.5 1.5)'; // the fills sit a little off their line
  // the leg of the march, knee bent: once still behind (the far leg), once turned up around the hip (the near leg)
  const leg = (
    <>
      {/* the foot: bare, flat on the mat when the leg is down */}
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
    </>
  );
  // the arm of the march, long, palm down: once still on the mat (the near arm), once turned up to the knee (the far arm)
  const arm = (
    <>
      <path fill={WHITE} d="M97 104C108 104.6 124 108.4 140 111.8C146 113 150 113.4 154 113.6C168 114.6 184 116.6 198 118.2C204 118.8 210 119.8 215 121.6C219 123 222.6 125 224.6 126.8C225.6 127.8 224.8 128.4 223.2 128.3L106 128C101 126 97.2 122 94.8 116.4C94.4 112 95.2 107.6 97 104Z" />
      <path transform={off} fill={TOP} d="M97 104C104 104.2 110.6 105.6 117 107.6C115 113.6 114.6 120.6 115.6 126.6L94.6 126.6C93 119 93.6 110 97 104Z" />
      <path {...line} d="M97.2 103.8C108 104.6 124 108.4 140 111.8C146 113 150 113.4 154 113.6C168 114.6 184 116.6 198 118.2C204 118.8 210 119.8 215 121.6C219 123 222.6 125 224.6 126.8C225.6 127.8 224.8 128.4 223 128.3" />
      <path {...line} d="M94.8 116.4C97.2 122 101 126 106 127.8" />
      <path {...fine} d="M117 107.6C115 113.6 114.6 120.6 115.6 127.4" />
      {/* the elbow, the wrist, the knuckles and the fingers */}
      <path {...fine} d="M148.6 124.8C151.4 126 154.4 126.6 157.4 126.8M209.6 120.4C210.2 121.4 211.4 122 212.6 122M211.6 124.4C214.6 125.2 217.4 126.6 219.6 128.2" />
      <path {...pass} d="M120 106.6C134 109.2 150 112.6 166 113.8" />
    </>
  );
  return (
    <div className={cls}>
      <style dangerouslySetInnerHTML={{ __html: css(cls, phases) }} />
      <svg viewBox={`4 10 ${W} 130`} role="img" aria-label={said}>
        <defs>
          {/* everything but the inside of her belly, left of the hip and under the belly line: the lifted thigh hides there */}
          <clipPath id={`${cls}-hip`}>
            <path clipRule="evenodd" d="M0 0H360V140H0ZM150 94.8C162 94.4 176 94.4 184 94.7C190 95 193.8 96.8 198.6 97.4C203 97.7 207 97.5 212.4 97.2L212 112L212 140L150 140Z" />
          </clipPath>
        </defs>

        {/* the words: one per phase, in the same place; still, side by side */}
        <g aria-hidden="true">
          {phases.map((p, i) => (
            <text key={i} data-w={i} x="100" y="44" textAnchor="middle">
              {p.word} <tspan>{p.s}</tspan>
            </text>
          ))}
        </g>

        {/* the mat */}
        <path transform={off} fill={SKY} d="M12 128.4C80 127.4 160 128.8 230 127.8S320 128.6 350 128.2C354.6 128.4 355.2 135.4 350.4 136.1C270 136.7 110 135.5 13 136.3C8 136.1 7.6 128.8 12 128.4Z" />
        <path {...line} d="M12 128.4C80 127.4 160 128.8 230 127.8S320 128.6 350 128.2C354.6 128.4 355.2 135.4 350.4 136.1C270 136.7 110 135.5 13 136.3C8 136.1 7.6 128.8 12 128.4" />
        <path {...pass} d="M44 129.8C110 129.2 190 130 300 129.4" />

        {/* her hair, around the back of her head and a little on the mat */}
        <path transform={off} fill={PLUM} d="M33.4 87.6C30 85.6 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.4 24.6 128L60 128C52 121 47.6 115 46 111.6C42 110 40.4 106 40.6 101.8C38.6 96.4 36 92 33.4 87.6Z" />
        <path {...line} d="M33.6 87.4C30 85.4 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.2 24.4 127.8" />
        <path {...fine} d="M33.4 87.8C36.4 92.4 39.2 97 40.6 101.8M46.4 112C49 117.6 53.6 123 59.6 127.6" />
        <path {...fine} stroke={HAIR} strokeWidth={0.9} d="M27.4 89.4C22.4 93.4 19.8 100 19.8 107.6M33.2 91.6C28.2 95.4 25.6 101.6 25.8 108.8M38.4 98.6C34.6 102.6 33.2 108.4 34.2 114.6M21.8 113.4C23 118.6 25.6 123 29.4 126.4M30.4 116.6C32.4 121.4 35.6 124.8 40 127.4M42 116.4C44.4 120.8 48 124.4 52.4 127.2" />
        <path {...pass} d="M31.6 86.4C27.8 85.2 23 86.4 19.8 90.4C15.6 95.8 15 104 16.6 111.8" />
        <path {...fine} d="M30.6 89.6C25.6 92.6 22.6 99 22.4 106.4M36 94.2C31 97.6 28.6 104 29 111.2M25.6 116.4C27 121 30 124.8 34 127.4M36.8 110.6C38.2 116.6 41.4 121.6 46 125.6" />

        {/* her far arm, the opposite one: turned around the shoulder, from behind her chest up to the front of the lifted
            knee; the hand hides behind the near thigh */}
        <g transform={`rotate(${ARM} ${SHOULDER[0]} ${SHOULDER[1]})`}>
          {arm}
          {/* off the mat, the underside of the arm shows: its line, from the armpit to the heel of the hand */}
          <path {...line} d="M106 127.8C130 128.4 160 127.6 190 128.2C202 128.4 212 128 222.4 128.3" />
        </g>

        {/* her far leg, knee bent, foot flat, behind her hip: hidden by the near leg until that one lifts */}
        {leg}

        {/* her trunk, from under her chest to her hips, still: her top in rose tint to the hem, then her leggings; the
            round of her hip and her bottom; her back */}
        <path fill={WHITE} d="M128 89.6C134 91.4 139 93.8 142.4 96C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 198.6 96.2C203 96.5 207 96.3 212 96A16 16 0 0 1 212 128L110 128L114 104Z" />
        <path transform={off} fill={TOP} d="M128 91.4C134 92.8 139 94.6 142.4 96C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 196.4 96C197.8 106 198.8 117 199.2 126.6L112 126.6L114 104Z" />
        <path transform={off} fill={PLUM} d="M196.8 96.2C203 96.5 207 96.3 212 96A16 16 0 0 1 212 128L199.2 127.6C198.8 117 198 106 196.8 96.2Z" />
        <path {...line} d="M130 90.2C135 92 139.6 94.4 142.6 96.1C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 198.6 96.2C203 96.5 207 96.3 212.4 96A16 16 0 0 1 222.4 99.6" />
        <path {...fine} d="M196.6 96.4C198 106 198.8 117 199.2 127.4" />
        <path {...line} d="M112 127.6C140 127.9 172 127.5 200 127.9C204 128 208 128.1 212 128A16 16 0 0 0 226 120A16 16 0 0 0 228 111.8" />
        <path {...pass} d="M150 126.2C170 126 188 126.4 206 126.6" />

        {/* her chest and shoulders: still, on the mat. Its right edge has no line: the trunk carries on under it */}
        <path fill={WHITE} d="M80 97.8C83 99.2 86 100 89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.4 96L130 128L66 128Z" />
        <path transform={off} fill={TOP} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.4 96L131 126.6L87.6 126.6C86 118 86.4 108 89 100.2Z" />
        <path {...line} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.6 96.2" />
        <path {...fine} d="M88.8 100.6C86.4 108 86 118 87.6 127.4" />
        <path {...pass} d="M104 91.4C110 88.4 117 85.6 124 84.4" />

        {/* the near leg, thigh straight up and shin level: the march leg turned around the hip, clipped inside her belly */}
        <g clipPath={`url(#${cls}-hip)`}>
          <g transform={`rotate(${LEG} ${HIP[0]} ${HIP[1]})`}>{leg}</g>
        </g>

        {/* her pelvic floor: a small plum hammock across the bottom of her pelvis, sagging toward her feet. With the
            press it flattens toward her head. Drawn over the thigh, like an x-ray */}
        <g aria-hidden="true">
          <g className="op-pf">
            <path fill="none" stroke={HAIR} strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M205.4 100.6C212 104.8 212.6 114.4 205.4 118.4" />
          </g>
          {/* the press: 2 short rose strokes under the forearm, along it, into the knee */}
          <g transform="translate(190.6 70) rotate(-33.5)">
            <g className="op-arrow">
              <path {...line} stroke="var(--rose-ink)" d="M-10.2 0.2C-6.8 -0.6 -3.4 -0.6 0 0" />
              <path {...line} stroke="var(--rose-ink)" d="M-3 -3C-2 -2 -1 -1 0 0C-1.2 1 -2.4 2 -3.4 3" />
            </g>
          </g>
        </g>

        {/* the near arm, long by her side on the mat, palm down: a short sleeve, the elbow, the hand. Still */}
        {arm}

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

      </svg>
    </div>
  );
}
