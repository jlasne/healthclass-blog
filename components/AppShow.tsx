'use client';
import { useEffect, useRef } from 'react';
import { appShow } from '@/lib/app-show';

type Clip = { clip: string; title: string; alt: string };

// a phone that plays a clip of the real app (public/media/app/<clip>.mp4, its first frame in <clip>.webp)
function Phone({ clip, alt, loop = false }: { clip: string; alt: string; loop?: boolean }) {
  return (
    <span className="lnd__scr">
      <video src={`/media/app/${clip}.mp4`} poster={`/media/app/${clip}.webp`} aria-label={alt} width={600} height={1234} muted playsInline loop={loop} preload={loop ? 'auto' : 'metadata'} data-loop={loop || undefined} />
    </span>
  );
}

export function HeroPhone({ clip, alt }: { clip: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const v = box.current?.querySelector('video');
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);
  return <div ref={box} className="lnd__herophone"><Phone clip={clip} alt={alt} loop /></div>;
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
