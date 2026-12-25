'use client';
// "Do it with me": the exercise as a guided set, at the top of a Kegel exercise page. A drawn woman does the
// move (the app's drawings, or the page's own as children: its CSS loop then follows this clock), the app's diagram shows her pelvic floor and bladder from the side, and the count runs until the set is done.
// Before Start it plays the move on repeat, without counting. One clock drives both drawings and the words. All the
// page's text stays under it, in the HTML. Nothing is sent or saved.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { CuePhase } from '@/lib/resources';
import type { Guide } from './guides';
import s from './guided.module.css';

// ---- the diagram, seen from the side (geometry of the app's player: the pubic bone, the tailbone, the bladder)
const A = [110, 184], B = [238.5, 176.5];
const ANG = Math.atan2(B[1] - A[1], B[0] - A[0]);
const MX = (A[0] + B[0]) / 2, MY = (A[1] + B[1]) / 2, HS = Math.hypot(B[0] - A[0], B[1] - A[1]) / 2;
const pt = (x: number, y: number) => `${(MX + x * Math.cos(ANG) - y * Math.sin(ANG)).toFixed(2)} ${(MY + x * Math.sin(ANG) + y * Math.cos(ANG)).toFixed(2)}`;
const ham = (S: number) => `M${pt(-HS, 0)} C${pt(-HS * 0.42, S / 0.75)} ${pt(HS * 0.52, S / 0.75)} ${pt(HS, 0)}`;
const band = (S: number) => `${ham(S)} C${pt(HS * 0.5, (S + 7) / 0.75)} ${pt(-HS * 0.44, (S + 7) / 0.75)} ${pt(-HS, 0)} Z`;
const SAG = { rest: 24, up: 9, down: 28 } as const;   // how far the pelvic floor hangs below the line between the bones

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const smooth = (x: number) => { const c = clamp(x); return c * c * (3 - 2 * c); };
const r1 = (n: number) => Math.round(n * 10) / 10;

type Mode = 'idle' | 'ready' | 'run' | 'rest' | 'done';
const READY = 5;

const STAY: number[] = [];

