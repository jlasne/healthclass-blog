// Pelvic tilt, drawn: the woman of Kegels lying down (same line, face, hair, top, leggings, mat and hammock) on her
// back, knees bent, feet flat. Her near arm is the approved arm of 360 breathing (the elbow on the mat, the hand on the
// side of her lower ribs), so the low back shows: with the arm along her side, the forearm would hide it. At rest her
// low back arches a little off the mat (a small gap). On the tilt the pelvis rocks back around the hip: the gap closes
// as the low back flattens onto the mat, the belly draws in a little, and the hammock in her pelvis lifts and rocks
// with it, with a small rose arrow pressing down over her belly. On the let-go it all settles back. The legs stay put.
//
// One clock: the keyframes are built from the page's cue in the same server render, with CueLoop's total, so she, the
// words and the bar under her move together. The tilt is a small body movement: 1 s (the gap, the belly) and 0.6 s for
// the hammock; the let-go settles in 1.2 s. Transform and opacity only: the gap and the belly are soft shapes that
// scale around the line their ends sit on, with a non-scaling stroke so the pen stays even. No limb moves or scales.
// Under reduced motion nothing moves: the top of the tilt (the gap closed, the belly in, the hammock up, the arrow),
// faint dashed lines where the back, the belly and the hammock rest, and both words side by side.
import type { CuePhase } from '@/lib/resources';

const INK = '#4A2433'; // plumDeep, the cat's line
const SKY = '#DCEAF6'; // skySoft
const TOP = '#F9D5DB'; // roseTint
const PLUM = '#EADBE2'; // plumTint
const HAIR = '#7C2D4B'; // plum, a few strands in her hair, and the curve in her pelvis
const WHITE = '#FFFFFF';

// the drawing's units: 354 wide (x 4 to 358). The pen: 1.6 units; the hammock: 2.4
const W = 354;
const PEN = 1.6;
const ARC = 2.4;
// the gap under her low back: its ends on the mat top (y 128.3), 5.5 units high at rest, closed on the tilt
const GAP = { y0: 128.3, up: 0.04 };
// the belly: its ends on y 96, about 2.8 units high at rest; on the tilt it draws in to 0.4 of that
const BELLY = { y0: 96, up: 0.4 };
// the hammock: lifts 5 units, rocks 6 degrees with the pelvis and flattens, around its own middle
const MID = { x: 211, y: 113.4 };
const ARCUP = 'translateY(-5px) rotate(-6deg) scaleY(.45)';
const r2 = (n: number) => Math.round(n * 100) / 100;

