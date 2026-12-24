// Knee to chest stretch, drawn: the woman of the lying march (HumanTaMarch.tsx, through HumanObliquePress.tsx: same line,
// face, hair, top, leggings and mat) on her back, 1 foot flat. She holds her near thigh from behind and draws the knee
// toward her chest, holds it there, then eases it off. Her head, trunk and far leg stay still.
//
// A real body, no stretching: every part turns around a joint. The thigh turns around the hip, the shin and its foot
// around the knee, more bent as the knee comes in. The hand holds the back of the thigh, so it rides in the thigh's
// group. The arm follows the hand: the elbow sits where a circle of the upper arm's length around the shoulder meets a
// circle of the forearm's length around the wrist, on the mat side. So the arm is long while the knee is away, and the
// elbow comes down to the mat as she draws it in. The thigh is clipped inside her belly, as in the oblique press.
//
// One clock: the keyframes are built from the page's cue (the same phases and total as CueLoop), in the same server
// render, so her knee, the words and the smile bar under it move together. The first phase draws the knee in, the last
// eases it off, and it stays in between: 0.9 of the phase, eased and sampled every 0.1 s. Transform and opacity only.
// No hammock: the pelvic floor rests. Under reduced motion nothing moves: the knee in, the arrow, a faint dashed leg
// where the hold starts, and the words side by side.
import type { CuePhase } from '@/lib/resources';

const INK = '#4A2433'; // plumDeep, the cat's line
const SKY = '#DCEAF6'; // skySoft
const TOP = '#F9D5DB'; // roseTint
const PLUM = '#EADBE2'; // plumTint
const HAIR = '#7C2D4B'; // plum, a few strands in her hair, and the pelvic floor
const WHITE = '#FFFFFF';

const W = 354;
const PEN = 1.6;
type Pt = [number, number];
// the joints as drawn: H the hip, K the knee (the march leg), S the shoulder, E the elbow, R the wrist (an arm on the mat)
const H: Pt = [212, 112];
const K: Pt = [270, 64];
const S: Pt = [102, 114];
const E: Pt = [152, 120.4];
const R: Pt = [199, 122.6];
// the thigh's and the shin's turn from the march leg, the knee away and the knee in (negative: up, toward her head)
const THIGH = [-73, -91];
const SHIN = [-42, -53];
// the wrist once the knee is in, on the near side of the thigh; it turns with the thigh around the hip
const GRIP: Pt = [186.4, 88.6];
const r2 = (n: number) => Math.round(n * 100) / 100;
const DEG = 180 / Math.PI;
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ang = (a: Pt, b: Pt) => Math.atan2(b[1] - a[1], b[0] - a[0]) * DEG;
const UPPER = dist(S, E);
const FORE = dist(E, R);
const turn = (p: Pt, c: Pt, deg: number): Pt => {
  const t = deg / DEG, x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)];
};
// the elbow for a wrist: the solution on the mat side
function elbow(w: Pt): Pt {
  const d = Math.min(dist(S, w), UPPER + FORE - 0.01);
  const x = (UPPER * UPPER - FORE * FORE + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, UPPER * UPPER - x * x));
  const ux = (w[0] - S[0]) / d, uy = (w[1] - S[1]) / d;
  return [S[0] + x * ux - h * uy, S[1] + x * uy + h * ux];
}
// the transforms at f (0 the knee away, 1 the knee in), each a rotation around its joint written out
const around = (from: Pt, to: Pt, deg: number) => `translate(${r2(to[0])}px,${r2(to[1])}px) rotate(${r2(deg)}deg) translate(${-from[0]}px,${-from[1]}px)`;
function tf(f: number) {
  const th = THIGH[0] + (THIGH[1] - THIGH[0]) * f;
  const k = turn(K, H, th);
  const w = turn(GRIP, H, th - THIGH[1]);
  const e = elbow(w);
  return {
    thigh: around(H, H, th),
    shin: around(K, k, SHIN[0] + (SHIN[1] - SHIN[0]) * f),
    hand: around(H, H, th - THIGH[1]),
    upper: around(S, S, ang(S, e) - ang(S, E)),
    fore: around(E, e, ang(e, w) - ang(E, R)),
  };
}
const PARTS = ['thigh', 'shin', 'hand', 'upper', 'fore'] as const;

