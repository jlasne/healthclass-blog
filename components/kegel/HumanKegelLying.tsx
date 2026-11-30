// Kegels lying down, drawn: the woman from belly breathing (same line, face, hair, top, leggings and mat) lies on her
// back, knees bent, feet flat, her near arm along her side with the hand flat on the mat by her hip. A Kegel does not
// show from outside, so the drawing shows it the way a teacher would: a small plum curve inside her pelvis (the brand's
// smile bar, the hammock) lifts and flattens on the squeeze, with a small rose arrow, and settles back on the let-go.
// Her body stays still.
//
// One clock: the keyframes are built from the page's cue with CueLoop's timing (a squeeze reaches the top in 0.6 s, a
// let-go settles in 1.2 s), in the same server render, so the curve in her pelvis, the words and the bar under her move
// together. Transform and opacity only, with a non-scaling stroke so the pen stays even. Under reduced motion nothing
// moves: the curve holds the top of the squeeze, with a faint dashed curve where it rests, and both words show side by side.
import type { CuePhase } from '@/lib/resources';

const INK = '#4A2433'; // plumDeep, the cat's line
const SKY = '#DCEAF6'; // skySoft
const TOP = '#F9D5DB'; // roseTint
const PLUM = '#EADBE2'; // plumTint
const HAIR = '#7C2D4B'; // plum, a few strands in her hair, and the curve in her pelvis
const WHITE = '#FFFFFF';

// the drawing's units: 354 wide (x 4 to 358), as in belly breathing. The pen: 1.6 units; the curve: 2.4
const W = 354;
const PEN = 1.6;
const ARC = 2.4;
// the curve in her pelvis: its ends at y 111.4, its middle near y 114.6. On a squeeze it rises 6 units and flattens to
// 0.4 of its sag, like the cue's bar; it scales around its own middle
const MID = { x: 211, y: 113.4 };
const LEVEL = { rest: 'translateY(0) scaleY(1)', up: 'translateY(-6px) scaleY(.4)', down: 'translateY(2px) scaleY(1.25)' } as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

function css(cls: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => r2((sec / T) * 100);
  const fade = Math.min(0.25, T / 60);
  let prev = phases[phases.length - 1].to;
  let at = 0;
  const arc = [`0%{transform:${LEVEL[prev]}}`];
  const arrow = ['0%{opacity:0}'];
  const words = phases.map(() => [] as string[]);
  phases.forEach((p, i) => {
    // CueLoop's move times: a squeeze is quick, a let-go settles slower, a breath takes the whole phase
    const move = p.to === 'up' ? Math.min(0.6, p.s) : prev === 'up' ? Math.min(1.2, p.s) : p.s * 0.9;
    if (p.to !== prev) arc.push(`${pc(at)}%{transform:${LEVEL[prev]}}`, `${pc(at + move)}%{transform:${LEVEL[p.to]}}`);
    const a = at, b = at + p.s;
    words[i].push(i === 0 ? '0%{opacity:1}' : `0%,${pc(a)}%{opacity:0}`, `${pc(i === 0 ? 0 : a + fade)}%,${pc(b - fade)}%{opacity:1}`, i === phases.length - 1 ? '100%{opacity:1}' : `${pc(b)}%,100%{opacity:0}`);
    // the arrow: in with the lift, gone before the let-go
    if (p.to === 'up') arrow.push(`${pc(a)}%{opacity:0;transform:translateY(1.5px)}`, `${pc(a + Math.min(0.6, p.s / 3))}%{opacity:1;transform:translateY(0)}`, `${pc(b - fade * 2)}%{opacity:1;transform:translateY(-1px)}`, `${pc(b)}%{opacity:0;transform:translateY(-1px)}`);
    prev = p.to;
    at = b;
  });
  arc.push(`100%{transform:${LEVEL[prev]}}`);
  arrow.push('100%{opacity:0}');
  // the words side by side in the still frame: far enough apart for the longer one
  const gap = r2(Math.max(...phases.map((p) => `${p.word} ${p.s}`.length)) * 4.6 + 8);
  const still = [
    `.${cls}{container-type:inline-size;width:100%}`,
    `.${cls} svg{display:block;width:100%;height:auto;overflow:visible}`,
    `.${cls} .hk-arc{transform-box:view-box;transform-origin:${MID.x}px ${MID.y}px}`,
    `.${cls} .hk-arc .hk-pen{stroke-width:${r2((ARC / W) * 100)}cqw}`,
    `.${cls} .hk-arc .hk-pass{stroke-width:${r2((0.9 / W) * 100)}cqw}`,
    `.${cls} .hk-arrow{transform-box:view-box}`,
    `.${cls} text{font-family:var(--hand);font-weight:700;font-size:21px;fill:${INK}}`,
    `.${cls} text tspan{fill:var(--rose-ink)}`,
    // still: the top of the squeeze (the curve up, the arrow), a faint curve where it rests, both words side by side
    `.${cls} .hk-arc{transform:${LEVEL.up}}`,
    `.${cls} [data-w="0"]{transform:translateX(${-gap}px)}`,
    `.${cls} [data-w="1"]{transform:translateX(${gap}px)}`,
  ];
  const moving = [
    `.${cls} [data-w]{transform:none;opacity:0}`,
    `.${cls} .hk-arrow,.${cls} .hk-ghost{opacity:0}`,
    `@keyframes ${cls}-a{${arc.join('')}}`,
    `@keyframes ${cls}-r{${arrow.join('')}}`,
    ...words.map((w, i) => `@keyframes ${cls}-w${i}{${w.join('')}}`),
    `.${cls} .hk-arc{animation:${cls}-a ${T}s cubic-bezier(.22,1,.36,1) infinite}`,
    `.${cls} .hk-arrow{animation:${cls}-r ${T}s ease-out infinite}`,
    ...words.map((_, i) => `.${cls} [data-w="${i}"]{animation:${cls}-w${i} ${T}s linear infinite}`),
  ];
  return `${still.join('')}@media (prefers-reduced-motion:no-preference){${moving.join('')}}`;
}

