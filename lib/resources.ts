import 'server-only';
// The resources: one .mdx file per page in content/resources/<family>/<slug>.mdx, in 5 families (tools, compare,
// classes, made-for-you, kegel-exercises). Drop a new file in a family folder and it shows up everywhere on the next build: its
// family page, /resources, the sitemap and llms.txt. A future `date` keeps it hidden until that day (hourly re-render).
// Every page is written by the Health Class team, teaches and never diagnoses; the template adds the doctor note.
import { exists, list as listDir, readText } from './files';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Pose } from '@/components/Cat';
import type { Faq, Source } from './articles';
import { appFacts, fillFacts, usesFacts } from './app-facts';

export type Tone = 'rosy' | 'plum' | 'blush' | 'sky';
export type FamilyId = 'tools' | 'compare' | 'classes' | 'made-for-you' | 'kegel-exercises';

export type Hue = 'rose' | 'blush' | 'sky' | 'blue' | 'plum';

export type Family = {
  id: FamilyId;
  name: string;          // the name people see
  h1: string;            // the family page title, with *one* word in italics
  line: string;          // one line under it
  seoTitle: string;
  description: string;
  cat: Pose;
  tone: Tone;
  hue: Hue;              // the full color of the family's pages (app/bold.css): the header, the hero, the buttons
  icon: string;
};

export const FAMILIES: Record<FamilyId, Family> = {
  tools: {
    id: 'tools',
    name: 'Free tools',
    h1: 'Free tools for your *pelvic floor*.',
    line: 'Quizzes, timers and charts. Your result shows on the screen. No email, no sign up.',
    seoTitle: 'Free pelvic floor tools: quizzes, Kegel timer, bladder diary',
    description: 'Free pelvic floor and bladder tools for women: a leak type quiz, a Kegel timer, a bladder diary and more. Results on screen, no email needed.',
    cat: 'think',
    tone: 'sky',
    hue: 'sky',
    icon: 'timer',
  },
  compare: {
    id: 'compare',
    name: 'Side by side',
    h1: 'Pelvic floor apps, *side by side*.',
    line: 'Health Class next to other apps and methods. What each one does best, with dated facts and sources.',
    seoTitle: 'Pelvic floor apps compared: Health Class vs Squeezy, Perifit, Elvie and more',
    description: 'Pelvic floor apps and methods compared side by side: price, plan, who made it, what each does best. Facts dated and sourced.',
    cat: 'selfie',
    tone: 'plum',
    hue: 'plum',
    icon: 'users',
  },
  classes: {
    id: 'classes',
    name: 'The classes',
    h1: 'The classes, *week by week*.',
    line: 'What each class in the app teaches, from day 1 to day 42.',
    seoTitle: 'Pelvic floor classes for women: 6-week programs, week by week',
    description: 'The pelvic floor classes in the Health Class app, week by week: Pelvic Floor 101 and Bladder leaks, plus the classes on the way.',
    cat: 'lift',
    tone: 'rosy',
    hue: 'rose',
    icon: 'calendar',
  },
  'made-for-you': {
    id: 'made-for-you',
    name: 'Made for you',
    h1: 'Made for *you*.',
    line: 'Your moment, your goal, and the class that fits it. Pick the one that sounds like you.',
    seoTitle: 'Pelvic floor help for your moment: sneezing, running, after birth, menopause',
    description: 'Pelvic floor help for the moment you live: leaks when you sneeze, laugh or run, after birth, in menopause. Your goal and the class that fits.',
    cat: 'cheer',
    tone: 'blush',
    hue: 'blush',
    icon: 'heart',
  },
  // one exercise per page, from the class exercises: the position, the cues, the count (components/kegel/)
  'kegel-exercises': {
    id: 'kegel-exercises',
    name: 'Kegel exercises',
    h1: 'Kegel exercises, *step by step*.',
    line: 'One exercise per page: the position, the steps and the count. Grouped by level, from Easy to Very difficult.',
    seoTitle: 'Kegel exercises for women: step by step, with the counts',
    description: 'Kegel exercises for women, one per page. Lying down, the bridge and belly breathing come first. Each has the steps, the count and the fixes.',
    cat: 'lie-back',
    tone: 'rosy',
    hue: 'blue',
    icon: 'timer',
  },
};
export const FAMILY_IDS = Object.keys(FAMILIES) as FamilyId[];
export const isFamily = (f: string): f is FamilyId => (FAMILY_IDS as string[]).includes(f);