export function GuidedMove({ slug, phases, guide, children }: { slug: string; phases: CuePhase[]; guide: Guide; children?: ReactNode }) {
  const { art, move = STAY, hints, reps, sets = 1, rest = 0, unit = 'rep', inside } = guide;
  const one = phases.reduce((a, p) => a + p.s, 0);
  const total = one * reps * sets + rest * (sets - 1);
  const [mode, setMode] = useState<Mode>('idle');
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [view, setView] = useState({ phase: 0, rep: 1, set: 1, left: phases[0].s });

  const root = useRef<HTMLDivElement>(null);
  const imgs = useRef<(HTMLImageElement | null)[]>([]);
  const own = useRef<SVGPathElement>(null);
  const her = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null), fill = useRef<SVGPathElement>(null), organs = useRef<SVGGElement>(null), bar = useRef<HTMLElement>(null);
  const clock = useRef({ t: 0, last: 0, key: '' });
  const audio = useRef<AudioContext | null>(null);
  const soundOn = useRef(false);

  const beep = useCallback((hz: number) => {
    if (!soundOn.current) return;
    try {
      const c = audio.current ?? new AudioContext(); audio.current = c;
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = hz; g.gain.setValueAtTime(0.07, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.22);
      o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.24);
    } catch { /* no sound here: the screen still leads */ }
  }, []);

  // the page's own drawn woman: her CSS loop, held at second t of the rep
  const pose = useCallback((t: number) => {
    if (art) return;
    her.current?.getAnimations?.({ subtree: true }).forEach((a) => { if (a.playState !== 'paused') a.pause(); a.currentTime = t * 1000; });
  }, [art]);

  // draw one moment: f the move (0 to 1), S the sag of her pelvic floor
  const draw = useCallback((f: number, S: number) => {
    const n = art?.frames.length ?? 0;
    if (n > 1) {
      const t = f * (n - 1), i = Math.min(n - 2, Math.floor(t));
      imgs.current.forEach((el, k) => { if (el) el.style.opacity = String(k === 0 ? 1 : k <= i ? 1 : k === i + 1 ? r1(smooth((t - i - 0.3) / 0.4) * 100) / 100 : 0); });
    }
    // her pelvic floor on this frame: its own curve per frame (pfs), or the first frame's, which fades as the next one comes
    let g = art?.pf, seen = n > 1 ? clamp(1 - smooth((f * (n - 1) - 0.3) / 0.4)) : 1;
    if (art?.pfs) {
      const i = Math.max(0, Math.min(n - 2, Math.floor(f * (n - 1)))), k = smooth((f * (n - 1) - i - 0.3) / 0.4), a = art.pfs[i], b = art.pfs[i + 1];
      g = a && b ? a.map((x, j) => x + (b[j] - x) * k) : a ?? b ?? undefined;
      seen = a && b ? 1 : a ? 1 - k : b ? k : 0;
    }
    if (own.current && !g) own.current.style.opacity = '0';
    if (own.current && g) {
      const mx = (g[0] + g[4]) / 2, my = (g[1] + g[5]) / 2, dx = g[2] - mx, dy = g[3] - my, L = Math.hypot(dx, dy) || 1;
      const pf = S <= SAG.rest ? (SAG.rest - S) / (SAG.rest - SAG.up) : -(S - SAG.rest) / (SAG.down - SAG.rest);
      const up = pf >= 0 ? -pf * (L * 0.35 + 8) : -pf * 4, k = pf >= 0 ? 1 - pf * 0.6 : 1 - pf * 0.3, ux = (dx / L) * up, uy = (dy / L) * up;
      own.current.setAttribute('d', `M${r1(g[0] + ux)} ${r1(g[1] + uy)}Q${r1(mx + dx * k + ux)} ${r1(my + dy * k + uy)} ${r1(g[4] + ux)} ${r1(g[5] + uy)}`);
      own.current.style.opacity = String(seen);
    }
    line.current?.setAttribute('d', ham(S));
    fill.current?.setAttribute('d', band(S));
    organs.current?.setAttribute('transform', `translate(0 ${((S - SAG.rest) * 0.9).toFixed(2)})`);
  }, [art]);

  // one rep at time t: which phase, how far the move is, where the pelvic floor sits
  const at = useCallback((t: number, still: boolean) => {
    let i = 0, a = 0;
    while (i < phases.length - 1 && t >= a + phases[i].s) { a += phases[i].s; i++; }
    const p = phases[i], q = phases[(i + phases.length - 1) % phases.length], k = t - a;
    const from = move[(i + phases.length - 1) % phases.length] ?? 0, to = move[i] ?? 0;
    const dur = p.to === 'up' ? Math.min(0.6, p.s) : q.to === 'up' ? Math.min(1.6, p.s) : p.s * 0.95;
    return {
      i, left: Math.max(1, Math.ceil(p.s - k)),
      f: still ? to : from + (to - from) * ease(k / (p.s * 0.92)),
      S: still ? SAG[p.to] : SAG[q.to] + (SAG[p.to] - SAG[q.to]) * ease(k / dur),
    };
  }, [phases, move]);

  useEffect(() => {
    if (mode === 'done' || paused) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (mode === 'idle' && still) return;
    const c = clock.current;
    let raf = 0, seen = true;
    c.last = 0;
    const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; });
    if (root.current) io.observe(root.current);
    const show = (key: string, v: { phase: number; rep: number; set: number; left: number }) => { if (c.key !== key) { c.key = key; setView(v); } };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      // a hidden tab stops the clock; a long gap never skips a rep
      const dt = c.last ? Math.min(0.25, (now - c.last) / 1000) : 0;
      c.last = now;
      if (mode === 'idle' && !seen) return;
      c.t += dt;
      if (mode === 'idle') {
        const x = at(c.t % one, false);
        draw(x.f, x.S); pose(c.t % one);
        show(`i${x.i}`, { phase: x.i, rep: 1, set: 1, left: phases[x.i].s });
        return;
      }
      if (mode === 'ready') {
        draw(0, SAG.rest); pose(0);
        const left = Math.ceil(READY - c.t);
        if (left <= 0) { c.t = 0; c.key = ''; beep(660); setMode('run'); return; }
        show(`r${left}`, { phase: 0, rep: 1, set: 1, left });
        return;
      }
      const set = Math.min(sets, Math.floor(c.t / (one * reps + rest)) + 1);
      const inSet = c.t - (set - 1) * (one * reps + rest);
      if (bar.current) bar.current.style.width = `${clamp(c.t / total) * 100}%`;
      if (c.t >= total) { draw(0, SAG.rest); pose(0); beep(880); setMode('done'); return; }
      if (inSet >= one * reps) {
        draw(0, SAG.rest); pose(0);
        const left = Math.ceil(one * reps + rest - inSet);
        if (mode !== 'rest') setMode('rest');
        show(`z${set}${left}`, { phase: 0, rep: reps, set, left });
        return;
      }
      if (mode === 'rest') { setMode('run'); beep(660); return; }
      const rep = Math.floor(inSet / one) + 1, x = at(inSet - (rep - 1) * one, still);
      draw(x.f, x.S); pose(inSet - (rep - 1) * one);
      const before = c.key.split('.');
      const key = `${set}.${rep}.${x.i}.${x.left}`;
      if (c.key !== key && (before[2] !== String(x.i) || before[1] !== String(rep))) beep(phases[x.i].to === 'up' ? 660 : 440);
      show(key, { phase: x.i, rep, set, left: x.left });
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [mode, paused, at, draw, pose, beep, one, phases, reps, rest, sets, total]);

  // keep the screen on while a set runs (where the browser allows it)
  const busy = (mode === 'ready' || mode === 'run' || mode === 'rest') && !paused;
  useEffect(() => {
    if (!busy || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null, off = false;
    navigator.wakeLock.request('screen').then((l) => { if (off) l.release(); else lock = l; }).catch(() => {});
    return () => { off = true; lock?.release().catch(() => {}); };
  }, [busy]);

  const start = () => { clock.current = { t: 0, last: 0, key: '' }; setPaused(false); setMode('ready'); setView({ phase: 0, rep: 1, set: 1, left: READY }); };
  const stop = () => { clock.current = { t: 0, last: 0, key: '' }; setPaused(false); setMode('idle'); };
  const p = phases[view.phase];
  const word = mode === 'ready' ? 'Get ready' : mode === 'rest' ? 'Rest' : mode === 'done' ? 'Done' : p.word;
  const hint = mode === 'ready' ? 'Get into position.' : mode === 'rest' ? `Set ${view.set} done. Breathe easy.` : mode === 'done' ? `${reps * sets} ${unit}s, nice work.` : hints[view.phase];
  const mins = total < 90 ? `${total} seconds` : `about ${Math.round(total / 60)} minutes`;
  const live = mode !== 'idle' && mode !== 'done';
  const pf0 = art?.pfs?.[0] ?? art?.pf;

  return (
    <div ref={root} className={`tool ${s.guide}`} data-tool={`guide-${slug}`} data-mode={mode}>
      <div className="tool__top">
        <h2 className={`tool__t ${s.t}`}>Do it with me</h2>
        <span className="tool__step">{live ? `${unit === 'breath' ? 'Breath' : 'Rep'} ${view.rep} of ${reps}${sets > 1 ? ` · Set ${view.set} of ${sets}` : ''}` : `${reps} ${unit}s${sets > 1 ? `, ${sets} sets` : ''} · ${mins}`}</span>
      </div>
      <div className="tool__bar" aria-hidden="true" style={{ visibility: live ? 'visible' : 'hidden' }}><i ref={bar} style={{ width: 0, transition: 'none' }} /></div>

      <div className={s.top}>
        <figure className={s.inside}>
          <svg viewBox="78 92 200 142" role="img" aria-label="The pelvic floor from the side, a curved line from the pubic bone to the tailbone, with the bladder on top.">
            <path ref={fill} className={s.band} d={band(SAG.rest)} />
            <path className={s.bone} transform="rotate(-28 98 166)" d="M98 144 A8 8 0 0 1 106 152 V180 A8 8 0 0 1 90 180 V152 A8 8 0 0 1 98 144 Z" />
            <path className={s.bone} d="M252 97 C256 94 262 92 268 92 C275 108 276 130 266 150 C260 162 250 171 240 177 C238.5 176 238 174.5 239 173 C247 165 253 155 256 143 C259 129 258 111 252 97 Z" />
            <g ref={organs}>
              <path className={s.urO} d="M137.5 190 C137 202 134.5 214 130 227" /><path className={s.urI} d="M137.5 190 C137 202 134.5 214 130 227" />
              <path className={s.bladder} d="M138 194.5 C125 191 115 179 115 163 C115 141 133 125 158 125 C183 125 201 139 201 159 C201 177 192 192 178 198.5 C165 202.5 150 201 138 194.5 Z" />
              <path className={s.shine} d="M124.5 160 C124.5 147 133.5 136.5 147.5 133.5" />
            </g>
            <path ref={line} className={s.floor} d={ham(SAG.rest)} />
          </svg>
        </figure>
        <div className={s.say}>
          <b aria-live={live ? 'polite' : 'off'}>{word}</b>
          <span className={s.num} aria-hidden="true">{mode === 'done' ? '✓' : view.left}</span>
          <p>{paused ? 'Paused.' : hint}</p>
        </div>
      </div>

      {art ? (
        <div className={s.her} style={{ aspectRatio: `1264 / ${art.h}` }} data-tall={art.h > 600 ? '' : undefined}>
          {art.frames.map((n, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} ref={(el) => { imgs.current[i] = el; }} src={`/moves/${art.key}-${n}.jpg`} width={900} height={Math.round((art.h * 900) / 1264)}
              alt={i === 0 ? art.alt : ''} aria-hidden={i > 0 || undefined} style={{ opacity: i ? 0 : 1 }} decoding="async" fetchPriority={i ? 'auto' : 'high'} />
          ))}
          {pf0 && <svg viewBox={`0 ${art.y} 1264 ${art.h}`} aria-hidden="true"><path ref={own} d={`M${pf0[0]} ${pf0[1]}Q${pf0[2]} ${pf0[3]} ${pf0[4]} ${pf0[5]}`} strokeWidth={art.pw} /></svg>}
        </div>
      ) : (
        <div ref={her} className={s.own}>{children}</div>
      )}
      <p className={s.cap}>{inside}</p>

      <div className={s.go}>
        {live ? (
          <>
            <button type="button" className="btn" onClick={() => setPaused((x) => !x)}>{paused ? 'Resume' : 'Pause'}</button>
            <button type="button" className={s.stop} onClick={stop}>Stop</button>
          </>
        ) : (
          <button type="button" className="btn" onClick={start}>{mode === 'done' ? 'Do it again' : 'Start'}</button>
        )}
        <label className={s.sound}><input type="checkbox" checked={sound} onChange={(e) => { setSound(e.target.checked); soundOn.current = e.target.checked; }} /> Sound</label>
      </div>
    </div>
  );
}