export function HumanKegelLying({ id, phases }: { id: string; phases: CuePhase[] }) {
  const cls = `hk-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const sq = phases.find((p) => p.to === 'up');
  const go = phases.find((p) => p.to !== 'up');
  const sec = (n?: number) => `${n} ${n === 1 ? 'second' : 'seconds'}`;
  const label = `A woman lies on her back on a mat, knees bent, feet flat, arms by her sides. She squeezes for ${sec(sq?.s)}: a small curve inside her pelvis lifts. She lets go for ${sec(go?.s)}: it drops back. Her body stays still. On repeat.`;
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
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M281.6 61.6C291 77 302 95 312.4 111.6" />
        {/* the knee crease, the ankle cuff, the ankle bone, the toes */}
        <path {...fine} d="M267.6 72.4C270.2 69.6 273.4 68.2 276.6 68.2M313.4 112.6C308.6 113 304 115 301.2 118.4M306.6 120C307.8 119 309.4 119 310.4 119.8M334.4 122.4C335.4 123.6 335.8 125 335.6 126.4" />

        {/* her body: white, then her top in rose tint (neckline to hem), the chest and the flat belly at rest */}
        <path fill={WHITE} d="M80 97.8C83 99.2 86 100 89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140.4 93.6 141.8 95.4 144 95.6C148.6 95.8 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 198.4 96.2L199.4 128L66 128Z" />
        <path transform={off} fill={TOP} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140.4 93.6 141.8 95.4 144 95.6C148.6 95.8 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 196.4 96C197.8 106 198.8 117 199.2 126.6L87.6 126.6C86 118 86.4 108 89 100.2Z" />
        {/* the chest, the soft dip under it, the flat belly: one stroke */}
        <path {...line} d="M89 100.2C96 98.4 102 94.6 108 91.6C114 88.6 120 85.8 126 85.2C132 84.8 136.6 87.6 139 91.4C140.4 93.6 141.8 95.4 144 95.6C148.6 95.8 152 93.8 160 93.5C168 93.3 177 93.2 184 93.5C190 93.8 193.8 95.6 198.6 96.2" />
        <path {...fine} d="M88.8 100.6C86.4 108 86 118 87.6 127.4M196.6 96.4C198 106 198.8 117 199.2 127.4" />
        {/* the pen's second pass on her chest, a hair off */}
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M110 93.4C116 90.4 121 88 126.4 87.4" />

        {/* the curve inside her pelvis: the hammock. Lifts on the squeeze, settles on the let-go */}
        <path className="hk-ghost" {...fine} stroke={HAIR} opacity={0.5} strokeDasharray="2.2 2" d="M199.8 111.4C205.4 114.6 216.6 115.4 222.2 111.4" />
        <g className="hk-arc">
          <path className="hk-pen" fill="none" stroke={HAIR} strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M199.8 111.4C205.4 114.6 216.6 115.4 222.2 111.4" />
          <path className="hk-pass" fill="none" stroke={HAIR} strokeLinecap="round" opacity={0.55} vectorEffect="non-scaling-stroke" d="M203.8 113.6C208.6 114.8 214.4 115 218.6 113.7" />
        </g>

        {/* the near arm along her side: the upper arm in a short sleeve, the elbow and the forearm on the mat */}
        <path fill={WHITE} d="M97 104C106 104.2 116 106.6 126 110.4C134 113.4 141 116.2 147.6 117.4C150 117.8 152 117.2 154.4 116.8C162 115.8 170 116.4 178 118C183 119 187.6 119.8 192 120L193 128L95 128C93 120 93.4 110 97 104Z" />
        <path transform={off} fill={TOP} d="M97 104C104 104.2 110.6 105.6 117 107.6C115 113.6 114.6 120.6 115.6 126.6L94.6 126.6C93 119 93.6 110 97 104Z" />
        <path {...line} d="M97.2 103.8C106 104.2 116 106.6 126 110.4C134 113.4 141 116.2 147.6 117.4C150 117.8 152 117.2 154.4 116.8C162 115.8 170 116.4 178 118C183 119 187.6 119.8 191.6 120" />
        <path {...line} d="M94.8 116.4C97.2 122 101 126 106 127.8" />
        <path {...fine} d="M117 107.6C115 113.6 114.6 120.6 115.6 127.4" />
        {/* the second pass on the forearm */}
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M130 114C138 117 145 119 150 119.4M158 118.4C166 117.8 174 118.6 182 120.2" />

        {/* her near hand, palm down on the mat by her hip, the fingers toward her feet. Palm down with the arm by her side, the
            thumb is on the far side, out of sight: what shows is the wrist dipping in, the back of the hand, the little finger
            in front and the next fingertip reaching past it */}
        <path fill={WHITE} d="M190 120C192 120.2 193.4 120.8 194.6 121.2C196.4 120.4 198.8 119.6 201.4 119.3C203.8 119 206.2 119.2 208 119.9C209.2 120.4 210.3 121 211.3 121.6C214.4 122 217 123.4 218.6 125.4C219.6 126.6 219.6 127.9 218.4 128.2L190 128.3Z" />
        <path {...line} d="M190.4 120C192 120.2 193.4 120.8 194.6 121.2C196.4 120.4 198.8 119.6 201.4 119.3C203.8 119 206.2 119.2 208 119.9C211 121 213.4 123 214.8 125.2C215.6 126.6 215.4 127.9 214.2 128.2" />
        <path {...line} d="M211.3 121.6C214.4 122 217 123.4 218.6 125.4C219.6 126.6 219.6 127.9 218.4 128.2" />
        {/* the wrist crease, 2 knuckles, the pen's second pass on the back of the hand */}
        <path {...fine} d="M195 121.6C194.6 122.8 194.7 124 195.2 125M203.2 119.6C203.8 120.4 205 120.7 206 120.5M207.6 120.4C208.2 121.2 209.2 121.6 210.2 121.5" />
        <path {...fine} strokeWidth={0.8} opacity={0.5} d="M197 121.4C200 120.4 203.4 120.2 206.4 120.8" />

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

        {/* the arrow: the lift */}
        <g className="hk-arrow" aria-hidden="true">
          <path {...line} stroke="var(--rose-ink)" strokeWidth={1.4} d="M216.2 104.4C215.4 102.6 215.4 100.6 216.4 98.8" />
          <path {...line} stroke="var(--rose-ink)" strokeWidth={1.4} d="M213.6 101.4C214.6 100.2 215.4 99.4 216.6 98.6C217.6 99.4 218.6 100.4 219.4 101.6" />
        </g>
      </svg>
    </div>
  );
}
