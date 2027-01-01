// Reddit collection for SEO research · read only. Paste in the console of a www.reddit.com tab.
// CONFIG mirrors research/reddit-config.json: the Friday weekly topics task updates both together.
// Set TEST = true for a 2-minute test (1 subreddit, 2 keywords).
// What it collects, per run:
//   per subreddit: top of the year, top of the week, pinned posts, and a search per keyword
//   across all of Reddit: a search per keyword (finds the questions and the subreddits we do not follow yet)
//   per post: title, link, subreddit, votes, comments, date, text, top 20 comments, whether the title is a question
//   summary: posts per keyword, subreddits found by the Reddit-wide search, question titles
const TEST = false;
const CONFIG = {"project":"healthclass","subs":["PelvicFloor","Menopause","Perimenopause","beyondthebump","BabyBumps","fitpregnancy"],"core_keywords":["kegel","bladder leaks","prolapse","postpartum incontinence","bladder urgency"],"test_keywords":["perifit","peed myself","leaking running postpartum","sudden loss of bladder control","vaginal estrogen leaks"],"subs_only_keywords":["kegel","prolapse","peed myself"]};

(async () => {
  if (!/(^|\.)reddit\.com$/.test(location.hostname)) { alert('Open a www.reddit.com tab first, then paste the script there.'); return; }
  let SUBS = CONFIG.subs;
  let KEYWORDS = [...CONFIG.core_keywords, ...(CONFIG.test_keywords || [])];
  if (TEST) { SUBS = SUBS.slice(0, 1); KEYWORDS = KEYWORDS.slice(0, 2); }
  const N = TEST ? { year: 5, week: 5, search: 4, all: 4 } : { year: 15, week: 10, search: 6, all: 8 };
  const PAUSE = 3000, WAIT_429 = 40000;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const t0 = Date.now();
  let blocked403 = 0;
  const jsonOff = new Set(); // endpoint kinds Reddit refused once: go straight to the HTML page next time (saves time)

  async function get(url, kind, tries = 3) {
    if (jsonOff.has(kind)) return null;
    for (let i = 0; i < tries; i++) {
      let res;
      try { res = await fetch(url, { credentials: 'include' }); } catch (e) { console.log('fetch error', url); await sleep(PAUSE); return null; }
      if (res.status === 429) { console.log('429, waiting 40 s'); await sleep(WAIT_429); continue; }
      if (!res.ok) {
        if (res.status === 403) { blocked403++; jsonOff.add(kind); console.log(`HTTP 403 on ${kind}: using the HTML pages for ${kind} from now on`); }
        else console.log('HTTP', res.status, url);
        await sleep(PAUSE); return null;
      }
      await sleep(PAUSE);
      try { return await res.json(); } catch { return null; }
    }
    return null;
  }
  async function html(url) {
    let res;
    try { res = await fetch(url, { credentials: 'include' }); } catch (e) { console.log('fetch error', url); await sleep(PAUSE); return null; }
    if (res.status === 429) { console.log('429, waiting 40 s'); await sleep(WAIT_429); return html(url); }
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
  const ta = document.createElement('textarea');
  const clean = (t) => { ta.innerHTML = t || ''; return ta.value.replace(/\\([*_#>~`])/g, '$1').trim(); };
  const gone = (t) => !t || /^\[(removed|deleted)\]$/.test(t.trim());
  const subOf = (permalink) => ((permalink || '').match(/^\/r\/([^/]+)\//) || [])[1] || null;
  const isQuestion = (t) => /\?/.test(t) || /^(how|what|why|when|where|which|who|is|are|can|could|should|does|do|did|has|have|will|would|anyone|any)\b/i.test(t.trim());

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

  const picks = new Map();
  const add = (id, why) => { if (!id) return; if (!picks.has(id)) picks.set(id, { why: [why] }); else if (!picks.get(id).why.includes(why)) picks.get(id).why.push(why); };
  const listing = async (jsonUrl, htmlUrl, kind, n, why) => {
    const j = await get(jsonUrl, kind);
    let ids = (j?.data?.children || []).map((c) => c.data.id);
    if (!j) ids = await idsFromHtml(htmlUrl);
    ids.slice(0, n).forEach((id) => add(id, why));
  };

  // 1. Each followed subreddit
  for (const sub of SUBS) {
    await listing(`https://www.reddit.com/r/${sub}/top.json?t=year&limit=${N.year}`, `https://www.reddit.com/r/${sub}/top/?t=year`, 'top', N.year, `r/${sub}:top-year`);
    await listing(`https://www.reddit.com/r/${sub}/top.json?t=week&limit=${N.week}`, `https://www.reddit.com/r/${sub}/top/?t=week`, 'top', N.week, `r/${sub}:top-week`);
    const hot = await get(`https://www.reddit.com/r/${sub}/hot.json?limit=10`, 'hot');
    if (hot) (hot.data?.children || []).filter((c) => c.data.stickied).forEach((c) => add(c.data.id, `r/${sub}:pinned`));
    else { const d = await html(`https://www.reddit.com/r/${sub}/`); if (d) [...d.querySelectorAll('shreddit-post')].filter((e) => e.hasAttribute('stickied') || e.hasAttribute('pinned') || e.getAttribute('is-stickied') === 'true').forEach((e) => add((e.getAttribute('id') || '').replace('t3_', ''), `r/${sub}:pinned`)); }
    for (const kw of KEYWORDS) {
      const q = encodeURIComponent(kw);
      await listing(`https://www.reddit.com/r/${sub}/search.json?q=${q}&restrict_sr=1&sort=top&t=year&limit=${N.search}`, `https://www.reddit.com/r/${sub}/search/?q=${q}&restrict_sr=1&sort=top&t=year`, 'search', N.search, `search:${kw}`);
    }
    console.log(`r/${sub} done, posts picked so far: ${picks.size}`);
  }
  // 2. All of Reddit, per keyword: where the intent lives, including subreddits we do not follow yet
  for (const kw of KEYWORDS.filter((k) => !(CONFIG.subs_only_keywords || []).includes(k))) {
    const q = encodeURIComponent(kw);
    await listing(`https://www.reddit.com/search.json?q=${q}&sort=relevance&t=year&limit=${N.all}`, `https://www.reddit.com/search/?q=${q}&sort=relevance&t=year`, 'search', N.all, `all:${kw}`);
  }
  console.log(`Reddit-wide search done, posts picked: ${picks.size}. Reading each post now (about ${Math.round(picks.size * 4 / 60)} min).`);

  // 3. Read each post
  const posts = [];
  let n = 0;
  for (const [id, meta] of picks) {
    n++;
    const j = await get(`https://www.reddit.com/comments/${id}.json?sort=top&limit=20&depth=1`, 'post');
    const p = j && j[0]?.data?.children?.[0]?.data;
    let post = null;
    if (p) {
      const comments = (j[1]?.data?.children || [])
        .filter((c) => c.kind === 't1' && !gone(c.data.body) && !c.data.stickied)
        .sort((a, b) => b.data.score - a.data.score)
        .slice(0, 20)
        .map((c) => ({ score: c.data.score, text: clean(c.data.body) }));
      post = { title: clean(p.title), permalink: p.permalink, votes: p.score, comments_count: p.num_comments,
        created: new Date(p.created_utc * 1000).toISOString().slice(0, 10), flair: p.link_flair_text || null,
        text: clean(p.selftext), top_comments: comments, source: 'json' };
    } else {
      const h = await postFromHtml(id);
      if (h) post = { title: clean(h.title), permalink: h.permalink, votes: h.score, comments_count: h.num_comments,
        created: h.created, flair: h.flair, text: clean(h.text), top_comments: h.comments.map((c) => ({ ...c, text: clean(c.text) })), source: 'html' };
    }
    if (post) posts.push({ id, sub: subOf(post.permalink), why: meta.why, question: isQuestion(post.title),
      title: post.title, link: 'https://www.reddit.com' + post.permalink, votes: post.votes, comments_count: post.comments_count,
      created: post.created, flair: post.flair, text: post.text, top_comments: post.top_comments, source: post.source });
    if (n % 10 === 0) console.log(`${n}/${picks.size} posts read`);
  }

  // 4. Summary for the weekly keyword review
  const perKeyword = {};
  for (const kw of KEYWORDS) perKeyword[kw] = posts.filter((p) => p.why.some((w) => w === `search:${kw}` || w === `all:${kw}`)).length;
  const otherSubs = {};
  posts.filter((p) => p.sub && !SUBS.map((s) => s.toLowerCase()).includes(p.sub.toLowerCase())).forEach((p) => { otherSubs[p.sub] = (otherSubs[p.sub] || 0) + 1; });
  const summary = {
    posts: posts.length, minutes: Math.round((Date.now() - t0) / 60000), json_blocked_403: blocked403,
    posts_per_keyword: perKeyword,
    subreddits_found_outside_the_list: Object.fromEntries(Object.entries(otherSubs).sort((a, b) => b[1] - a[1])),
    question_titles: posts.filter((p) => p.question).sort((a, b) => b.comments_count - a.comments_count).map((p) => ({ title: p.title, link: p.link, comments: p.comments_count })),
  };
  const day = new Date().toISOString().slice(0, 10);
  const out = { project: CONFIG.project, collected: day, test: TEST, subs: SUBS, keywords: KEYWORDS, summary, posts };
  const blob = new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `${CONFIG.project}-reddit-${day}${TEST ? '-test' : ''}.json` });
  document.body.appendChild(a); a.click(); a.remove();
  console.log('DONE', posts.length, 'posts in', summary.minutes, 'min. File downloaded:', a.download);
})();
