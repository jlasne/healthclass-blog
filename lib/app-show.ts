// The app's screens on the home page: 3 filmed clips that play one after the other. The one that plays comes forward;
// a click, a tap or a swipe picks another. It starts when she sees it and stops when she scrolls away. With "reduce
// motion" on, nothing plays by itself. Plain DOM code, no imports: the page preview runs the same file.
export function appShow(root: HTMLElement): () => void {
  const items = [...root.querySelectorAll<HTMLElement>('[data-clip]')];
  const bars = [...root.querySelectorAll<HTMLElement>('[data-bar]')];
  const vids = items.map((i) => i.querySelector('video')!);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const n = items.length;
  let on = 0, seen = false, x0: number | null = null, frame = 0;
  const off = new AbortController();
  const opt = { signal: off.signal };
  const play = () => { vids[on].muted = true; vids[on].play().catch(() => {}); };
  function go(k: number, byHer = false) {
    on = (k + n) % n;
    items.forEach((el, i) => {
      el.dataset.at = i === on ? 'on' : i === (on + 1) % n ? 'next' : 'prev';
      if (i !== on) vids[i].pause();
    });
    bars.forEach((b, i) => { b.setAttribute('aria-pressed', String(i === on)); b.style.setProperty('--p', '0'); });
    vids[on].currentTime = 0;
    if ((seen && !still) || byHer) play();
  }
  const tick = () => {
    const v = vids[on];
    if (v.duration) bars[on].style.setProperty('--p', String(Math.min(1, v.currentTime / v.duration)));
    frame = requestAnimationFrame(tick);
  };
  items.forEach((el, i) => el.addEventListener('click', () => { if (i !== on) go(i, true); }, opt));
  bars.forEach((el, i) => el.addEventListener('click', () => go(i, true), opt));
  vids.forEach((v, i) => v.addEventListener('ended', () => { if (i === on) go(on + 1); }, opt));
  root.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { ...opt, passive: true });
  root.addEventListener('touchend', (e) => {
    const d = x0 === null ? 0 : e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(d) > 40) go(on + (d < 0 ? 1 : -1), true);
  }, opt);
  if (!still) root.dataset.wait = '';   // the phones rise in when she gets there
  const eye = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    cancelAnimationFrame(frame);
    if (!seen) { vids[on].pause(); return; }
    delete root.dataset.wait;
    if (!still) play();
    tick();
  }, { threshold: 0.3 });
  eye.observe(root);
  return () => { off.abort(); eye.disconnect(); cancelAnimationFrame(frame); };
}
