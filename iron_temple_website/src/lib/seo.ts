/** HealthClub structured data for both temples, built from content.ts so it never drifts from the page. */
import { branchList, email, site, socials, type Branch } from "./content";

// TO CONFIRM: the gym has no website yet (Google shows "Add website"). Override with NEXT_PUBLIC_SITE_URL.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://theirontemple.in";

const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const club = (b: Branch) => ({
  "@type": "HealthClub",
  "@id": `${SITE_URL}/#${b.id}`,
  name: b.name,
  url: SITE_URL,
  telephone: b.phoneE164,
  email: email.value,
  image: `${SITE_URL}/og.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${b.address.line1}, ${b.address.line2}`,
    addressLocality: b.address.city,
    addressRegion: b.address.region,
    postalCode: b.address.postalCode,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng },
  // Only confirmed hours go into structured data.
  ...(b.hoursConfirmed
    ? {
        openingHoursSpecification: b.hours.flatMap((h, d) => (h ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAY[d], opens: h.open, closes: h.close }] : [])),
      }
    : {}),
  ...(b.stage === "open" ? { aggregateRating: { "@type": "AggregateRating", ratingValue: b.rating.value, reviewCount: b.rating.count } } : {}),
  sameAs: [b.instagram.url, socials.facebook.url],
});

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [{ "@type": "Organization", "@id": `${SITE_URL}/#org`, name: site.name, url: SITE_URL, logo: `${SITE_URL}/logo.png`, slogan: site.tagline }, ...branchList.map(club)],
};
