'use client';
// Which pelvic floor program quiz: up to 5 questions, in our own words. Warning signs first (NICE NG210 1.5.2, NHS
// prolapse and blood in urine), then pregnancy and the first 6 weeks after birth (NG210 1.3.11), then the leak pattern
// in the shape of the 3 Incontinence Questions (Brown 2006; NG123 1.3.1), then what brings her here, for a page that
// fits. It points to a place to start: Pelvic Floor 101, Bladder leaks, or a doctor or midwife first. It never
// diagnoses: the result says so. Built from LeakQuiz: the same card, option tiles and result block. Nothing is sent or saved.
import { useState } from 'react';
import { GetApp } from '../Waitlist';

type Result = 'leaks' | 'urge' | 'basics' | 'doctor' | 'doctorLeak' | 'pregnant' | 'early';
export type ProgramLinks = {
  leaks: string; basics: string; diary?: string; knack?: string; leakQuiz?: string; schedule?: string; urgeTimer?: string;
  postpartum?: string; menopause?: string; desk?: string; lift?: string; plan?: string; pregnancy?: string; weeks?: string;
};

type Opt = { v: string; l: string; s?: string };
const QS: Record<string, { t: string; opts: Opt[] }> = {
  flags: {
    t: 'Do you have any of these now: pain in your pelvis or with sex, a bulge or a heavy feeling in your vagina, blood or burning when you pee, or leaks that started suddenly?',
    opts: [{ v: 'yes', l: 'Yes, at least 1' }, { v: 'no', l: 'None of these' }],
  },
  preg: {
    t: 'Are you pregnant, or did you give birth in the last 6 weeks?',
    opts: [{ v: 'preg', l: 'I am pregnant' }, { v: 'early', l: 'I gave birth in the last 6 weeks' }, { v: 'no', l: 'Neither' }],
  },
  leaked: {
    t: 'In the last 3 months, did you leak urine, even a few drops?',
    opts: [{ v: 'yes', l: 'Yes' }, { v: 'no', l: 'No' }],
  },
  when: {
    t: 'When do you leak most often?',
    opts: [
      { v: 'effort', l: 'With effort', s: 'A cough, a sneeze, a laugh, a lift or a run' },
      { v: 'urge', l: 'With a sudden urge', s: 'A strong need to go, before you reach the toilet' },
      { v: 'both', l: 'About the same with both', s: 'As often with effort as with an urge' },
      { v: 'other', l: 'With neither', s: 'No effort and no urge, or you did not notice when' },
    ],
  },
  stage: {
    t: 'What brings you here most?',
    opts: [
      { v: 'baby', l: 'A baby, more than 6 weeks ago' },
      { v: 'meno', l: 'Menopause, or the years before it' },
      { v: 'sport', l: 'Sport, lifting or running' },
      { v: 'desk', l: 'Long days sitting at a desk' },
      { v: 'life', l: 'A strong pelvic floor for life' },
    ],
  },
};

const RESULTS: Record<Result, { cat: string; t: [string, string, string]; p: string }> = {
  leaks: { cat: 'lift', t: ['Start with the ', 'Bladder leaks', ' class.'], p: 'It is built for leaks with effort, like a laugh, a sneeze or a run: the Knack in week 3, slow holds, and bladder habits in week 4. For stress and mixed leaks, NICE lists pelvic floor training for at least 3 months as the first step.' },
  urge: { cat: 'think', t: ['Start with a ', 'doctor visit', ', then Bladder leaks.'], p: 'Urge leaks come with a sudden, strong need to go. A doctor can check what drives it. For urge leaks, NICE lists bladder training for at least 6 weeks as the first step. The Bladder leaks class teaches it in week 4.' },
  basics: { cat: 'cheer', t: ['Start with ', 'Pelvic Floor 101', '.'], p: 'It is the foundation: a self-check, stretches and breathing, then the squeeze in week 4. NICE encourages women of all ages to train their pelvic floor, because it helps prevent problems.' },
  doctor: { cat: 'worry', t: ['See a ', 'doctor first', '.'], p: 'Pain, a bulge, blood or burning, and leaks that start suddenly need a doctor’s look before any program. The NHS asks for an urgent visit for blood in your pee. Your doctor may send you to a pelvic floor physical therapist.' },
  doctorLeak: { cat: 'worry', t: ['Your answers call for a ', 'doctor’s look', '.'], p: 'Leaks with no effort and no urge can have other causes. Book a visit with your doctor or a urologist before you start any program.' },
  pregnant: { cat: 'think', t: ['Ask your ', 'midwife or doctor', ' first.'], p: 'NICE encourages pregnant women to train their pelvic floor, because it helps prevent problems. Your midwife or doctor can tell you which exercises fit your pregnancy.' },
  early: { cat: 'think', t: ['Ask at your ', '6-week check', '.'], p: 'The first weeks after birth are for healing. NICE asks midwives to tell you about pelvic floor exercises before you go home. Ask your midwife or doctor when to start a full program.' },
};