function css(cls: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => Math.round((sec / T) * 1e5) / 1e3;
  const fade = Math.min(0.25, T / 60);
  const start = phases.map((_, i) => phases.slice(0, i).reduce((a, p) => a + p.s, 0));
  const n = phases.length;

  // the knee: in during the first phase, off during the last, sampled every 0.1 s while it moves, eased
  const ease = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;
  const frames: [number, number][] = [];
  const move = (a: number, s: number, from: number, to: number) => {
    const steps = Math.max(2, Math.ceil((s * 0.9) / 0.1));
    for (let k = 0; k <= steps; k++) frames.push([a + (s * 0.9 * k) / steps, from + (to - from) * ease(k / steps)]);
  };
  move(0, phases[0].s, 0, 1);
  move(start[n - 1], phases[n - 1].s, 1, 0);
  frames.push([T, 0]);
  const all = frames.map(([t, f]) => [pc(t), tf(f)] as const);
  const part = (key: (typeof PARTS)[number]) => all.map(([t, m]) => `${t}%{transform:${m[key]}}`).join('');

  // the arrow: in as the knee starts, there while it holds, gone before it eases off; the words, one per phase
  const off = start[n - 1];
  const arrow = `0%{opacity:0;transform:translate(3px,-3px)}${pc(0.6)}%{opacity:1;transform:none}${pc(off - 0.5)}%{opacity:1;transform:none}${pc(off)}%,100%{opacity:0;transform:none}`;
  const words = phases.map((p, i) => {
    const a = start[i], b = a + p.s;
    return [i === 0 ? '0%{opacity:1}' : `0%,${pc(a)}%{opacity:0}`, `${pc(i === 0 ? 0 : a + fade)}%,${pc(b - fade)}%{opacity:1}`, i === n - 1 ? '100%{opacity:1}' : `${pc(b)}%,100%{opacity:0}`].join('');
  });

  // still: the words side by side, apart by their length
  const gap = r2(Math.max(...phases.map((p) => `${p.word} ${p.s}`.length)) * 4.6 + 8);
  const still = [
    `.${cls}{width:100%}`,
    `.${cls} svg{display:block;width:100%;height:auto;overflow:visible}`,
    `.${cls} .kc-j{transform-box:view-box;transform-origin:0 0}`,
    `.${cls} .kc-arrow{transform-box:fill-box}`,
    `.${cls} text{font-family:var(--hand);font-weight:700;font-size:21px;fill:${INK}}`,
    `.${cls} text tspan{fill:var(--rose-ink)}`,
    // still: the knee in; the faint leg where the hold starts
    ...PARTS.map((k) => `.${cls} .kc-${k}{transform:${tf(1)[k]}}`),
    `.${cls} .kc-g-thigh{transform:${tf(0).thigh}}`,
    `.${cls} .kc-g-shin{transform:${tf(0).shin}}`,
    ...phases.map((_, i) => `.${cls} [data-w="${i}"]{transform:translateX(${r2((i - (n - 1) / 2) * gap * 2)}px)}`),
  ];
  const moving = [
    `.${cls} [data-w]{transform:none;opacity:0}`,
    `.${cls} .kc-arrow,.${cls} .kc-ghost{opacity:0}`,
    ...PARTS.map((k) => `@keyframes ${cls}-${k}{${part(k)}}.${cls} .kc-${k}{animation:${cls}-${k} ${T}s linear infinite}`),
    `@keyframes ${cls}-r{${arrow}}.${cls} .kc-arrow{animation:${cls}-r ${T}s ease-out infinite}`,
    ...words.map((w, i) => `@keyframes ${cls}-w${i}{${w}}.${cls} [data-w="${i}"]{animation:${cls}-w${i} ${T}s linear infinite}`),
  ];
  return `${still.join('')}@media (prefers-reduced-motion:no-preference){${moving.join('')}}`;
}

