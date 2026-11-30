// The cue loop: one rep of a Kegel exercise, on repeat. The brand's curved bar (the smile, the hammock: your pelvic
// floor) lifts and flattens on a squeeze, sags a little deeper on an in-breath, and settles back on the let-go, while
// the word for each phase shows above it ("Squeeze 3 s", "Let go 3 s"). Pure CSS: each loop gets its own keyframes,
// built from the page's counts, and they only run under prefers-reduced-motion: no-preference. Under reduced motion
// the bar rests and the words stay in the line under it. Timing from the app's player: a squeeze reaches the top in
// 0.6 s, a let-go settles in 1.2 s, a breath moves the whole phase long. With a drawn person above it (belly breathing),
// the person carries the words: the loop then shows only the bar and a caption under it.
import type { CuePhase } from '@/lib/resources';
import s from './kegel.module.css';

const LEVEL = { rest: 'translateY(0) scaleY(1)', up: 'translateY(-15px) scaleY(.42)', down: 'translateY(7px) scaleY(1.28)' } as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

function keyframes(id: string, phases: CuePhase[]) {
  const T = phases.reduce((a, p) => a + p.s, 0);
  const pc = (sec: number) => r2((sec / T) * 100);
  // the bar: at each phase's start it leaves the level it was at, and reaches the phase's level after its move time
  let prev = phases[phases.length - 1].to;
  let at = 0;
  const bar: string[] = [`0%{transform:${LEVEL[prev]}}`];
  const fade = Math.min(0.18, T / 100);
  const words = phases.map(() => [] as string[]);
  phases.forEach((p, i) => {
    const move = p.to === 'up' ? Math.min(0.6, p.s) : prev === 'up' ? Math.min(1.2, p.s) : p.s * 0.9;
    if (p.to !== prev) bar.push(`${pc(at)}%{transform:${LEVEL[prev]}}`, `${pc(at + move)}%{transform:${LEVEL[p.to]}}`);
    // the word: in at the phase's start, out at its end (the first one is already in at 0%, the last still in at 100%)
    const w = words[i];
    const a = at, b = at + p.s;
    w.push(i === 0 ? '0%{opacity:1}' : `0%,${pc(a)}%{opacity:0}`, `${pc(i === 0 ? 0 : a + fade)}%,${pc(b - fade)}%{opacity:1}`, i === phases.length - 1 ? '100%{opacity:1}' : `${pc(b)}%,100%{opacity:0}`);
    prev = p.to;
    at = b;
  });
  bar.push(`100%{transform:${LEVEL[prev]}}`);
  const css = [
    `@keyframes ${id}-bar{${bar.join('')}}`,
    ...words.map((w, i) => `@keyframes ${id}-w${i}{${w.join('')}}`),
    `.${id} .${s.bar}{animation:${id}-bar ${T}s cubic-bezier(.22,1,.36,1) infinite}`,
    ...words.map((_, i) => `.${id} [data-w="${i}"]{animation:${id}-w${i} ${T}s linear infinite}`),
  ];
  return `@media (prefers-reduced-motion:no-preference){${css.join('')}}`;
}

export function CueLoop({ id, phases, words = true, caption }: { id: string; phases: CuePhase[]; words?: boolean; caption?: string }) {
  const cls = `kq-${id.replace(/[^a-z0-9-]/gi, '')}`;
  const said = phases.map((p, i) => `${i ? p.word.toLowerCase() : p.word} ${p.s} ${p.s === 1 ? 'second' : 'seconds'}`).join(' then ');
  return (
    <div className={`${s.cue} ${cls}`}>
      <style dangerouslySetInnerHTML={{ __html: keyframes(cls, phases) }} />
      {words && (
        <div className={s.words} aria-hidden="true">
          {phases.map((p, i) => (
            <span key={i} data-w={i} className={s.word}>{p.word} <b>{p.s} s</b></span>
          ))}
        </div>
      )}
      {/* with a drawn person above, her label already says the timing: the bar is then decoration */}
      <svg className={s.svg} viewBox="0 0 320 92" {...(caption ? { 'aria-hidden': true } : { role: 'img', 'aria-label': `${said}. On repeat.` })}>
        {/* the resting line, faint, so the lift reads against it */}
        <path className={s.ghost} d="M26 38C96 75 222 77 294 37" />
        <g className={s.bar}>
          <path d="M26 38C96 75 222 77 294 37" />
          {/* a second pass of the pen over the middle, a hair off: the hand-drawn line */}
          <path className={s.pass} d="M70 57C122 72 196 73 250 58" />
        </g>
      </svg>
      {caption ? (
        <p className={s.caption}>{caption}</p>
      ) : (
        <ol className={s.legend} aria-label="One rep">
          {phases.map((p, i) => (
            <li key={i}>{p.word} {p.s} s</li>
          ))}
        </ol>
      )}
    </div>
  );
}
