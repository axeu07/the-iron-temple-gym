/**
 * Footer: both temples' contacts, socials, quick links and a giant outlined IRON TEMPLE that fills
 * with molten red as you reach the bottom (scrubbed in <Effects />: [data-ft-fill] / [data-ft-fill-inner]).
 */
import { branchList, email, footer, fullAddress, nav, site, socials, telLink, waLink } from "@/lib/content";
import { hoursRows } from "@/lib/hours";
import Logo from "./Logo";
import { Icon, Tag } from "./ui";

export default function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="wrap ft-grid">
        <div className="ft-brand">
          <Logo />
          <p className="ft-line">{footer.line}</p>
          <p className="ft-motto">{site.motto}</p>
          <div className="ft-social">
            {branchList.map((b) => (
              <a key={b.id} href={b.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${b.instagram.handle}`}>
                <Icon name="insta" />
                <span>{b.instagram.handle}</span>
              </a>
            ))}
            <a href={socials.facebook.url} target="_blank" rel="noopener noreferrer" aria-label={`Facebook ${socials.facebook.handle}`}>
              <Icon name="fb" />
              <span>{socials.facebook.handle}</span>
            </a>
            <a href={`mailto:${email.value}`}>
              <Icon name="mail" />
              <span>{email.value}</span>
            </a>
          </div>
        </div>

        {branchList.map((b) => (
          <div key={b.id} className="ft-col">
            <h3 className="ft-h">
              {b.short} <span data-stage={b.stage}>{b.stageLabel}</span>
            </h3>
            <address>{fullAddress(b)}</address>
            <ul className="ft-hours">
              {hoursRows(b).map((r) => (
                <li key={r.days}>
                  <span>{r.days}</span>
                  <span>{r.label}</span>
                </li>
              ))}
            </ul>
            <p className="ft-links">
              <a href={telLink(b)}>{b.phoneDisplay}</a>
              <a href={waLink(b.whatsapp.value)} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
                Map
              </a>
            </p>
          </div>
        ))}

        <nav className="ft-col ft-nav" aria-label="Footer">
          <h3 className="ft-h">The temple</h3>
          <ul>
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href={nav.cta.href}>{nav.cta.label}</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="ft-word" aria-hidden>
        <span className="ft-word-outline">Iron Temple</span>
        <span className="ft-word-fill" data-ft-fill>
          <span data-ft-fill-inner>Iron Temple</span>
        </span>
      </div>

      <div className="wrap ft-base">
        <p>
          © {site.name}, {site.city}. {footer.since} {!footer.sinceConfirmed && <Tag />}
        </p>
        <a href="#top" className="ft-top">
          Back to the gates <Icon name="arrow" />
        </a>
      </div>
    </footer>
  );
}
