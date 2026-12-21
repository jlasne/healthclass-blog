// Health Class · Reddit collection · read only. Paste in the console of a www.reddit.com tab.
// CONFIG mirrors research/reddit-config.json: the Friday weekly topics task updates both together.
// Set TEST = true for a 2-minute test (1 subreddit, 2 keywords).
const TEST = false;
const CONFIG = {"subs":["PelvicFloor","Menopause","Perimenopause","beyondthebump","BabyBumps"],"core_keywords":["kegel","bladder leaks","prolapse","pelvic floor physio","pelvic floor app"],"test_keywords":["pee when sneeze","postpartum incontinence","bladder urgency","tight pelvic floor","perifit"]};

(async () => {
  if (!/(^|\.)reddit\.com$/.test(location.hostname)) { alert('Open a www.reddit.com tab first, then paste the script there.'); return; }
  let SUBS = CONFIG.subs;
  let KEYWORDS = [...CONFIG.core_keywords, ...(CONFIG.test_keywords || [])];
  if (TEST) { SUBS = SUBS.slice(0, 1); KEYWORDS = KEYWORDS.slice(0, 2); }
  const PAUSE = 3000, WAIT_429 = 40000;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let blocked403 = 0;
  async function get(url, tries = 3) {
    for (let i = 0; i < tries; i++) {
      let res;
      try { res = await fetch(url, { credentials: 'include' }); } catch (e) { console.log('fetch error', url); await sleep(PAUSE); return null; }
      if (res.status === 429) { console.log('429, waiting 40 s'); await sleep(WAIT_429); continue; }
      if (!res.ok) { if (res.status === 403) blocked403++; console.log('HTTP', res.status, '(HTML fallback next)', url); await sleep(PAUSE); return null; }
      await sleep(PAUSE);
      try { return await res.json(); } catch { return null; }
    }
    return null;
  }
  async function html(url) {
    let res;
    try { res = await fetch(url, { credentials: 'include' }); } catch (e) { console.log('fetch error', url); await sleep(PAUSE); return null; }
    await sleep(PAUSE);
    if (!res.ok) { console.log('HTTP', res.status, url); return null; }
    return new DOMParser().parseFromString(await res.text(), 'text/html');
  }
  async function idsFromHtml(url) {
    const doc = await html(url);
    if (!doc) return [];
    const ids = [...doc.querySelectorAll('shreddit-post')].map((e) => (e.getAttribute('id') || '').replace('t3_', '')).filter(Boolean);
    const links = [...doc.documentElement.innerHTML.matchAll(/\/comments\/([a-z0-9]{5,8})\//g)].map((m) => m[1]);
    return [...new Set([...ids, ...links])];
  }
  async function postFromHtml(id) {
    const doc = await html(`https://www.reddit.com/comments/${id}/?sort=top`);
    const e = doc && doc.querySelector('shreddit-post');
    if (!e) return null;
    const txt = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
    const comments = [...doc.querySelectorAll('shreddit-comment[depth="0"]')]
      .map((c) => ({ score: Number(c.getAttribute('score')) || 0, text: txt(c.querySelector('[slot="comment"]')) }))
      .filter((c) => !gone(c.text))
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
    return {
      title: e.getAttribute('post-title') || '', permalink: e.getAttribute('permalink') || `/comments/${id}/`,
      score: Number(e.getAttribute('score')) || 0, num_comments: Number(e.getAttribute('comment-count')) || 0,
      created: (e.getAttribute('created-timestamp') || '').slice(0, 10), flair: null,
      text: txt(e.querySelector('[slot="text-body"]')), comments,
    };
  }
  const ta = document.createElement('textarea');
  const clean = (t) => { ta.innerHTML = t || ''; return ta.value.replace(/\\([*_#>~`])/g, '$1').trim(); };
  const gone = (t) => !t || /^\[(removed|deleted)\]$/.test(t.trim());
  const picks = new Map();
  const add = (id, sub, why) => { if (!picks.has(id)) picks.set(id, { sub, why: [why] }); else picks.get(id).why.push(why); };
  for (const sub of SUBS) {
    const top = await get(`https://www.reddit.com/r/${sub}/top.json?t=year&limit=${TEST ? 5 : 15}`);
    if (top) (top.data?.children || []).forEach((c) => add(c.data.id, sub, 'top-year'));
    else (await idsFromHtml(`https://www.reddit.com/r/${sub}/top/?t=year`)).slice(0, TEST ? 5 : 15).forEach((id) => add(id, sub, 'top-year'));
    const week = await get(`https://www.reddit.com/r/${sub}/top.json?t=week&limit=${TEST ? 5 : 10}`);
    if (week) (week.data?.children || []).forEach((c) => add(c.data.id, sub, 'top-week'));
    else (await idsFromHtml(`https://www.reddit.com/r/${sub}/top/?t=week`)).slice(0, TEST ? 5 : 10).forEach((id) => add(id, sub, 'top-week'));
    const hot = await get(`https://www.reddit.com/r/${sub}/hot.json?limit=10`);
    if (hot) (hot.data?.children || []).filter((c) => c.data.stickied).forEach((c) => add(c.data.id, sub, 'pinned'));
    else { const d = await html(`https://www.reddit.com/r/${sub}/`); if (d) [...d.querySelectorAll('shreddit-post')].filter((e) => e.hasAttribute('stickied') || e.hasAttribute('pinned') || e.getAttribute('is-stickied') === 'true').forEach((e) => add((e.getAttribute('id') || '').replace('t3_', ''), sub, 'pinned')); }
    for (const kw of KEYWORDS) {
      const q = encodeURIComponent(kw);
      const s = await get(`https://www.reddit.com/r/${sub}/search.json?q=${q}&restrict_sr=1&sort=top&t=year&limit=6`);
      let ids = (s?.data?.children || []).map((c) => c.data.id);
      if (!ids.length) ids = (await idsFromHtml(`https://www.reddit.com/r/${sub}/search/?q=${q}&restrict_sr=1&sort=top&t=year`)).slice(0, 6);
      ids.forEach((id) => add(id, sub, `search:${kw}`));
    }
    console.log(sub, 'posts picked so far:', picks.size);
  }
  const posts = [];
  let n = 0;
  for (const [id, meta] of picks) {
    n++;
    const j = await get(`https://www.reddit.com/comments/${id}.json?sort=top&limit=20&depth=1`);
    const p = j && j[0]?.data?.children?.[0]?.data;
    if (p) {
      const comments = (j[1]?.data?.children || [])
        .filter((c) => c.kind === 't1' && !gone(c.data.body) && !c.data.stickied)
        .sort((a, b) => b.data.score - a.data.score)
        .slice(0, 20)
        .map((c) => ({ score: c.data.score, text: clean(c.data.body) }));
      posts.push({
        id, sub: meta.sub, why: meta.why, title: clean(p.title), link: 'https://www.reddit.com' + p.permalink,
        votes: p.score, comments_count: p.num_comments, created: new Date(p.created_utc * 1000).toISOString().slice(0, 10),
        flair: p.link_flair_text || null, text: clean(p.selftext), top_comments: comments, source: 'json',
      });
    } else {
      const h = await postFromHtml(id);
      if (h) posts.push({
        id, sub: meta.sub, why: meta.why, title: h.title, link: 'https://www.reddit.com' + h.permalink,
        votes: h.score, comments_count: h.num_comments, created: h.created, flair: h.flair, text: h.text,
        top_comments: h.comments, source: 'html',
      });
    }
    if (n % 10 === 0) console.log(`${n}/${picks.size} posts read`);
  }
  const day = new Date().toISOString().slice(0, 10);
  const out = { collected: day, test: TEST, subs: SUBS, keywords: KEYWORDS, json_blocked_403: blocked403, posts };
  const blob = new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `healthclass-reddit-${day}${TEST ? '-test' : ''}.json` });
  document.body.appendChild(a); a.click(); a.remove();
  console.log('DONE', posts.length, 'posts');
})();
