// Hand-drawn bits for the proposals, in plain plum ink: the curved bar (the logo's smile, the hammock) and a small
// arrow. Drawn on the server with rough.js and a fixed seed, so every build draws the same line.
import rough from 'roughjs';
import s from './hand.module.css';

const gen = rough.generator();
const paths = (d: ReturnType<typeof gen.curve>) => gen.toPaths(d).map((p) => p.d.replace(/-?\d+\.\d+/g, (n) => (Math.round(+n * 10) / 10).toString()));

// the curved bar: a soft smile, wide or short
export function HandBar({ width = 160, seed = 3, className, sag = 0.16 }: { width?: number; seed?: number; className?: string; sag?: number }) {
  const W = 200, H = 40, dip = 6 + sag * 120;
  const d = paths(gen.curve([[4, 8], [W * 0.3, 8 + dip * 0.8], [W * 0.5, 8 + dip], [W * 0.7, 8 + dip * 0.8], [W - 4, 8]], { seed, roughness: 0.7, bowing: 1, strokeWidth: 2.6 }));
  return (
    <svg className={className ? `${s.bar} ${className}` : s.bar} viewBox={`0 0 ${W} ${H}`} width={width} height={(width * H) / W} aria-hidden="true" focusable="false">
      {d.map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}

// a straight hand line, for rules between parts of a page
export function HandRule({ seed = 7, className }: { seed?: number; className?: string }) {
  const d = paths(gen.line(2, 6, 598, 6, { seed, roughness: 0.9, bowing: 0.8, strokeWidth: 1.6 }));
  return (
    <svg className={className ? `${s.rule} ${className}` : s.rule} viewBox="0 0 600 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {d.map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}

// a small arrow pointing right, for a link
export function HandArrow({ seed = 11, className }: { seed?: number; className?: string }) {
  const body = paths(gen.curve([[3, 13], [16, 10], [30, 12]], { seed, roughness: 0.6, strokeWidth: 2 }));
  const head = paths(gen.linearPath([[23, 5], [31, 12], [23, 19]], { seed: seed + 1, roughness: 0.6, strokeWidth: 2 }));
  return (
    <svg className={className ? `${s.arrow} ${className}` : s.arrow} viewBox="0 0 34 24" width={26} height={18} aria-hidden="true" focusable="false">
      {[...body, ...head].map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}

// the one call to action on every proposal: "Get the free letters", to /letters (where the signup form is)
export function Cta({ fine, className }: { fine?: string; className?: string }) {
  return (
    <div className={className}>
      <a className={s.cta} href="/letters">Get the free letters</a>
      {fine && <p className={s.fine}>{fine}</p>}
    </div>
  );
}

// Dr. Kivlin's headshot: round, with a thin plum ring. The size is set inline so the global img { height: auto }
// cannot stretch a portrait photo (bio.webp is 960x1152) into an oval: object-fit crops it inside a true circle.
export function Face({ size = 56, src = '/media/dana/avatar.webp', className }: { size?: number; src?: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className ? `${s.face} ${className}` : s.face} src={src} alt="Dr. Kivlin" width={size} height={size} style={{ width: size, height: size }} />
  );
}
