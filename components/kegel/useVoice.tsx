'use client';
// The guide voice for the timers (Kegel timer, urge wave timer), with the same clips (voice.ts) and the same choice as
// "Do it with me" (GuidedMove.tsx): on by default once she taps Start, off with the speaker button, kept in this browser.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { VOICE } from './voice';
import s from './guided.module.css';

const MUTED = 'hc_voice_off';
const GAP = 0.25;   // seconds between two lines

export function useVoice(all: string[]) {
  const [on, setOn] = useState(true);
  const live = useRef(true);
  const player = useRef<HTMLAudioElement | null>(null);   // 1 audio element, first played in her tap: phones then let it go on
  const clips = useRef<Record<string, string>>({});
  const queue = useRef<string[]>([]);
  const wait = useRef(0);

  useEffect(() => {
    try { if (localStorage.getItem(MUTED)) { live.current = false; setOn(false); } } catch { /* private mode */ }
    const urls = clips.current;
    return () => { window.clearTimeout(wait.current); queue.current = []; player.current?.pause(); Object.values(urls).forEach((u) => URL.revokeObjectURL(u)); };
  }, []);

  const hush = useCallback(() => { window.clearTimeout(wait.current); queue.current = []; player.current?.pause(); }, []);
  // says the lines one after the other. room: the seconds a single word has (a word ends inside a 1-second phase)
  const say = useCallback((lines: string[], room = 99) => {
    hush();
    if (!live.current) return;
    const a = player.current ?? new Audio(); player.current = a;
    const next = () => {
      const text = queue.current.shift(), v = text ? VOICE[text] : undefined;
      if (!text || !v) return;
      a.src = clips.current[text] ?? `/voice/${v[0]}.mp3`;
      a.defaultPlaybackRate = a.playbackRate = Math.max(1, v[1] / (room * 0.84));
      a.play().catch(() => { /* no sound here: the screen still leads */ });
    };
    a.onended = () => { wait.current = window.setTimeout(next, GAP * 1000); };
    queue.current = [...lines];
    next();
  }, [hush]);
  // the clips, loaded once at Start, so each word starts on its beat
  const load = () => {
    if (!live.current) return;
    for (const t of all) {
      if (!VOICE[t] || clips.current[t]) continue;
      fetch(`/voice/${VOICE[t][0]}.mp3`).then((x) => (x.ok ? x.blob() : null)).then((b) => { if (b) clips.current[t] = URL.createObjectURL(b); }).catch(() => {});
    }
  };
  const toggle = () => {
    live.current = !live.current;
    setOn(live.current);
    try { if (live.current) localStorage.removeItem(MUTED); else localStorage.setItem(MUTED, '1'); } catch { /* private mode */ }
    if (live.current) load(); else hush();
  };
  // a pause stops the line; resume goes on with it
  const hold = (paused: boolean) => {
    const a = player.current;
    if (paused) { window.clearTimeout(wait.current); a?.pause(); }
    else if (a && live.current && a.src && !a.ended) a.play().catch(() => {});
  };
  return { on, say, hush, load, toggle, hold };
}

export function VoiceButton({ on, toggle }: { on: boolean; toggle: () => void }) {
  return (
    <button type="button" className={`${s.sound} ${s.small}`} onClick={toggle} aria-pressed={on} aria-label="Voice">
      <i><Icon name={on ? 'sound' : 'mute'} /></i><span aria-hidden="true">{on ? 'Voice on' : 'Voice off'}</span>
    </button>
  );
}
