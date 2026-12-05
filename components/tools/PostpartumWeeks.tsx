'use client';
// Postpartum calculator: pick your baby's birth date and see how many weeks and days postpartum you are, with the one
// pelvic floor step for that stage from NICE (NG194 postnatal care, NG210 pelvic floor dysfunction, NG123). Every stage
// points to a doctor, a midwife or a pelvic floor physical therapist: no medical advice. Built from LeakQuiz: the same
// card and result block. Nothing is sent or saved.
import { useState } from 'react';
import { GetApp } from '../Waitlist';

export type PostpartumLinks = { classes: string; letter?: string; plan?: string };

type Stage = { t: [string, string]; lines: string[] };
const STAGES: { upTo: number; s: Stage }[] = [
  { upTo: 6, s: { t: ['The first ', '6 weeks'], lines: [
    'NICE asks midwives to tell you about pelvic floor exercises and when to seek help, before you go home.',
    'Gentle squeezes and slow breaths are a start, when they feel comfortable. Ask your midwife how and when.',
    'Pelvic Floor 101 asks you to check with your doctor before you start in these 6 weeks.',
  ] } },
  { upTo: 12, s: { t: ['Your ', '6 to 8 week check'], lines: [
    'The UK guideline (NICE) asks a family doctor to see you 6 to 8 weeks after the birth. In the US, ask when your postpartum visit is.',
    'Tell them about any leaks, a heavy feeling or pain. NICE asks doctors to ask about pelvic floor symptoms after birth.',
    'Keep a short set of squeezes each day, and let go fully between each one.',
  ] } },
  { upTo: 52, s: { t: ['Building ', 'back'], lines: [
    'A pelvic floor program lasts at least 3 months, says NICE.',
    'Leaks, a bulge or a heavy feeling that stay? Ask your doctor about a pelvic floor physical therapist.',
    'Add your squeezes to moments you already have: a feed, a nap, brushing your teeth.',
  ] } },
  { upTo: Infinity, s: { t: ['A year ', 'or more'], lines: [
    'Leaks a year or more after birth are worth a visit to your doctor.',
    'NICE offers at least 3 months of supervised pelvic floor training as the first step for stress leaks.',
    'Training counts at any stage. Start lying down, then sitting, then standing.',
  ] } },
];

const DAY = 86400000;
const iso = (d: Date) => d.toISOString().slice(0, 10);

export function PostpartumWeeks({ links }: { links: PostpartumLinks }) {
  const [date, setDate] = useState('');
  const [shown, setShown] = useState<string | null>(null);
  const today = iso(new Date());

  if (shown) {
    const days = Math.floor((Date.parse(today) - Date.parse(shown)) / DAY);
    const weeks = Math.floor(days / 7);
    const rest = days % 7;
    const { s } = STAGES.find((x) => weeks < x.upTo)!;
    const when = `${weeks} ${weeks === 1 ? 'week' : 'weeks'}${rest ? ` and ${rest} ${rest === 1 ? 'day' : 'days'}` : ''}`;
    return (
      <div className="tool tool--done" aria-live="polite">
        <div className="tool__res">
          <span className="tone-disc tone--rosy" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/cats/calendar.svg" alt="" width={96} height={96} />
          </span>
          <div>
            <span className="tool__k">You are</span>
            <h2 className="h3 tool__t"><em>{when}</em> postpartum.</h2>
          </div>
        </div>
        <p className="tool__p"><b>{s.t[0]}{s.t[1]}</b></p>
        <ol className="join-steps weeks__list tone--rosy">
          {s.lines.map((l, i) => (<li key={i}><b>{['Know', 'Do', 'Next'][i]}</b><span>{l}</span></li>))}
        </ol>
        <p className="tool__note">This tool teaches. It does not diagnose or treat. Heavy bleeding, a fever, pain that gets worse, or low mood that stays: call your doctor or midwife today.</p>
        <div className="tool__go">
          <a className="btn btn--quiet" href={links.classes}>See Pelvic Floor 101</a>
          <GetApp className="btn" />
        </div>
        <ul className="tool__more">
          {links.letter && <li><a className="link" href={links.letter}>Train before the baby: pelvic floor exercises in pregnancy</a></li>}
          {links.plan && <li><a className="link" href={links.plan}>Your Kegel plan, by age</a></li>}
        </ul>
        <button type="button" className="tool__again" onClick={() => { setShown(null); setDate(''); }}>Start again</button>
      </div>
    );
  }

  const ok = Boolean(date) && date <= today;
  return (
    <form className="tool" onSubmit={(e) => { e.preventDefault(); if (ok) setShown(date); }} aria-label="Postpartum calculator">
      <div className="tool__top">
        <span className="tool__k">Free tool · 1 question · 10 seconds</span>
        <span className="tool__step">Postpartum calculator</span>
      </div>
      <label className="tool__q" htmlFor="pp-date">
        <span className="tool__t">When was your baby born?</span>
        <input id="pp-date" className="tool__date" type="date" max={today} value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      {date && date > today && <p className="tool__note">Pick a date today or in the past.</p>}
      <div className="tool__nav">
        <span />
        <button type="submit" className="btn" disabled={!ok}>See my week</button>
      </div>
      <p className="tool__privacy">Your date stays on this page. Nothing is sent or saved.</p>
    </form>
  );
}
