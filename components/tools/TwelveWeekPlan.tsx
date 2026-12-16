'use client';
// The 12-week pelvic floor plan to print and tick (NICE NG123 1.4.4 and 1.4.5: at least 8 contractions, 3 times a day,
// for at least 3 months). 3 steps of 4 weeks, lying down, then sitting, then standing, with the Kegel timer's routines.
// The card shows the 3 steps and 1 sample week; "Print my plan" prints 3 pages, 1 per step: 4 weeks of 3 boxes a day
// (morning, midday, evening) and a weekly check line. Same print path as the bladder diary (#print-root, and its
// diary__pages, diary__page, diary__hd and diary__foot print classes). Built from the tool card. Nothing is sent or saved.
import { useEffect, useRef } from 'react';

const STEPS = [
  { weeks: 'Weeks 1 to 4', where: 'Lying down, knees bent', box: '3 seconds on, 3 off, 10 times. Then 5 quick flicks.' },
  { weeks: 'Weeks 5 to 8', where: 'Sitting tall on a firm chair', box: '5 seconds on, 5 off, 10 times. Then 10 quick flicks.' },
  { weeks: 'Weeks 9 to 12', where: 'Standing, feet hip-width apart', box: 'up to 10 seconds on, 10 off, 10 times. Then 10 quick flicks.' },
];
const SETS = ['Morning', 'Midday', 'Evening'];
const DAYS = [1, 2, 3, 4, 5, 6, 7];

function Week({ n }: { n?: number }) {
  return (
    <>
      {n && <tr className="plan12__wk"><th scope="rowgroup" colSpan={8}>Week {n}</th></tr>}
      {SETS.map((s) => (
        <tr key={s}>
          <th scope="row">{s}</th>
          {DAYS.map((d) => <td key={d} className="plan12__box" aria-label={`${s}, day ${d}: not ticked`} />)}
        </tr>
      ))}
      <tr className="plan12__chk"><td colSpan={8}>Leaks this week: ________ &nbsp; Longest clean hold: ______ seconds</td></tr>
    </>
  );
}

export function TwelveWeekPlan({ links }: { links: { timer?: string } }) {
  const pages = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const off = () => { document.documentElement.classList.remove('print-sheet'); document.getElementById('print-root')?.remove(); };
    window.addEventListener('afterprint', off);
    return () => { window.removeEventListener('afterprint', off); off(); };
  }, []);
  const print = () => {
    if (!pages.current) return;
    document.getElementById('print-root')?.remove();
    const root = document.createElement('div');
    root.id = 'print-root';
    const copy = pages.current.cloneNode(true) as HTMLElement;
    copy.hidden = false;
    root.appendChild(copy);
    document.body.appendChild(root);
    document.documentElement.classList.add('print-sheet');
    window.print();
  };

  return (
    <section className="tool plan12" aria-label="12-week pelvic floor plan">
      <div className="tool__top">
        <span className="tool__k">Free plan · 12 weeks · print it</span>
        <span className="tool__step">3 pages, 1 per step</span>
      </div>
      <h2 className="h3 tool__t">My 12-week pelvic floor <em>plan</em></h2>
      <p className="tool__p">3 short sets a day: morning, midday and evening. Tick a box after each set. Move to the next step when your holds stay strong to the end.</p>
      <ol className="join-steps weeks__list tone--rosy">
        {STEPS.map((s) => (<li key={s.weeks}><b>{s.weeks}</b><span>{s.where}. Each set: {s.box}</span></li>))}
      </ol>
      <div className="diary__wrap">
        <table className="diary__tbl plan12__tbl" aria-label="A sample week: 3 boxes a day">
          <thead><tr><th scope="col">Week 1</th>{DAYS.map((d) => <th key={d} scope="col">{d}</th>)}</tr></thead>
          <tbody><Week /></tbody>
        </table>
      </div>
      <p className="tool__note">Stop and see a doctor if you feel pain or a bulge, or if leaks get worse. This plan teaches. It does not diagnose or treat.</p>
      <div className="tool__go">
        <button type="button" className="btn" onClick={print}>Print my plan</button>
        {links.timer && <a className="btn btn--quiet" href={links.timer}>Time each set</a>}
      </div>
      <p className="tool__privacy">Prints on paper only. Nothing is sent or saved.</p>

      <div ref={pages} className="diary__pages" hidden>
        {STEPS.map((s, i) => (
          <div key={s.weeks} className="diary__page">
            <div className="diary__hd">
              <b>12-week pelvic floor plan · {s.weeks}</b>
              <span>Start date: ____________</span>
            </div>
            <p className="plan12__step"><b>{s.where}.</b> Each box is 1 set: {s.box} Tick it when the set is done.</p>
            <table className="diary__tbl plan12__tbl">
              <thead><tr><th scope="col">Set</th>{DAYS.map((d) => <th key={d} scope="col">Day {d}</th>)}</tr></thead>
              <tbody>{[1, 2, 3, 4].map((w) => <Week key={w} n={i * 4 + w} />)}</tbody>
            </table>
            <p className="diary__foot">At least 8 squeezes, 3 times a day, for at least 3 months (NICE). Breathe out, then lift. Butt, thighs and belly stay soft. Stop and see a doctor for pain, a bulge or leaks that get worse. healthclass.app: education, not medical advice.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
