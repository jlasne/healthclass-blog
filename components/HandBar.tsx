// The curved bar, hand-drawn: the logo's smile and the hammock (the pelvic floor). Drawn on the server with rough.js
// and a fixed seed, so every build draws the same line. With `draw`, the ink runs left to right once the page opens
// (only when the reader allows motion: reduced motion shows the finished line at once).
import rough from 'roughjs';
import s from './hand-bar.module.css';

const gen = rough.generator();

export function HandBar({ width = 160, seed = 3, sag = 0.16, draw = false, className }: { width?: number; seed?: number; sag?: number; draw?: boolean; className?: string }) {
  const W = 200, H = 40, dip = 6 + sag * 120;
  const d = gen
    .toPaths(gen.curve([[4, 8], [W * 0.3, 8 + dip * 0.8], [W * 0.5, 8 + dip], [W * 0.7, 8 + dip * 0.8], [W - 4, 8]], { seed, roughness: 0.7, bowing: 1, strokeWidth: 2.6 }))
    .map((p) => p.d.replace(/-?\d+\.\d+/g, (n) => (Math.round(+n * 10) / 10).toString()));
  const cls = [s.bar, draw ? s.draw : '', className ?? ''].filter(Boolean).join(' ');
  return (
    <svg className={cls} viewBox={`0 0 ${W} ${H}`} width={width} height={(width * H) / W} aria-hidden="true" focusable="false">
      {d.map((p, i) => <path key={i} d={p} pathLength={1} />)}
    </svg>
  );
}
