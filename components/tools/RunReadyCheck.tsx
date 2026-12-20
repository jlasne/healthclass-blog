'use client';
// Return to running after pregnancy: a readiness check of up to 6 questions, in our own words. Warning signs first (the
// NHS 6-week postnatal check: tell your doctor about leaks, painful sex, pain in the perineum; NG210), then the NHS gates
// (the first 6 weeks; advice at the postnatal check before high-impact exercise such as running), the birth (NHS: a
// caesarean or a complicated birth takes longer; NICE NG210 1.3.12: supervised training after forceps, vacuum or an anal
// sphincter injury), mood (Deering 2024: change the plan for mental health; NHS: talk to your midwife, health visitor or
// GP), then the 7 moves of the load and impact assessment (Goom, Donnelly, Brockwell 2019; collected again in the 2024 guide
// by James et al.): no pain, heaviness, dragging or leak. Before 3 months the best result is "keep building" (Goom 2019:
// running is not advisable before 3 months postnatal). The best result is "ask about a walk-run start": never a clearance to run. It never
// diagnoses: the result says so. Built from ProgramQuiz: the same card, option tiles and result block. Nothing is sent or saved.
import { useState } from 'react';
import { GetApp } from '../Waitlist';

type Result = 'doctor' | 'early' | 'check' | 'mood' | 'build' | 'try' | 'soon' | 'ready';
export type RunReadyLinks = {
  basics: string; runners?: string; leakRun?: string; weeks?: string; postpartum?: string; knack?: string; kegels?: string;
};

type Opt = { v: string; l: string; s?: string };
const MOVES = [
  'Walk for 30 minutes',
  'Stand on 1 leg for 10 seconds',
  '10 single-leg squats on each side',
  'Jog on the spot for 1 minute',
  '10 forward bounds',
  '10 hops on the spot on each leg',
  '10 single-leg "running man" moves on each side',
];
const QS: Record<string, { t: string; opts: Opt[]; list?: string[] }> = {
  flags: {
    t: 'Right now, do you have any of these: heavy bleeding or a fever, pain down below or in your scar, a bulge or dragging in your vagina, leaks of poo or wind, or pain with sex?',
    opts: [{ v: 'yes', l: 'Yes, at least 1' }, { v: 'no', l: 'None of these' }],
  },
  weeks: {
    t: 'How long ago did you give birth?',
    opts: [{ v: 'early', l: 'Less than 6 weeks ago' }, { v: 'mid', l: '6 weeks to 3 months ago' }, { v: 'late', l: 'More than 3 months ago' }],
  },
  check: {
    t: 'After the birth, did a doctor or midwife check you and say you can start high-impact exercise, like running?',
    opts: [{ v: 'yes', l: 'Yes' }, { v: 'no', l: 'Not yet, or I did not ask' }],
  },
  birth: {
    t: 'How did you give birth?',
    opts: [
      { v: 'vaginal', l: 'A vaginal birth', s: 'With no forceps, no vacuum and no deep tear' },
      { v: 'assisted', l: 'Forceps, a vacuum or a deep tear', s: 'A tear that reached the muscle around the anus' },
      { v: 'csection', l: 'A C-section', s: 'Planned or emergency' },
      { v: 'other', l: 'Another kind of complication', s: 'Or you are not sure' },
    ],
  },
  mood: {
    t: 'In the last 2 weeks, have you felt low most days, or felt you cannot cope?',
    opts: [{ v: 'yes', l: 'Yes' }, { v: 'no', l: 'No' }],
  },
  moves: {
    t: 'Can you do all 7 of these with no pain, no heaviness or dragging, and no leak?',
    list: MOVES,
    opts: [{ v: 'yes', l: 'Yes, all 7' }, { v: 'some', l: 'Not all of them yet' }, { v: 'untried', l: 'I have not tried them' }],
  },
};

const RESULTS: Record<Result, { cat: string; t: [string, string, string]; p: string }> = {
  doctor: { cat: 'worry', t: ['See a ', 'doctor first', '.'], p: 'These signs need a doctor’s look before you run. At the postnatal check, the NHS asks you to tell your doctor about leaks, painful sex or pain between your vagina and bottom. Your doctor may send you to a pelvic health physical therapist.' },
  early: { cat: 'think', t: ['Walk and train ', 'first', ', run later.'], p: 'After a straightforward birth, the NHS says you can start walking, gentle stretches and pelvic floor exercises as soon as you feel up to it. It says to get advice at your 6-week postnatal check before running.' },
  check: { cat: 'think', t: ['Ask your ', 'doctor or midwife', ' first.'], p: 'The NHS says to get advice at your postnatal check before high-impact exercise, such as running. After a C-section or a complicated birth, recovery takes longer. Bring this page and ask when you can start.' },
  mood: { cat: 'think', t: ['Talk to ', 'someone you trust', ' first.'], p: 'Low mood is common after a baby, and help works. The NHS asks you to talk to your midwife, health visitor or doctor. Gentle walks can lift your mood. Your run can wait a few weeks.' },
  build: { cat: 'stretch', t: ['Build your ', 'base', ' first.'], p: 'A move that brings pain, heaviness or a leak means your body needs more time. Keep walking, do your pelvic floor exercises 3 times a day, and add strength work. Stay at this stage a little longer, then try the moves again.' },
  try: { cat: 'think', t: ['Try the ', '7 moves', ' first.'], p: 'The moves show how your pelvic floor copes with impact. A pelvic health physical therapist can go through them with you. If you try them alone, stand near a wall and stop at the first sign of pain, heaviness or a leak.' },
  soon: { cat: 'stretch', t: ['Keep building, run ', 'after 3 months', '.'], p: 'Your answers look good. A 2019 UK guideline for health professionals says running is not advisable before 3 months after the birth. Keep walking, keep your pelvic floor set, and add strength work until then.' },
  ready: { cat: 'cheer', t: ['Ask about a ', 'walk-run start', '.'], p: 'Your answers fit the first steps that experts agree on: a walk-run start, small steps up, and strength work alongside. Keep your pelvic floor exercises going. Go back a step if pain, heaviness or a leak shows up.' },
};

