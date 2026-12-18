/**
 * Footer: hills silhouette (parallax), then brand / address / hours and, on the same row, an outline
 * "IKIGAI" that fills with ember as you reach the bottom (scrubbed in <Effects />, transform only) with
 * the four contact rings beside it (FooterRings: they roll out to the right, under the map), then links.
 */
import { branchList, footer, fullAddress, nav, site, telLink } from "@/lib/ik/content";
import { hoursRows } from "@/lib/ik/hours";
import FooterRings from "./FooterRings";
import Hills from "./Hills";
import Logo from "./Logo";
import Visit from "./Visit";
import { Confirm } from "./ui";

export default function Footer() {
  return (
    <footer className="footer">
      <Visit />
      <div className="ft-hero">
        <div className="ft-hills" data-ft-hills>
          <Hills className="footer-hills" />
        </div>
      </div>
      <div className="wrap footer-grid ft-grid">
        <div className="footer-brand">
          <Logo />
          <p className="footer-line">{footer.line}</p>
          <p className="footer-motto">{footer.motto}</p>
          <p className="footer-meaning" lang="hi">
            {footer.meaning}
          </p>
        </div>
        {branchList.map((b) => (
          <div key={b.id}>
            <h2 className="footer-h">{b.short}</h2>
            <p>{fullAddress(b)}</p>
            <p>
              <a href={telLink(b)}>{b.phoneDisplay}</a>
            </p>
            {hoursRows(b).map((r) => (
              <p key={r.days} className="muted">
                {r.days} · {r.label}
              </p>
            ))}
            {!b.hoursConfirmed && <Confirm confirmed={false} />}
          </div>
        ))}
        <div className="ft-mark">
          <div className="ft-word" aria-hidden>
            <span className="ft-word-outline">IRON TEMPLE</span>
            <span className="ft-word-fill" data-ft-fill>
              <span className="ft-word-fill-inner" data-ft-fill-inner>
                IRON TEMPLE
              </span>
            </span>
          </div>
          {/* mobile only: the brand block is hidden and its tagline sits beside the big word */}
          <div className="ft-tag">
            <p className="footer-line">{footer.line}</p>
            <p className="footer-meaning" lang="hi">
              {footer.meaning}
            </p>
          </div>
          <FooterRings />
        </div>
        <nav aria-label="Footer" className="footer-nav">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href={nav.cta.href}>{nav.cta.label}</a>
        </nav>
      </div>
      <div className="wrap footer-base">
                <p>
          © {new Date().getFullYear()} {site.name}, {site.city}. Website preview: details marked TO CONFIRM are awaiting confirmation.
        </p>
      </div>
    </footer>
  );
}
