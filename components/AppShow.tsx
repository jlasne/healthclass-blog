'use client';
import { useEffect, useRef } from 'react';
import { appShow } from '@/lib/app-show';

type Clip = { clip: string; title: string; alt: string };

// a phone that plays a clip of the real app (public/media/app/<clip>.mp4, its first frame in <clip>.webp)
function Phone({ clip, alt, loop = false }: { clip: string; alt: string; loop?: boolean }) {
  return (
    <span className="lnd__scr">
      {/* the phone around the clip is drawn: metal edge, side buttons, camera, clock and battery (the clip leaves its top free) */}
      <span className="lnd__top" aria-hidden><b>9:41</b><i /><svg viewBox="0 0 66 14" fill="currentColor"><rect y="8.5" width="3" height="4.5" rx="1" /><rect x="4.8" y="6" width="3" height="7" rx="1" /><rect x="9.6" y="3.5" width="3" height="9.5" rx="1" /><rect x="14.4" y="1" width="3" height="12" rx="1" /><path d="M30.5 3.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.5 10.5 0 0 0 30.5 1.4a10.5 10.5 0 0 0-7.2 2.9l1.2 1.3c1.6-1.5 3.7-2.4 6-2.4Zm0 3.9c1.3 0 2.5.5 3.4 1.3l1.2-1.3a6.8 6.8 0 0 0-9.2 0l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3Zm0 3.7-2 2 2 .2 2-.2-2-2Z" /><rect x="43" y="1.5" width="20" height="11" rx="3.3" fill="none" stroke="currentColor" strokeOpacity=".4" /><rect x="44.7" y="3.2" width="16.6" height="7.6" rx="1.9" /><path d="M64.3 5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" opacity=".45" /></svg></span>
      <video src={`/media/app/${clip}.mp4`} poster={`/media/app/${clip}.webp`} aria-label={alt} width={600} height={1300} muted playsInline loop={loop} preload={loop ? 'auto' : 'metadata'} data-loop={loop || undefined} />
    </span>
  );
}

// still: the phone behind, on its first frame
export function HeroPhone({ clip, alt, still = false }: { clip: string; alt: string; still?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const v = box.current?.querySelector('video');
    if (!v || still || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [still]);
  return <div ref={box} className="lnd__herophone"><Phone clip={clip} alt={alt} loop={!still} /></div>;
}

export function AppShow({ clips }: { clips: Clip[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? appShow(root.current) : undefined), []);
  return (
    <div ref={root} className="lnd__show">
      <div className="lnd__bars">
        {clips.map((c, i) => <button key={c.clip} type="button" data-bar aria-pressed={i === 0}>{c.title}</button>)}
      </div>
      <div className="lnd__stage">
        {clips.map((c, i) => <div key={c.clip} data-clip data-at={['on', 'next', 'prev'][i]}><Phone clip={c.clip} alt={c.alt} /></div>)}
      </div>
    </div>
  );
}
