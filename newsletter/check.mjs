// Class Notes copy check: node newsletter/check.mjs [first] [last]   (defaults: issues 05 to the last file, plus welcome.md)
// For each issue it reads the email part (everything above **Sources**) and checks the rules in issues/README.md:
// subject under 50 characters, sentences of 25 words or fewer, at most 1 comma a sentence, no em or en dash, no
// semicolon, zero words from the words-to-avoid list, 2 to 5 links (the "Want the sources?" link the sender adds counts),
// no app line. It exits with 1 when an issue fails, so it can run before a push.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), 'issues');
const [from = 5, to = 999] = process.argv.slice(2).map(Number);

// the email-writing skill's words to avoid (part 4), as whole words or phrases
const AVOID = [
  // openers
  'i hope this email finds you well', "i hope you're doing well", 'just checking in', 'just following up', 'circling back', 'touching base', 'as per my last email', 'dear valued customer', 'dear subscriber', 'we are pleased to announce', 'we are excited to share', "don't miss out", 'act now', 'last chance', 'limited time',
  // hooks
  'stop scrolling', 'this is your sign', 'read that again', 'let that sink in', 'you need to hear this', 'nobody talks about', 'nobody tells you', "here's the thing", 'here is the thing', "here's the truth", 'here is the truth', 'the truth about', 'plot twist', 'spoiler', 'hot take', 'unpopular opinion', 'trust me', 'imagine this', 'picture this', 'ever wondered', 'did you know', "let's dive in", "let's unpack", 'buckle up',
  // hype verbs
  'unlock', 'elevate', 'level up', 'supercharge', 'unleash', 'empower', 'transform', 'revolutionize', 'skyrocket', 'maximize', 'amplify', 'ignite', 'harness', 'leverage', 'boost', 'boosts', 'optimize', 'streamline', 'navigate', 'foster', 'embark', 'delve', 'dive into', 'tap into', 'master', 'crush', '10x',
  // hype nouns
  'game changer', 'hack', 'cheat code', 'secret sauce', 'superpower', 'journey', 'blueprint', 'roadmap', 'toolkit', 'landscape', 'realm', 'testament', 'cornerstone', 'catalyst', 'synergy', 'paradigm', 'ecosystem', 'deep dive',
  // empty adjectives
  'seamless', 'robust', 'powerful', 'cutting-edge', 'innovative', 'groundbreaking', 'transformative', 'holistic', 'dynamic', 'crucial', 'pivotal', 'essential', 'vital', 'comprehensive', 'unparalleled', 'next-level', 'insane', 'mind-blowing', 'life-changing', 'epic', 'ultimate', 'exclusive', 'amazing', 'exciting',
  // office words
  'utilize', 'facilitate', 'commence', 'endeavor', 'kindly', 'hereby', 'regarding', 'in order to', 'at your earliest convenience', 'please do not hesitate', 'feel free to reach out', 'valued', 'esteemed',
  // weasel words
  'very', 'really', 'truly', 'simply', 'just', 'actually', 'basically', 'essentially', 'arguably', 'perhaps', 'somewhat', 'quite', 'a bit', 'many', 'some', 'often', 'various', 'countless', 'numerous', 'maybe', 'probably', 'kind of', 'literally',
  // robot transitions
  'moreover', 'furthermore', 'additionally', 'that said', 'in conclusion', 'to sum up', 'ultimately', 'at the end of the day', "it's worth noting", 'needless to say', "in today's fast-paced world",
  // fake contrast
  'not just', 'more than just', 'the real question is', 'the best part?', 'the result?',
];
// "how often" asks for a number, so it stays allowed (a letter on the dose, Jeremy, December 29, 2026)
const AVOID_RE = new RegExp(`(?<![\\w'-])(?<!\\bhow (?=often\\b))(${AVOID.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\w'-])`, 'gi');
const APP_RE = /\b(the app|our app|app opens|launch-day|iphone|android|app store|google play)\b|#get\b/i;

function emailPart(raw) {
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(raw);
  const data = {};
  if (fm) for (const l of fm[1].split('\n')) { const m = /^(\w+):\s*"?(.*?)"?\s*$/.exec(l); if (m) data[m[1]] = m[2]; }
  const body = (fm ? raw.slice(fm[0].length) : raw.replace(/^(Subject|Preview):.*\n/gm, '')).split(/\n\*\*Sources\*\*\s*\n/)[0].replace(/\n+Dr\. Kivlin[^\n]*\s*$/, '\n');
  return { data, body, hasSources: /\n\*\*Sources\*\*\s*\n/.test(raw) };
}