function css(cls: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => r2((sec / T) * 100);
  const fade = Math.min(0.25, T / 60);
  const lv = (u: boolean) => ({
    gap: `transform:scaleY(${u ? GAP.up : 1})`,
    belly: `transform:scaleY(${u ? BELLY.up : 1})`,
    arc: `transform:${u ? ARCUP : 'translateY(0) rotate(0deg) scaleY(1)'}`,
  });
  const up = (p: CuePhase) => p.to === 'up';
  let prev = up(phases[phases.length - 1]);
  let at = 0;
  const k = { gap: [`0%{${lv(prev).gap}}`], belly: [`0%{${lv(prev).belly}}`], arc: [`0%{${lv(prev).arc}}`] };
  const arrow = ['0%{opacity:0}'];
  const words = phases.map(() => [] as string[]);
  phases.forEach((p, i) => {
    const u = up(p);
    if (u !== prev) {
      // the tilt: 1 s for the back and the belly, 0.6 s for the hammock; the let-go settles in 1.2 s
      const body = u ? Math.min(1, p.s) : Math.min(1.2, p.s);
      const lift = u ? Math.min(0.6, p.s) : Math.min(1.2, p.s);
      (['gap', 'belly'] as const).forEach((n) => k[n].push(`${pc(at)}%{${lv(prev)[n]}}`, `${pc(at + body)}%{${lv(u)[n]}}`));
      k.arc.push(`${pc(at)}%{${lv(prev).arc}}`, `${pc(at + lift)}%{${lv(u).arc}}`);
    }
    const a = at, b = at + p.s;
    words[i].push(i === 0 ? '0%{opacity:1}' : `0%,${pc(a)}%{opacity:0}`, `${pc(i === 0 ? 0 : a + fade)}%,${pc(b - fade)}%{opacity:1}`, i === phases.length - 1 ? '100%{opacity:1}' : `${pc(b)}%,100%{opacity:0}`);
    // the arrow: in with the tilt, gone before the let-go
    if (u) arrow.push(`${pc(a)}%{opacity:0;transform:translateY(-1.5px)}`, `${pc(a + Math.min(0.6, p.s / 3))}%{opacity:1;transform:translateY(0)}`, `${pc(b - fade * 2)}%{opacity:1;transform:translateY(1px)}`, `${pc(b)}%{opacity:0;transform:translateY(1px)}`);
    prev = u;
    at = b;
  });
  (['gap', 'belly', 'arc'] as const).forEach((n) => k[n].push(`100%{${lv(prev)[n]}}`));
  arrow.push('100%{opacity:0}');
  // the words side by side in the still frame: far enough apart for the longer one
  const gap = r2(Math.max(...phases.map((p) => `${p.word} ${p.s}`.length)) * 4.6 + 8);
  const ease = 'cubic-bezier(.45,.05,.55,.95)';
  const still = [
    `.${cls}{container-type:inline-size;width:100%}`,
    `.${cls} svg{display:block;width:100%;height:auto;overflow:visible}`,
    `.${cls} .pt-gap{transform-box:view-box;transform-origin:0 ${GAP.y0}px}`,
    `.${cls} .pt-belly{transform-box:view-box;transform-origin:0 ${BELLY.y0}px}`,
    `.${cls} .pt-pen{stroke-width:${r2((PEN / W) * 100)}cqw}`,
    `.${cls} .pt-arc{transform-box:view-box;transform-origin:${MID.x}px ${MID.y}px}`,
    `.${cls} .pt-arc .pt-apen{stroke-width:${r2((ARC / W) * 100)}cqw}`,
    `.${cls} .pt-arc .pt-pass{stroke-width:${r2((0.9 / W) * 100)}cqw}`,
    `.${cls} .pt-arrow{transform-box:view-box}`,
    `.${cls} text{font-family:var(--hand);font-weight:700;font-size:21px;fill:${INK}}`,
    `.${cls} text tspan{fill:var(--rose-ink)}`,
    // still: the top of the tilt, faint lines where the back, the belly and the hammock rest, both words side by side
    `.${cls} .pt-gap{transform:scaleY(${GAP.up})}`,
    `.${cls} .pt-belly{transform:scaleY(${BELLY.up})}`,
    `.${cls} .pt-arc{transform:${ARCUP}}`,
    `.${cls} [data-w="0"]{transform:translateX(${-gap}px)}`,
    `.${cls} [data-w="1"]{transform:translateX(${gap}px)}`,
  ];
  const moving = [
    `.${cls} [data-w]{transform:none;opacity:0}`,
    `.${cls} .pt-arrow,.${cls} .pt-ghost{opacity:0}`,
    `@keyframes ${cls}-g{${k.gap.join('')}}`,
    `@keyframes ${cls}-b{${k.belly.join('')}}`,
    `@keyframes ${cls}-a{${k.arc.join('')}}`,
    `@keyframes ${cls}-r{${arrow.join('')}}`,
    ...words.map((w, i) => `@keyframes ${cls}-w${i}{${w.join('')}}`),
    `.${cls} .pt-gap{animation:${cls}-g ${T}s ${ease} infinite}`,
    `.${cls} .pt-belly{animation:${cls}-b ${T}s ${ease} infinite}`,
    `.${cls} .pt-arc{animation:${cls}-a ${T}s cubic-bezier(.22,1,.36,1) infinite}`,
    `.${cls} .pt-arrow{animation:${cls}-r ${T}s ease-out infinite}`,
    ...words.map((_, i) => `.${cls} [data-w="${i}"]{animation:${cls}-w${i} ${T}s linear infinite}`),
  ];
  return `${still.join('')}@media (prefers-reduced-motion:no-preference){${moving.join('')}}`;
}

