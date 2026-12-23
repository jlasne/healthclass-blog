import { notFound } from 'next/navigation';
import { Cat } from '@/components/Cat';
import { ResourceByline } from '@/components/ResourceByline';
import { Mdx } from '@/components/Mdx';
import { JsonLd } from '@/components/JsonLd';
import { Tool } from '@/components/tools';
import { KegelPage } from '@/components/kegel/KegelPage';
import { StoreBlock } from '@/components/StoreBlock';
import { AppCta, ClassBlock, CompareBlock, DoctorNote, ForBlock, NextSteps, ShortAnswer, Title } from '@/components/Resource';
import { fmtDate } from '@/lib/articles';
import { FAMILIES, getResource, getResources, nextSteps, type Resource } from '@/lib/resources';
import { appId, breadcrumbs, danaId, dt, graph, meta, orgId, siteId } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

// built at each deploy and once a day (the daily rebuild, worker.ts): a letter dated today appears that morning
export const revalidate = false;
// every page exists at build time; an unknown address is a 404, never a page built on the spot
export const dynamicParams = false;
export function generateStaticParams() {
  return getResources().map((r) => ({ family: r.family, slug: r.slug }));
}

type P = { params: Promise<{ family: string; slug: string }> };

export async function generateMetadata({ params }: P) {
  const { family, slug } = await params;
  const r = getResource(family, slug);
  if (!r) return {};
  const m = meta({ title: r.seoTitle, description: r.description, path: r.path, type: 'article' });
  // signed by the team (the layout's default author is Dr. Kivlin, for the letters she writes)
  return { ...m, keywords: r.keywords, authors: [{ name: 'The Health Class team', url: '/resources' }], creator: 'Health Class', openGraph: { ...m.openGraph, type: 'article', publishedTime: r.date, modifiedTime: r.updated, section: FAMILIES[r.family].name, tags: r.keywords } };
}

const MEDICAL = ['made-for-you', 'kegel-exercises', 'classes'];

function ld(r: Resource) {
  const url = absoluteUrl(r.path);
  const fam = FAMILIES[r.family];
  const crumbs = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }, { name: fam.name, path: `/resources/${r.family}` }, { name: r.title, path: r.path }]);
  return [
    {
      // health pages are medical web pages for Google; the comparisons and tools stay plain web pages
      '@type': MEDICAL.includes(r.family) ? 'MedicalWebPage' : 'WebPage',
      '@id': `${url}#page`,
      name: r.title,
      headline: r.seoTitle,
      description: r.description,
      url,
      image: absoluteUrl(`${r.path}/opengraph-image`),
      datePublished: dt(r.date),
      dateModified: dt(r.updated),
      inLanguage: 'en-US',
      keywords: r.keywords.join(', '),
      audience: { '@type': 'PeopleAudience', audienceType: 'Women', suggestedGender: 'female', suggestedMinAge: 16 },
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      isPartOf: { '@id': siteId },
      breadcrumb: crumbs,
      citation: r.sources.map((s) => ({ '@type': 'CreativeWork', name: s.text, url: s.url })),
      // the byline names Dr. Kivlin (who stands behind the classes) and the app; never reviewedBy: she does not review each page
      mentions: [{ '@id': danaId }, ...(r.family === 'compare' || r.family === 'classes' ? [{ '@id': appId }] : [])],
    },
    ...(r.faq.length ? [{ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: r.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
  ];
}

export default async function Page({ params }: P) {
  const { family, slug } = await params;
  const r = getResource(family, slug);
  if (!r) notFound();
  // a Kegel exercise: its own simple template (components/kegel/), the same metadata and structured data
  if (r.family === 'kegel-exercises') return <><KegelPage r={r} /><JsonLd data={graph(...ld(r))} /></>;
  const fam = FAMILIES[r.family];
  const byline = <ResourceByline />;
  // a tool page lists every other free tool, so each tool links to all the others
  const otherTools = r.tool ? getResources('tools').filter((t) => t.slug !== r.slug) : [];
  return (
    <article className={`res res--${r.family} tone--${r.tone}`} data-hue={fam.hue}>
      <header className="post-hd">
        <div className="post-hd__in">
          <div className="post-hd__top">
            <a className="post-hd__back" href="/resources">Resources</a>
            <a className="pill pill--link" href={`/resources/${r.family}`}>{fam.name}</a>
            <span className="post-hd__meta">Updated <time dateTime={r.updated}>{fmtDate(r.updated)}</time> · {r.minutes} min read</span>
          </div>
          <div className="post-hd__art" aria-hidden="true"><Cat pose={r.cat} width={120} priority /></div>
          <h1 className="h1"><Title text={r.title} /></h1>
          <p className="lede">{r.excerpt}</p>
          {!r.tool && byline}
        </div>
      </header>

      <div className="read">
        {/* a tool page: the tool comes straight under the H1 and its line, before the byline and the short answer */}
        {r.tool && <div className="res__tool" data-tool={r.tool}><Tool id={r.tool} /></div>}
        {r.tool && byline}
        <ShortAnswer text={r.answer} app={r.family === 'compare'} />
        <CompareBlock r={r} />
        <ClassBlock r={r} />
        <ForBlock r={r} />
        <div className="prose prose--res">
          <Mdx source={r.body} slug={r.slug} />
        </div>
        <DoctorNote lines={r.doctor} />
        {r.appBlock && <StoreBlock />}
      </div>

      <AppCta title={r.cta.title} line={r.cta.line} from={r.tool ? `tool-${r.slug}` : `${r.family}-${r.slug}`} />

      <div className="read">
        <div className="post-foot" style={{ marginTop: 8 }}>
          {r.faq.length > 0 && (
            <section aria-labelledby="faq">
              <h2 id="faq" className="h3" style={{ marginBottom: 6 }}>Quick answers</h2>
              <div className="faq">
                {r.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <div><p>{f.a}</p></div>
                  </details>
                ))}
              </div>
            </section>
          )}
          {r.sources.length > 0 && (
            <section className="sources" aria-labelledby="sources">
              <h2 id="sources">Sources</h2>
              <ol>
                {r.sources.map((s, i) => (
                  <li key={s.url} id={`src-${i + 1}`}>
                    {s.text} <a href={s.url} rel="noopener nofollow" target="_blank">{new URL(s.url).hostname.replace(/^www\./, '')}</a>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>

      {otherTools.length > 0 && (
        <div className="read">
          <section className="tools-more" aria-labelledby="more-tools">
            <h2 id="more-tools" className="h3">More free tools</h2>
            <ul>
              {otherTools.map((t) => (
                <li key={t.path}><a href={t.path}><b>{t.title}</b><span>{t.excerpt}</span></a></li>
              ))}
            </ul>
            <p><a className="arrow" href="/resources/tools">All free tools</a></p>
          </section>
        </div>
      )}

      <NextSteps items={nextSteps(r, 8)} letters={r.letters} />
      <JsonLd data={graph(...ld(r))} />
    </article>
  );
}