// plain text, one sentence per entry: links keep their text, marks like [1] go, list items and lines end a sentence
function sentences(body) {
  const text = body
    .replace(/\{\{first_name\|there\}\}/g, 'there')
    .replace(/\b(Dr|Mr|Mrs|Ms|vs|e\.g|i\.e|P\.S)\. /g, '$1\u00a0')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s*\[\d+\]/g, '')
    .replace(/\*\*/g, '')
    .replace(/^\s*(?:[-*]|\d+\.)\s+/gm, '');
  const out = [];
  for (const line of text.split('\n')) {
    const l = line.trim();
    if (!l) continue;
    // split after . ? ! when a space and a capital, a digit, a quote or a bracket follows
    for (const s of l.split(/(?<=[.?!]["”)]?)\s+(?=["“(]?[A-Z0-9½])/)) if (s.trim()) out.push(s.trim());
  }
  return out;
}
const band = (w) => (w <= 8 ? 'short' : w <= 16 ? 'medium' : 'long');
const words = (s) => s.split(/[\s\u00a0]+/).filter((w) => /[\w½]/.test(w)).length;
const commas = (s) => (s.replace(/(\d),(\d)/g, '$1$2').match(/,/g) || []).length;

function check(file, raw, { issue = true } = {}) {
  const { data, body, hasSources } = emailPart(raw);
  const fails = [];
  const subj = data.subject ?? (/^Subject:\s*(.*)$/m.exec(raw)?.[1] || '');
  const preview = data.preview ?? (/^Preview:\s*(.*)$/m.exec(raw)?.[1] || '');
  if (subj.length >= 50) fails.push(`subject is ${subj.length} characters: "${subj}"`);
  if (issue && !data.preview) fails.push('no preview');
  const all = [subj, ...sentences(preview), ...sentences(body)];
  for (const s of all) {
    const w = words(s);
    if (w > 25) fails.push(`${w} words: "${s}"`);
    if (commas(s) > 1) fails.push(`${commas(s)} commas: "${s}"`);
    if (/[—–]/.test(s)) fails.push(`dash: "${s}"`);
    if (/;/.test(s)) fails.push(`semicolon: "${s}"`);
    for (const m of s.matchAll(AVOID_RE)) fails.push(`avoid "${m[1]}": "${s}"`);
    // app: true in the front matter: an issue about the app, allowed since the launch (Jeremy, 2026-12-16)
    if (data.app !== 'true' && APP_RE.test(s)) fails.push(`app line: "${s}"`);
  }
  const urls = [...body.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map((m) => m[1]);
  const links = urls.length + (issue && hasSources ? 1 : 0);
  // ask: reply in the front matter (Jeremy, 2026-12-26): the 1 action is a reply, asked near the top and at the end, with at
  // most 1 link, a read near the end
  const replyIssue = issue && data.ask === 'reply';
  if (replyIssue && links > 2) fails.push(`${links} links in a reply issue (want 1 read, plus the sources link)`);
  if (issue && !replyIssue && (links < 2 || links > 5)) fails.push(`${links} links (want 2 to 5, the sources link included)`);
  // 1 action: 1 link target, asked once at the end from issue 12 on (a choice of letters for 1 question counts as 1)
  const targets = [...new Set(urls)];
  const paras = body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  // a choice: every target sits in 1 list (issue 12: "the 3 letters I would read first")
  const choice = targets.length > 1 && paras.some((p) => targets.every((t) => p.includes(t)));
  if (replyIssue) {
    const at = paras.map((p, i) => (/\breply\b/i.test(p) ? i : -1)).filter((i) => i >= 0);
    // from issue 12 on, the reply ask is at the end only (Jeremy, December 29, 2026)
    if (Number(file.slice(0, 2)) >= 12 ? !at.length || at[0] < paras.length - 4 : at.length < 2 || at[0] > 3 || at.at(-1) < paras.length - 4) fails.push(`the reply ask shows ${at.length} time(s) (want near the top and at the end)`);
    if (targets.length && paras.findIndex((p) => p.includes(targets[0])) < paras.length - (data.app === 'true' ? 7 : 3)) fails.push('the link is not near the end');
  } else if (issue && targets.length) {
    if (targets.length > 1 && !choice) fails.push(`${targets.length} link targets (want 1): ${targets.join(' ')}`);
    const at = paras.map((p, i) => (p.includes(targets[0]) ? i : -1)).filter((i) => i >= 0);
    // from issue 12 on, the ask shows once, at the end (Jeremy, December 29, 2026)
    if (Number(file.slice(0, 2)) >= 12) {
      if (at.length !== 1 || at[0] < paras.length - 3) fails.push(`the ask shows ${at.length} time(s), first in paragraph ${at[0] + 1} (want once, at the end)`);
    } else if (at.length < 2 || at[0] > 3) fails.push(`the ask shows ${at.length} time(s), first in paragraph ${at[0] + 1} (want near the top and at the end)`);
    else if (at.at(-1) < paras.length - 3) fails.push('the last ask is not at the end');
  }
  // welcome: the 1 action is a reply, asked near the top (and again at the end when the email runs past 60 words).
  // A link there is a read, never an ask. The founder wants it short (2026-11-30), so a short welcome asks once.
  if (!issue) {
    const at = paras.map((p, i) => (/\breply\b/i.test(p) ? i : -1)).filter((i) => i >= 0);
    const short = body.split(/\s+/).filter(Boolean).length <= 60;
    if (short ? !at.length || at[0] > 2 : at.length < 2 || at[0] > 2) fails.push(`the reply ask shows ${at.length} time(s), first in paragraph ${at[0] + 1} (want near the top and at the end)`);
    else if (!short && at.at(-1) < paras.length - 3) fails.push('the last reply ask is not at the end');
    for (const p of paras.filter((x) => /\]\(https?:/.test(x))) {
      if (/^(?:\[)?(read|see|click|open|start|try|go|visit|check)\b/i.test(p) || /:\s*\[/.test(p)) fails.push(`a link phrased as an ask (2 actions): "${p}"`);
    }
  }
  // a question answered right away ("The secret? Consistency."): a question of 4 words or fewer with more text after it
  for (const line of [subj, ...body.split('\n')]) {
    const m = /(?:^|[.!]\s+)((?:\S+\s+){0,3}\S+\?)\s+\S/.exec(line.replace(/^\s*(?:[-*]|\d+\.)\s+/, '').replace(/\*\*/g, ''));
    if (m && !/^["“]/.test(m[1])) fails.push(`a question answered right away: "${line.trim()}"`);
  }
  const replies = sentences(body).filter((s) => /\breply\b/i.test(s));
  if (issue && !replyIssue && replies.length && targets.length) fails.push(`a reply ask next to a link ask (2 actions): "${replies[0]}"`);
  // waves: never 3 sentences in a row in the same length band. A list, a bold heading or the greeting starts a new run.
  // The greeting line is taken out first, so the prose right after it is checked too.
  const runs = body.replace(/^\s*Hi \{\{[^\n]*\n/, '')
    .split(/\n(?=\s*(?:[-*]|\d+\.)\s|\*\*[^*]+\*\*\s*$)|(?<=\n\s*(?:[-*]|\d+\.)\s[^\n]*)\n|(?<=\*\*\s*)\n/m)
    .filter((b) => !/^\s*(?:[-*]|\d+\.)\s/.test(b) && !/^\s*\*\*[^*]+\*\*\s*$/.test(b));
  for (const run of runs) {
    const prose = sentences(run);
    for (let i = 2; i < prose.length; i++) {
      const b = band(words(prose[i]));
      if (band(words(prose[i - 1])) === b && band(words(prose[i - 2])) === b) fails.push(`3 ${b} sentences in a row, ending: "${prose[i]}"`);
    }
  }
  // the first line after the greeting: about her ("you", "your") with a number or a tension
  const first = paras.find((p) => !/^Hi \{\{/.test(p)) || '';
  if (issue && !(/\byou(r|'re)?\b/i.test(first) && /\d|\?/.test(first))) fails.push(`first line has no "you" with a number or a question: "${first}"`);
  const count = words(body.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'));
  if (count > 350) fails.push(`${count} words in the body (want 350 or fewer)`);
  console.log(`${fails.length ? 'FAIL' : 'ok  '} ${file}: ${subj.length} chars, ${links} links, ${count} words`);
  for (const f of fails) console.log(`     - ${f}`);
  return fails.length;
}

let bad = 0;
for (const f of fs.readdirSync(DIR).filter((x) => /^\d+-.+\.md$/.test(x)).sort()) {
  const n = Number(f.slice(0, 2));
  if (n < from || n > to) continue;
  bad += check(f, fs.readFileSync(path.join(DIR, f), 'utf8')) ? 1 : 0;
}
const welcome = path.join(DIR, '..', 'welcome.md');
if (fs.existsSync(welcome)) bad += check('welcome.md', fs.readFileSync(welcome, 'utf8').split(/\n---\n/)[0], { issue: false }) ? 1 : 0;
console.log(bad ? `\n${bad} file(s) to fix.` : '\nAll clean.');
process.exit(bad ? 1 : 0);