export function RunReadyCheck({ links }: { links: RunReadyLinks }) {
  const [a, setA] = useState<Record<string, string>>({});
  const [path, setPath] = useState<string[]>(['flags']);
  const [result, setResult] = useState<Result | null>(null);
  const id = path[path.length - 1];
  const total = 6;
  const restart = () => { setA({}); setPath(['flags']); setResult(null); };

  const next = () => {
    const v = a[id];
    if (id === 'flags') return v === 'yes' ? setResult('doctor') : setPath([...path, 'weeks']);
    if (id === 'weeks') return v === 'early' ? setResult('early') : setPath([...path, 'check']);
    if (id === 'check') return v === 'no' ? setResult('check') : setPath([...path, 'birth']);
    if (id === 'birth') return setPath([...path, 'mood']);
    if (id === 'mood') return v === 'yes' ? setResult('mood') : setPath([...path, 'moves']);
    return setResult(v === 'yes' ? (a.weeks === 'late' ? 'ready' : 'soon') : v === 'some' ? 'build' : 'try');
  };

  if (result) {
    const r = RESULTS[result];
    // a line for her birth, once the check is passed (NHS; NICE NG210 1.3.12)
    const birth: Record<string, string> = {
      assisted: 'After forceps, a vacuum or a tear near the anus, NICE suggests 3 months of pelvic floor training with a physical therapist. Ask your doctor for a referral.',
      csection: 'After a C-section, the NHS says recovery takes longer. Tell your doctor you plan to run, and go slowly with belly exercises.',
      other: 'After a complicated birth, the NHS says recovery takes longer. Tell your doctor you plan to run.',
    };
    const extra = (result === 'build' || result === 'try' || result === 'soon' || result === 'ready') ? birth[a.birth] : undefined;
    const more: [string | undefined, string][] = [];
    if (result === 'ready' || result === 'soon' || result === 'build' || result === 'try') more.push([links.runners, 'Postpartum running: how to build back'], [links.leakRun, 'If you leak on a run: peeing while running']);
    if (result === 'build' || result === 'soon' || result === 'ready') more.push([links.knack, 'The Knack: squeeze before impact']);
    if (result === 'early') more.push([links.weeks, 'How many weeks postpartum are you?'], [links.kegels, 'A letter: how to do Kegels the right way']);
    if (result === 'check' || result === 'doctor' || result === 'mood') more.push([links.postpartum, 'For new moms whose pelvic floor feels different']);
    const shown = more.filter(([href]) => href) as [string, string][];
    const main = result === 'build' || result === 'try' || result === 'soon' || result === 'early' || result === 'ready';
    return (
      <div className="tool tool--done" aria-live="polite">
        <div className="tool__res">
          <span className="tone-disc tone--blush" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/cats/${r.cat}.svg`} alt="" width={96} height={96} />
          </span>
          <div>
            <span className="tool__k">Your next step</span>
            <h2 className="h3 tool__t">{r.t[0]}<em>{r.t[1]}</em>{r.t[2]}</h2>
          </div>
        </div>
        <p className="tool__p">{r.p}</p>
        {extra && <p className="tool__p">{extra}</p>}
        <p className="tool__note">This is not a diagnosis and not a clearance to run. Ask your doctor or midwife before you start.</p>
        <div className="tool__go">
          {main && <a className="btn btn--quiet" href={links.basics}>See Pelvic Floor 101</a>}
          {main && <GetApp className="btn" />}
        </div>
        {shown.length > 0 && (
          <ul className="tool__more">
            {shown.map(([href, label]) => <li key={href}><a className="link" href={href}>{label}</a></li>)}
          </ul>
        )}
        <button type="button" className="tool__again" onClick={restart}>Start again</button>
      </div>
    );
  }

  const q = QS[id];
  return (
    <form className="tool" onSubmit={(e) => e.preventDefault()} aria-label="Return to running after pregnancy check">
      <div className="tool__top">
        <span className="tool__k">Free tool · up to 6 questions · 2 minutes</span>
        <span className="tool__step">Question {path.length} of {total}</span>
      </div>
      <div className="tool__bar" aria-hidden="true"><i style={{ width: `${(path.length / total) * 100}%` }} /></div>
      <fieldset className="tool__q" key={id}>
        <legend className="tool__t">{q.t}</legend>
        {q.list && (
          <ul className="appcard__facts" aria-label="The 7 moves">
            {q.list.map((m) => <li key={m}>{m}</li>)}
          </ul>
        )}
        <div className={q.opts.length === 2 || q.opts.length === 4 ? 'opts opts--2' : 'opts'}>
          {q.opts.map((o) => (
            <label key={o.v} className="opt">
              <input type="radio" name={id} checked={a[id] === o.v} onChange={() => setA({ ...a, [id]: o.v })} />
              <b>{o.l}</b>
              {o.s && <span>{o.s}</span>}
            </label>
          ))}
        </div>
        <div className="tool__nav">
          {path.length > 1 ? <button type="button" className="tool__back" onClick={() => setPath(path.slice(0, -1))}>Back</button> : <span />}
          <button type="button" className="btn" disabled={!a[id]} onClick={next}>{id === 'moves' ? 'See my result' : 'Next'}</button>
        </div>
      </fieldset>
      <p className="tool__privacy">Your answers stay on this page. Nothing is sent or saved.</p>
    </form>
  );
}