// the blocks a family adds to its pages (all optional; the template shows what the front matter gives)
export type CompareRow = { label: string; us: string; them: string };
export type Week = { title: string; line: string };
// kegel exercises: one phase of the cue loop (the word, its seconds, where the pelvic floor goes: up on a squeeze,
// down on an in-breath, rest at its resting line)
export type CuePhase = { word: string; s: number; to: 'up' | 'down' | 'rest' };
// kegel exercises: the 4 levels, easiest first (the founders' folders, from the difficulty on each NAFC sheet).
// The hub groups the pages by level in this order; each page shows its level by its title and in "The exercise".
export type Level = 'easy' | 'moderate' | 'difficult' | 'very-difficult';
// label: the name people see; short: after the label in "The exercise" ("Easy, for every fitness level");
// line: under the group's title on the hub, who the level is for
export const LEVELS: Record<Level, { label: string; short: string; line: string }> = {
  easy: { label: 'Easy', short: 'for every fitness level', line: 'For every fitness level. Start here.' },
  moderate: { label: 'Moderate', short: 'once the Easy moves feel easy', line: 'Once the Easy moves feel easy. Your arms and legs move more, and some moves need balance.' },
  difficult: { label: 'Difficult', short: 'for a steady core', line: 'For a steady core. Your legs leave the floor, or you add a band, light weights or a lunge.' },
  'very-difficult': { label: 'Very difficult', short: 'once the Difficult moves feel steady', line: 'Once the Difficult moves feel steady. A side plank, or both legs up against a band or a ball.' },
};
export const LEVEL_IDS = Object.keys(LEVELS) as Level[];
export type Resource = {
  family: FamilyId;
  slug: string;
  path: string;            // /resources/<family>/<slug>
  title: string;           // the page's h1, in the site's voice
  seoTitle: string;        // the search query, for the <title>
  description: string;     // 150 characters, for Google
  excerpt: string;         // the lede under the title
  answer: string;          // the short answer, in a box at the top
  date: string;
  updated: string;
  tone: Tone;
  cat: Pose;
  keywords: string[];
  faq: Faq[];
  sources: Source[];
  links: string[];         // other resources, as "family/slug"
  letters: string[];       // letters, as their slug
  doctor: string[];        // "See a doctor first if" lines for this page (the template adds the general note)
  cta: { title: string; line?: string };
  appBlock?: boolean;      // the small store block above the letters (founder, 2026-12-23: comparisons and the urologist program page)
  // tools
  tool?: string;
  // compare
  rival?: { name: string; maker?: string; url: string; checked: string };
  table?: CompareRow[];
  wins?: { them: string[]; us: string[] };
  pick?: { them: string; us: string };
  // compare, 3 sides or more ("Elvie Trainer vs Perifit", "best pelvic floor app"): Health Class is one of the sides
  sides?: { name: string; url?: string; checked?: string }[];
  rows?: { label: string; values: string[] }[];
  winsBy?: { name: string; points: string[] }[];
  pickBy?: { name: string; text: string }[];
  // classes
  status?: 'live' | 'soon';
  facts?: string[];
  weeks?: Week[];
  // made for you
  goal?: string;
  fit?: string;            // the class that fits, as "classes/slug"
  // kegel exercises
  level?: Level;           // easy | moderate | difficult | very-difficult (LEVELS above)
  position?: string;       // the position, in a few words ("Lying on your back, knees bent")
  line?: string;           // one line for the hub's list
  cue?: CuePhase[];        // one rep of the exercise, looped by the cue animation
  figure?: 'human-breathing' | 'human-breathing-360' | 'human-kegel-lying' | 'human-bridge' | 'human-kegel-sitting' | 'human-kegel-standing' | 'human-knack' | 'human-ball-squeeze' | 'human-pelvic-tilt' | 'human-ta-march' | 'human-heel-slide' | 'human-gentle-crunch' | 'human-oblique-press' | 'human-trunk-rotation' | 'human-knee-to-chest' | 'human-bridge-toes-up'; // a drawn person in place of the cat in the figure (components/kegel/, see components/kegel/FIGURES.md)
  counts?: { label: string; value: string }[];
  appChecked?: string;     // set when the page shows app facts ({app.*}): the day those facts were checked
  body: string;
  minutes: number;
  words: number;
};

const DIR = 'content/resources';
let cache: Resource[] | null = null;

const d = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ''));
// {app.price} and the other app facts (lib/app-facts.ts), filled in every string of the front matter
const fill = (v: unknown): unknown => (typeof v === 'string' ? fillFacts(v) : Array.isArray(v) ? v.map(fill) : v && typeof v === 'object' && !(v instanceof Date) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)])) : v);