export function HumanPelvicTilt({ id, phases }: { id: string; phases: CuePhase[] }) {
  const cls = `pt-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const tilt = phases.find((p) => p.to === 'up');
  const go = phases.find((p) => p.to !== 'up');
  const sec = (n?: number) => `${n} ${n === 1 ? 'second' : 'seconds'}`;
  const label = `A woman lies on her back on a mat, knees bent, feet flat, a hand on the side of her ribs. Her low back arches a little off the mat. She tilts for ${sec(tilt?.s)}: her low back flattens onto the mat, her belly draws in and a small curve inside her pelvis lifts. She lets go for ${sec(go?.s)}: her back arches a little again. On repeat.`;
  const line = { fill: 'none', stroke: INK, strokeWidth: PEN, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const fine = { ...line, strokeWidth: 1.15 };
  const off = 'translate(1.5 1.5)'; // the fills sit a little off their line
  return (
    <div className={cls}>
      <style dangerouslySetInnerHTML={{ __html: css(cls, phases) }} />
      <svg viewBox={`4 24 ${W} 116`} role="img" aria-label={label}>
        {/* the words: one per phase, in the same place; still, side by side */}
        <g aria-hidden="true">
          {phases.map((p, i) => (
            <text key={i} data-w={i} x="172" y="47" textAnchor="middle">
              {p.word} <tspan>{p.s}</tspan>
            </text>
          ))}
        </g>

        {/* the mat */}
        <path transform={off} fill={SKY} d="M12 128.4C80 127.4 160 128.8 230 127.8S320 128.6 350 128.2C354.6 128.4 355.2 135.4 350.4 136.1C270 136.7 110 135.5 13 136.3C8 136.1 7.6 128.8 12 128.4Z" />
        <path {...line} d="M12 128.4C80 127.4 160 128.8 230 127.8S320 128.6 350 128.2C354.6 128.4 355.2 135.4 350.4 136.1C270 136.7 110 135.5 13 136.3C8 136.1 7.6 128.8 12 128.4" />

        {/* a second pass of the pen, a hair off, on the mat and the thigh: the hand-drawn line */}
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M44 129.8C110 129.2 190 130 300 129.4M223 93.6C236 84 246 73.6 254.4 64.4" />

        {/* her hair, around the back of her head and a little on the mat */}
        <path transform={off} fill={PLUM} d="M33.4 87.6C30 85.6 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.4 24.6 128L60 128C52 121 47.6 115 46 111.6C42 110 40.4 106 40.6 101.8C38.6 96.4 36 92 33.4 87.6Z" />
        <path {...line} d="M33.6 87.4C30 85.4 24.4 86 20.6 90.4C15.6 96.4 14.6 106 16.4 114C17.8 120.6 20.6 125.2 24.4 127.8" />
        <path {...fine} d="M33.4 87.8C36.4 92.4 39.2 97 40.6 101.8M46.4 112C49 117.6 53.6 123 59.6 127.6" />
        <path {...fine} stroke={HAIR} strokeWidth={0.9} d="M27.4 89.4C22.4 93.4 19.8 100 19.8 107.6M33.2 91.6C28.2 95.4 25.6 101.6 25.8 108.8M38.4 98.6C34.6 102.6 33.2 108.4 34.2 114.6M21.8 113.4C23 118.6 25.6 123 29.4 126.4M30.4 116.6C32.4 121.4 35.6 124.8 40 127.4M42 116.4C44.4 120.8 48 124.4 52.4 127.2" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M31.6 86.4C27.8 85.2 23 86.4 19.8 90.4C15.6 95.8 15 104 16.6 111.8" />
        <path {...fine} d="M30.6 89.6C25.6 92.6 22.6 99 22.4 106.4M36 94.2C31 97.6 28.6 104 29 111.2M25.6 116.4C27 121 30 124.8 34 127.4M36.8 110.6C38.2 116.6 41.4 121.6 46 125.6" />

        {/* the near leg in leggings: the thigh, the knee up, the shin, the bare foot flat on the mat */}
        <path fill={WHITE} d="M196 96C203 96.4 207 96.6 211 95.6C222 91 240 74 256 58C260 54 266 51 271 52.4C275 53.6 278 55.6 280 58.6C290 76 304 98 314.6 115.4C322 117.6 332 120.4 340 124.2C342.8 125.4 342.6 128 339 128.2L302 128C298.2 127 298.6 122.6 301 119.6C297 113 292 106 286 98C279 88 272 80 266 75.6C256 88 242 108 230 120C224 125.6 216 127.8 206 128L196 128Z" />
        <path transform={off} fill={PLUM} d="M197 96C203 96.4 207 96.6 211 95.6C222 91 240 74 256 58C260 54 266 51 271 52.4C275 53.6 278 55.6 280 58.6C290 76 304 98 313.4 112.6C308.6 113 304 115 301.2 118.4C297 112 292 106 286 98C279 88 272 80 266 75.6C256 88 242 108 230 120C224 125.6 216 127.6 206 127.6L199.4 127.6C199 116 198.4 106 197 96Z" />
        <path {...line} d="M198.4 96C203 96.4 207 96.6 211 95.6C222 91 240 74 256 58C260 54 266 51 271 52.4C275 53.6 278 55.6 280 58.6C290 76 304 98 314.6 115.6" />
        <path {...line} d="M314.6 115.4C322 117.6 332 120.4 340 124.2C342.8 125.4 342.6 128 339 128.2L303 128.1C298.4 127.4 298.4 122.6 301.2 119.6" />
        <path {...line} d="M266 75.4C272 80 279 88 286 98C292 106 297 113 301.2 119.8" />
        <path {...line} d="M266.4 75.6C256 88 242 108 230 120C224 125.6 216 127.6 207 128" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M281.6 61.6C291 77 302 95 312.4 111.6M152.2 120.6C147.8 111.6 140 98 132 86" />
        {/* the knee crease, the ankle cuff, the ankle bone, the toes */}
        <path {...fine} d="M267.6 72.4C270.2 69.6 273.4 68.2 276.6 68.2M313.4 112.6C308.6 113 304 115 301.2 118.4M306.6 120C307.8 119 309.4 119 310.4 119.8M334.4 122.4C335.4 123.6 335.8 125 335.6 126.4" />

        {/* her body: white, then her top in rose tint (neckline to hem) */}
        <path fill={WHITE} d="M80 97.8C83 99.2 86 100 89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.4 96L198.4 96L199.4 128L66 128Z" />
        <path transform={off} fill={TOP} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.4 96L196.4 96C197.8 106 198.8 117 199.2 126.6L87.6 126.6C86 118 86.4 108 89 100.2Z" />
        <path {...line} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140 93.4 141 95 142.6 96.2" />
        <path {...fine} d="M88.8 100.6C86.4 108 86 118 87.6 127.4M196.6 96.4C198 106 198.8 117 199.2 127.4" />

        {/* the front of her belly: draws in a little on the tilt, its 2 ends stay on the line at y 96 */}
        <g className="pt-belly">
          <path fill={WHITE} d="M142.4 96C145.8 94.8 149.6 93.6 155.4 93.2C163 93 173 93.2 184 93.6C190 93.9 193.8 95.6 198.4 96.2L198.4 101L152 101L142.4 96.8Z" />
          <path transform={off} fill={TOP} d="M139.9 96C143.8 94.8 148.1 93.6 153.9 93.2C161.5 93 171.5 93.2 182.5 93.6C188.5 93.9 192.3 95.6 194.9 96L194.9 101L139.9 101Z" />
          <path className="pt-pen" {...line} vectorEffect="non-scaling-stroke" d="M142.4 96C145.8 94.8 149.6 93.6 155.4 93.2C163 93 173 93.2 184 93.6C190 93.9 193.8 95.6 198.6 96.2" />
        </g>

        {/* a faint line where the belly rests: shown in the still frame only, above the drawn-in belly */}
        <path className="pt-ghost" {...fine} opacity={0.45} strokeDasharray="2.4 2.2" d="M145.4 94.8C149.6 93.6 155 93.2 162 93.1C170 93 178 93.2 186 93.7" />

        {/* the small gap under her low back: her back arches a little off the mat at rest. On the tilt the pelvis rocks
            back around the hip and the low back flattens onto the mat, so the gap closes (a scaleY around the mat top) */}
        <path className="pt-ghost" {...fine} opacity={0.45} strokeDasharray="2.4 2.2" d="M150 127.8C157 126.2 166 122.8 176 122.4C185 122.2 191.8 125 197.4 127.8" />
        <g className="pt-gap">
          <path fill="var(--bg)" d="M150 127.8C157 126.2 166 122.8 176 122.4C185 122.2 191.8 125 197.4 127.8L197.4 127.7L150 127.7Z" />
          <path className="pt-pen" {...line} vectorEffect="non-scaling-stroke" d="M150 127.8C157 126.2 166 122.8 176 122.4C185 122.2 191.8 125 197.4 127.8" />
        </g>

        {/* the curve inside her pelvis: the hammock. Lifts and rocks a little with the pelvis on the tilt, settles on the let-go */}
        <path className="pt-ghost" {...fine} stroke={HAIR} opacity={0.5} strokeDasharray="2.2 2" d="M199.8 111.4C205.4 114.6 216.6 115.4 222.2 111.4" />
        <g className="pt-arc">
          <path className="pt-apen" fill="none" stroke={HAIR} strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M199.8 111.4C205.4 114.6 216.6 115.4 222.2 111.4" />
          <path className="pt-pass" fill="none" stroke={HAIR} strokeLinecap="round" opacity={0.55} vectorEffect="non-scaling-stroke" d="M203.8 113.6C208.6 114.8 214.4 115 218.6 113.7" />
        </g>

        {/* the near arm: the upper arm along her side in a short sleeve, the elbow on the mat */}
        <path fill={WHITE} d="M97 104C108 104.6 124 110.4 140.4 118C145 120.4 152 120.6 154 123.6C154 126.4 152 128 148.6 128L95 128C93 120 93.4 110 97 104Z" />
        <path transform={off} fill={TOP} d="M97 104C104 104.2 110.6 105.6 117 107.6C115 113.6 114.6 120.6 115.6 126.6L94.6 126.6C93 119 93.6 110 97 104Z" />
        <path {...line} d="M97.2 103.8C108 104.6 124 110.2 140.2 117.8" />
        <path {...line} d="M94.8 116.4C97.2 122 101 126 106 127.8" />
        <path {...fine} d="M117 107.6C115 113.6 114.6 120.6 115.6 127.4" />

        {/* the near forearm: from the elbow on the mat, up and in toward her side. It points away from us, toward her
            ribs, so it shows short. Round cap at the elbow, on the mat */}
        <path fill={WHITE} d="M144 118.4C147.6 115.8 151.2 113.4 154.6 111.4L161.6 115.6C158.4 119 155 122.6 151.6 126.4C149.8 128.2 146.8 128.6 144.2 127.6C140.6 126 140.6 120.6 144 118.4Z" />
        <path {...line} d="M144 118.4C147.6 115.8 151.2 113.4 154.8 111.2" />
        <path {...line} d="M151.6 126.4C155 122.6 158.4 119 161.6 115.6" />
        <path {...line} d="M144 118.4C140.6 120.6 140.6 126 144.2 127.6C146.8 128.6 149.8 128.2 151.6 126.4" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M145.8 120C148.8 117.8 151.8 115.8 154.8 114" />

        {/* the near hand, flat on the side of her lower ribs: the back of the hand, fingers together and pointing up toward
            the front of her body, the thumb tucked along the near edge. Still: her ribs widen toward us, under it */}
        <path fill={WHITE} d="M154.6 111.4C153.2 110.4 152.6 108.8 153.2 107.6C153.8 106.4 155.4 106 156.6 105.8C157.6 103.6 159 100.8 160.4 98.4C161 97.2 161.6 96.2 162.4 95.8C163.6 95.2 165.4 95.6 166.6 96.6C168 97.6 169.4 99.2 170.2 100.8C170.8 102 170.6 103.2 169.8 104C168.8 106 166.2 109.4 164.6 112C163.6 113.6 162.6 114.8 161.6 115.6Z" />
        <path {...line} d="M154.6 111.4C153.2 110.4 152.6 108.8 153.2 107.6C153.8 106.4 155.4 106 156.6 105.8C157.6 103.6 159 100.8 160.4 98.4C161 97.2 161.6 96.2 162.4 95.8C163.6 95.2 165.4 95.6 166.6 96.6C168 97.6 169.4 99.2 170.2 100.8C170.8 102 170.6 103.2 169.8 104C168.8 106 166.2 109.4 164.6 112C163.6 113.6 162.6 114.8 161.6 115.6" />
        {/* the lines between the fingers, the thumb's crease, the wrist */}
        <path {...fine} d="M164.2 95.6C163.2 97.4 162.2 99.2 161.4 100.6M167.2 97.4C166.2 99.2 165.2 100.8 164.4 102.4M169.4 100C168.4 101.8 167.4 103.4 166.6 105M156.4 106.2C156 107.6 156 109 156.6 110.2M155.4 112.6C157.4 113.6 159.4 114.4 161.2 114.8" />

        {/* her head, face up and resting level: the chin a little toward her chest. The forehead, the nose, the lips, the chin */}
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

        {/* the arrow: down over her belly, the low back pressing into the mat */}
        <g className="pt-arrow" aria-hidden="true">
          <path {...line} stroke="var(--rose-ink)" strokeWidth={1.4} d="M176.4 78.6C175.6 81.8 175.6 85 176.6 88.4" />
          <path {...line} stroke="var(--rose-ink)" strokeWidth={1.4} d="M173.4 85.6C174.6 86.8 175.6 87.8 176.7 88.8C177.8 87.6 178.8 86.4 179.8 85" />
        </g>
      </svg>
    </div>
  );
}
