// The byline of a resource page: written by the team. Once Dr. Kivlin has read a page and the founders confirm it,
// the page's front matter gets `reviewed: <date>` and the byline says so, with a link to her page.
// Never set `reviewed` on a page she has not read (content/resources/PLAN.md, "Medical review").
import { Logo } from '@/components/Logo';
import { fmtDate } from '@/lib/articles';
import type { Resource } from '@/lib/resources';

export function ResourceByline({ r }: { r: Resource }) {
  return (
    <div className="byline">
      <span className="byline__mark" aria-hidden="true"><Logo /></span>
      <div>
        <b>The Health Class team</b>
        {r.reviewed ? (
          <span>
            Reviewed by <a href="/dana-kivlin">Dr. Kivlin, board-certified urologist</a>, on{' '}
            <time dateTime={r.reviewed}>{fmtDate(r.reviewed)}</time>. Education, not medical advice.
          </span>
        ) : (
          <span>Education, not medical advice. Sources at the end.</span>
        )}
      </div>
    </div>
  );
}
