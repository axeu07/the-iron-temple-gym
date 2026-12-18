/** Option 3 · footer: the big tagline, both temples, contact and the motto. */
import { branchList, email, footer, site, socials } from "@/lib/content";
import { Crest } from "@/components/Logo";
import { NAV_LINKS } from "@/lib/fy/nav";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot__big" aria-label={site.tagline}>
          Here we worship <span className="hl">fitness.</span>
        </p>
        <div className="foot__cols">
          <div className="foot__brand">
            <Crest className="foot__crest" />
            <p>
              <b>{site.name}</b>
              <br />
              {site.motto}
            </p>
          </div>
          {branchList.map((b) => (
            <div key={b.id}>
              <p className="k">{b.short}</p>
              <p>
                {b.address.line1}
                <br />
                {b.address.line2}
                <br />
                {b.address.city} {b.address.postalCode}
              </p>
              <p>
                <a href={`tel:${b.phoneE164}`}>{b.phoneDisplay}</a>
                <br />
                <a href={b.instagram.url} target="_blank" rel="noopener noreferrer">
                  {b.instagram.handle}
                </a>
              </p>
            </div>
          ))}
          <div>
            <p className="k">On this page</p>
            <ul className="foot__links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="k">Contact</p>
            <p>
              <a href={`mailto:${email.value}`}>{email.value}</a>
              <br />
              <a href={socials.facebook.url} target="_blank" rel="noopener noreferrer">
                {socials.facebook.label} {socials.facebook.handle}
              </a>
            </p>
          </div>
        </div>
        <div className="foot__base">
          <span>
            © {site.name}, {site.city}
          </span>
          <span>{footer.line}</span>
        </div>
      </div>
    </footer>
  );
}
