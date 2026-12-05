// The byline of a resource page: written by the team, who make the classes Dr. Kivlin teaches. It names her and links
// her page (who stands behind the site), and never says she wrote, reviewed or approved the page: she does not review
// each page (founders, December 5, 2026). Never "Reviewed by", "Written by" or "Approved by" Dr. Kivlin here.
import { Logo } from '@/components/Logo';

export function ResourceByline() {
  return (
    <div className="byline">
      <span className="byline__mark" aria-hidden="true"><Logo /></span>
      <div>
        <b>The Health Class team</b>
        <span>
          Makers of the pelvic floor classes by <a href="/dana-kivlin">Dr. Kivlin, board-certified urologist</a>.
          Education, not medical advice.
        </span>
      </div>
    </div>
  );
}