function load(): Resource[] {
  if (cache && process.env.NODE_ENV === 'production') return cache;
  const list: Resource[] = [];
  for (const family of FAMILY_IDS) {
    const dir = `${DIR}/${family}`;
    if (!exists(dir)) continue;
    for (const f of listDir(dir).filter((x) => x.endsWith('.mdx'))) {
      const raw = readText(`${dir}/${f}`);
      const parsed = matter(raw);
      const data = fill(parsed.data) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
      const content = fillFacts(parsed.content);
      // a page that shows app facts is as fresh as those facts: a change in lib/app-facts.ts moves its updated date
      const app = usesFacts(raw) ? appFacts.checked : undefined;
      const rt = readingTime(content.replace(/<[^>]+>/g, ' '));
      const slug = f.replace(/\.mdx$/, '');
      list.push({
        family,
        slug,
        path: `/resources/${family}/${slug}`,
        title: String(data.title),
        seoTitle: String(data.seoTitle ?? data.title),
        description: String(data.description ?? ''),
        excerpt: String(data.excerpt ?? data.description ?? ''),
        answer: String(data.answer ?? ''),
        date: d(data.date),
        updated: [d(data.updated ?? data.date), app ?? ''].sort().pop() as string,
        tone: (data.tone ?? FAMILIES[family].tone) as Tone,
        cat: (data.cat ?? FAMILIES[family].cat) as Pose,
        keywords: (data.keywords ?? []) as string[],
        faq: (data.faq ?? []) as Faq[],
        sources: (data.sources ?? []) as Source[],
        links: (data.links ?? []) as string[],
        letters: (data.letters ?? []) as string[],
        doctor: (data.doctor ?? []) as string[],
        cta: (data.cta ?? { title: 'Laugh, run and jump *again*.' }) as Resource['cta'],
        appBlock: data.appBlock === true,
        tool: data.tool ? String(data.tool) : undefined,
        rival: data.rival ? { ...data.rival, checked: d(data.rival.checked) } : undefined,
        table: data.table,
        wins: data.wins,
        pick: data.pick,
        sides: data.sides ? (data.sides as { name: string; url?: string; checked?: unknown }[]).map((x) => ({ ...x, checked: x.checked ? d(x.checked) : undefined })) : undefined,
        rows: data.rows,
        winsBy: data.winsBy,
        pickBy: data.pickBy,
        status: data.status,
        facts: data.facts,
        weeks: data.weeks,
        goal: data.goal ? String(data.goal) : undefined,
        fit: data.fit ? String(data.fit) : undefined,
        level: data.level ? (String(data.level) as Level) : undefined,
        position: data.position ? String(data.position) : undefined,
        line: data.line ? String(data.line) : undefined,
        cue: data.cue,
        figure: data.figure ? (String(data.figure) as Resource['figure']) : undefined,
        counts: data.counts,
        appChecked: app,
        body: content,
        minutes: Math.max(1, Math.round(rt.minutes)),
        words: rt.words,
      });
    }
  }
  cache = list.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  return cache;
}

// newest first; a page dated in the future stays hidden until that day
export function getResources(family?: FamilyId): Resource[] {
  const today = new Date().toISOString().slice(0, 10);
  return load().filter((r) => r.date <= today && (!family || r.family === family));
}

export function getResource(family: string, slug: string) {
  return getResources().find((r) => r.family === family && r.slug === slug) ?? null;
}

// "family/slug" to a live page (links to pages not out yet are skipped, so a page never links to a 404)
export function resolve(ref: string) {
  const [family, slug] = ref.split('/');
  return getResource(family, slug);
}

// the links under a page: the ones it names first, then one page from each other family, then the same family,
// then the rest
export function nextSteps(r: Resource, n = 6) {
  const named = r.links.map(resolve).filter((x): x is Resource => Boolean(x) && x!.path !== r.path);
  const seen = new Set([r.path, ...named.map((x) => x.path)]);
  const rest = getResources().filter((x) => !seen.has(x.path));
  const others = FAMILY_IDS.filter((f) => f !== r.family && !named.some((x) => x.family === f))
    .map((f) => rest.find((x) => x.family === f))
    .filter((x): x is Resource => Boolean(x));
  const same = rest.filter((x) => x.family === r.family);
  const out: Resource[] = [];
  // then any other page, newest first, so the cards always fill full rows
  for (const x of [...named, ...others, ...same, ...rest]) if (!out.some((o) => o.path === x.path)) out.push(x);
  return out.slice(0, n);
}

// italics in a title: "Free tools for your *pelvic floor*." becomes ["Free tools for your ", <em>pelvic floor</em>, "."]
export function splitEm(s: string): { text: string; em: boolean }[] {
  return s.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => (p.startsWith('*') && p.endsWith('*') ? { text: p.slice(1, -1), em: true } : { text: p, em: false }));
}
export const plain = (s: string) => s.replace(/\*/g, '');