export function ProgramQuiz({ links }: { links: ProgramLinks }) {
  const [a, setA] = useState<Record<string, string>>({});
  const [path, setPath] = useState<string[]>(['flags']);
  const [result, setResult] = useState<Result | null>(null);
  const id = path[path.length - 1];
  const total = a.leaked === 'no' ? 4 : 5;
  const restart = () => { setA({}); setPath(['flags']); setResult(null); };

  const next = () => {
    const v = a[id];
    if (id === 'flags') return v === 'yes' ? setResult('doctor') : setPath([...path, 'preg']);
    if (id === 'preg') return v === 'preg' ? setResult('pregnant') : v === 'early' ? setResult('early') : setPath([...path, 'leaked']);
    if (id === 'leaked') return setPath([...path, v === 'yes' ? 'when' : 'stage']);
    if (id === 'when') return v === 'other' ? setResult('doctorLeak') : setPath([...path, 'stage']);
    const w = a.when;
    return setResult(a.leaked === 'no' ? 'basics' : w === 'urge' ? 'urge' : 'leaks');
  };

  if (result) {
    const r = RESULTS[result];
    const stage: Record<string, [string | undefined, string]> = {
      baby: [links.postpartum, 'For new moms whose pelvic floor feels different'],
      meno: [links.menopause, 'For women whose leaks started around menopause'],
      sport: [links.lift, 'For women who leak when they lift'],
      desk: [links.desk, 'For women who sit at a desk all day'],
      life: [links.plan, 'Your Kegel plan by age'],
    };
    const more: [string | undefined, string][] = [];
    if (result === 'leaks') more.push([links.knack, 'The Knack: squeeze before you sneeze'], [links.leakQuiz, 'Leak type quiz: stress, urge or mixed?']);
    if (result === 'urge') more.push([links.schedule, 'Your bladder training schedule'], [links.urgeTimer, 'Ride out a sudden urge: the urge timer']);
    if (result === 'leaks' || result === 'urge' || result === 'basics') { const s = stage[a.stage]; if (s) more.push(s); }
    if (result === 'pregnant') more.push([links.pregnancy, 'A letter on pelvic floor exercises in pregnancy']);
    if (result === 'early') more.push([links.weeks, 'How many weeks postpartum are you?']);
    const shown = more.filter(([href]) => href) as [string, string][];
    const main = result === 'basics' ? [links.basics, 'See Pelvic Floor 101'] : result === 'leaks' || result === 'urge' ? [links.leaks, 'See the Bladder leaks class'] : null;
    return (
      <div className="tool tool--done" aria-live="polite">
        <div className="tool__res">
          <span className="tone-disc tone--rosy" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/cats/${r.cat}.svg`} alt="" width={96} height={96} />
          </span>
          <div>
            <span className="tool__k">Your place to start</span>
            <h2 className="h3 tool__t">{r.t[0]}<em>{r.t[1]}</em>{r.t[2]}</h2>
          </div>
        </div>
        <p className="tool__p">{r.p}</p>
        <p className="tool__note">This is not a diagnosis. It points to a place to start. Only a doctor can tell what causes your symptoms.</p>
        <div className="tool__go">
          {main ? <a className="btn btn--quiet" href={main[0]}>{main[1]}</a> : (result === 'doctor' || result === 'doctorLeak') && links.diary && <a className="btn btn--quiet" href={links.diary}>Print a 3-day bladder diary</a>}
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
    <form className="tool" onSubmit={(e) => e.preventDefault()} aria-label="Which pelvic floor program quiz">
      <div className="tool__top">
        <span className="tool__k">Free tool · up to 5 questions · 1 minute</span>
        <span className="tool__step">Question {path.length} of {total}</span>
      </div>
      <div className="tool__bar" aria-hidden="true"><i style={{ width: `${(path.length / total) * 100}%` }} /></div>
      <fieldset className="tool__q" key={id}>
        <legend className="tool__t">{q.t}</legend>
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
          <button type="button" className="btn" disabled={!a[id]} onClick={next}>{id === 'stage' ? 'See my result' : 'Next'}</button>
        </div>
      </fieldset>
      <p className="tool__privacy">Your answers stay on this page. Nothing is sent or saved.</p>
    </form>
  );
}