export function HumanKneeToChest({ id, phases }: { id: string; phases: CuePhase[] }) {
  const cls = `kc-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const sec = (n: number) => `${n} ${n === 1 ? 'second' : 'seconds'}`;
  // the label, from the cue: the knee in, the hold, the ease off
  const said = [
    'A woman lies on her back on a mat, 1 knee bent with the foot flat. She holds the back of her other thigh, foot off the mat.',
    ...phases.map((p, i) =>
      i === 0 ? `She draws that knee toward her chest for ${sec(p.s)}.`
        : i === phases.length - 1 ? `She eases it off for ${sec(p.s)}.`
          : `She holds it there for ${sec(p.s)}.`,
    ),
    'Her head and back stay on the mat. On repeat.',
  ].join(' ');
  const line = { fill: 'none', stroke: INK, strokeWidth: PEN, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const fine = { ...line, strokeWidth: 1.15 };
  const pass = { ...fine, strokeWidth: 0.8, opacity: 0.5 };
  const off = 'translate(1.5 1.5)'; // the fills sit a little off their line
  // the march leg in 2 parts: the shin with its foot, the thigh. Once still behind (the far leg), once turned (the near leg)
  const shin = (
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
    </>
  );
  // the knee's round end: as the march leg, and further round for the near leg, whose knee bends more
  const CAP = 'A11.5 11.5 0 0 1 280.15 58.6';
  const CAP_IN = 'A11.5 11.5 0 0 1 281.4 65.6';
  const thigh = (cap: string) => (
    <>
      {/* the thigh in leggings: its hip end on the trunk's hip, its knee end over the shin's */}
      <path fill={WHITE} d={`M201.8 99.7C220.2 82.6 240.6 67.8 262.7 55.1${cap}L270 64L266.6 75C253.2 93.1 238.6 109.8 222.2 124.3L212 112Z`} />
      <path transform={off} fill={PLUM} d={`M201.8 99.7C220.2 82.6 240.6 67.8 262.7 55.1${cap}L270 64L266.6 75C253.2 93.1 238.6 109.8 222.2 124.3L209.6 114.4L199.6 101.4Z`} />
      {cap === CAP_IN && <circle fill={PLUM} cx="270" cy="64" r="10.6" />}
      <path {...line} d={`M202.4 99.2C220.2 82.6 240.6 67.8 262.7 55.1${cap}`} />
      <path {...line} d="M266.6 75C253.2 93.1 238.6 109.8 222 124.5" />
      <path {...fine} d="M267.6 72.4C270.2 69.6 273.4 68.2 276.6 68.2" />
      <path {...pass} d="M215 91.6C228 81 243 70.6 258.6 61.4" />
    </>
  );
  return (
    <div className={cls}>
      <style dangerouslySetInnerHTML={{ __html: css(cls, phases) }} />
      <svg viewBox={`4 -3 ${W} 143`} role="img" aria-label={said}>
        <defs>
          {/* everything but the inside of her belly, left of the hip and under the belly line: the lifted thigh hides there */}
          <clipPath id={`${cls}-hip`}>
            <path clipRule="evenodd" d="M0 -10H360V140H0ZM150 95.8C162 95.4 176 95.4 184 95.7C190 96 193.8 97.8 198.6 98.4C203 98.7 207 98.5 212.4 98.2L212 112L212 140L150 140Z" />
          </clipPath>
        </defs>

        {/* the words: one per phase, in the same place; still, side by side */}
        <g aria-hidden="true">
          {phases.map((p, i) => (
            <text key={i} data-w={i} x="181" y="17" textAnchor="middle">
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

        {/* her far leg, knee bent, foot flat, still */}
        {shin}
        {thigh(CAP)}

        {/* her trunk, from under her chest to her hips, still: her top in rose tint to the hem, then her leggings; the
            round of her hip and her bottom; her back */}
        <path fill={WHITE} d="M128 89.6C134 91.4 139 93.8 142.4 96C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 198.6 96.2C203 96.5 207 96.3 212 96A16 16 0 0 1 212 128L110 128L114 104Z" />
        <path transform={off} fill={TOP} d="M128 91.4C134 92.8 139 94.6 142.4 96C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 196.4 96C197.8 106 198.8 117 199.2 126.6L112 126.6L114 104Z" />
        <path transform={off} fill={PLUM} d="M196.8 96.2C203 96.5 207 96.3 212 96A16 16 0 0 1 212 128L199.2 127.6C198.8 117 198 106 196.8 96.2Z" />
        <path {...line} d="M130 90.2C135 92 139.6 94.4 142.6 96.1C148.6 95.9 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 198.6 96.2C203 96.5 207 96.3 212.4 96A16 16 0 0 1 222.4 99.6" />
        <path {...fine} d="M196.6 96.4C198 106 198.8 117 199.2 127.4" />
        <path {...line} d="M112 127.6C140 127.9 172 127.5 200 127.9C204 128 208 128.1 212 128A16 16 0 0 0 226 120A16 16 0 0 0 224.4 101.8" />
        <path {...pass} d="M150 126.2C170 126 188 126.4 206 126.6" />

        {/* her chest and shoulders: still, on the mat. Its right edge has no line: the trunk carries on under it */}
        <path fill={WHITE} d="M80 97.8C83 99.2 86 100 89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.4 96L130 128L66 128Z" />
        <path transform={off} fill={TOP} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.4 96L131 126.6L87.6 126.6C86 118 86.4 108 89 100.2Z" />
        <path {...line} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.6 96.2" />
        <path {...fine} d="M88.8 100.6C86.4 108 86 118 87.6 127.4" />
        <path {...pass} d="M104 91.4C110 88.4 117 85.6 124 84.4" />

        {/* where the hold starts: a faint dashed leg, shown in the still frame only */}
        <g className="kc-ghost" aria-hidden="true" opacity={0.45}>
          <path className="kc-j kc-g-thigh" {...fine} strokeDasharray="2.4 2.2" d="M240.6 67.8C247.6 63.2 255 59.2 262.7 55.1A11.5 11.5 0 0 1 281.4 65.6" />
          <path className="kc-j kc-g-shin" {...fine} strokeDasharray="2.4 2.2" d="M280.15 58.6C290 76 304 98 314.6 115.6" />
        </g>

        {/* the near leg: the shin and its foot around the knee, the thigh around the hip, clipped inside her belly */}
        <g clipPath={`url(#${cls}-hip)`}>
          <g className="kc-j kc-shin">{shin}</g>
          <g className="kc-j kc-thigh">{thigh(CAP_IN)}</g>
        </g>

        {/* the pull: 2 short rose strokes, from the knee toward her chest */}
        <g className="kc-arrow" aria-hidden="true">
          <path {...line} stroke="var(--rose-ink)" d="M145.4 55.4C142.4 59 139.6 62.6 137.2 66.8" />
          <path {...line} stroke="var(--rose-ink)" d="M136.8 62.4C136.8 63.8 137 65.4 137.2 66.8C138.6 66.2 140 65.4 141.2 64.4" />
        </g>

        {/* the near arm: the upper arm around the shoulder, a short sleeve, the round elbow; the forearm around the elbow */}
        <g className="kc-j kc-upper">
          <path fill={WHITE} d="M97 104C108 104.6 124 108.4 140 111.8C144 112.6 148 113.2 152 113.4A7 7 0 0 1 152 127.4C138 127.9 122 128 106 127.8C101 126 97.2 122 94.8 116.4C94.4 112 95.2 107.6 97 104Z" />
          <path transform="translate(.4 1)" fill={TOP} d="M97 104C104 104.2 110.6 105.6 117 107.6C115 113.6 114.6 120.6 115.6 126.6L104.6 126.6C100 124.6 96.8 121 94.8 116.4C94.4 112 95.2 107.6 97 104Z" />
          <path {...line} d="M97.2 103.8C108 104.6 124 108.4 140 111.8C144 112.6 148 113.2 152 113.4A7 7 0 0 1 152 127.4C138 127.9 122 128 106 127.8C101 126 97.2 122 94.8 116.4" />
          <path {...fine} d="M117 107.6C115 113.6 114.6 120.6 115.6 127.4" />
          <path {...pass} d="M120 106.6C129 108.2 138 110.2 147 111.6" />
        </g>
        <g className="kc-j kc-fore">
          <path fill={WHITE} d="M152 113.4C168 114.2 184 116.2 199 118A4.6 4.6 0 0 1 199 127.2C184 127.8 168 128 152 127.4Z" />
          <path {...line} d="M152 113.4C168 114.2 184 116.2 199 118M199 127.2C184 127.8 168 128 152 127.4" />
          <path {...pass} d="M160 112.8C170 113.4 180 114.6 190 115.8" />
        </g>
        {/* the hand, around the back of the thigh: the thumb toward the knee, the fingers over the edge */}
        <g className="kc-j kc-hand">
          <g transform={`translate(${GRIP[0]} ${GRIP[1]}) rotate(-42)`}>
            <path fill={WHITE} d="M0 -4.6C2 -5 3.4 -5.6 4.6 -7.2C6 -9.4 7.4 -11.8 9.4 -12.8C11.2 -13.4 12.2 -11.8 11.4 -10.2C10.4 -8.4 9.8 -7 9.8 -5.6C12.6 -5.8 15.6 -5.8 17.6 -5.2C19.6 -4.4 20.2 -2.6 19.4 -1.4C20.6 -0.4 20.6 1.4 19.4 2.2C20 3.4 19.4 4.8 17.8 5.2C12 6 6 5.4 0 4.6A4.6 4.6 0 0 1 0 -4.6Z" />
            <path {...line} strokeWidth={1.4} d="M0 -4.6C2 -5 3.4 -5.6 4.6 -7.2C6 -9.4 7.4 -11.8 9.4 -12.8C11.2 -13.4 12.2 -11.8 11.4 -10.2C10.4 -8.4 9.8 -7 9.8 -5.6C12.6 -5.8 15.6 -5.8 17.6 -5.2C19.6 -4.4 20.2 -2.6 19.4 -1.4C20.6 -0.4 20.6 1.4 19.4 2.2C20 3.4 19.4 4.8 17.8 5.2C12 6 6 5.4 0 4.6" />
            <path {...fine} d="M19.2 -1.4C16.8 -1.8 14.6 -1.8 12.4 -1.5M19.2 2.2C16.8 1.8 14.8 1.8 12.8 2" />
          </g>
        </g>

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
