/**
 * Two counter-scrolling marquee bands between sections (pure CSS animation, paused for reduced motion).
 * The list is rendered twice so the loop is seamless; the copy is aria-hidden after the first.
 */
import { bands } from "@/lib/content";

function Row({ items, reverse = false, tone }: { items: readonly string[]; reverse?: boolean; tone: "blood" | "steel" }) {
  return (
    <div className={`band band-${tone} ${reverse ? "is-rev" : ""}`}>
      <div className="band-track">
        {[0, 1].map((k) => (
          <ul key={k} className="band-list" aria-hidden={k === 1 || undefined}>
            {items.map((t) => (
              <li key={t}>
                <span>{t}</span>
                <svg viewBox="0 0 24 24" aria-hidden className="band-mark">
                  <path d="M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6L12 17.2 5.8 21.8l2.4-7.6L2 9.6h7.6z" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Bands({ variant = "a" }: { variant?: "a" | "b" }) {
  return (
    <div className="bands" aria-label={variant === "a" ? "What we train" : "Our creed"} role="note">
      {variant === "a" ? (
        <>
          <Row items={bands.a} tone="blood" />
          <Row items={bands.b} reverse tone="steel" />
        </>
      ) : (
        <Row items={bands.b} tone="steel" />
      )}
    </div>
  );
}
