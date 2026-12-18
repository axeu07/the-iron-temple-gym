/* eslint-disable @next/next/no-img-element */
/**
 * The Iron Temple's official logo (the silver medallion with the sword), cut out from
 * media_and_info/images/logos/iron_temple_shield_logo_white_bg.png onto transparent PNGs:
 *   /logo-medallion.png  the round medallion only (square), for compact spots, icons and rings
 *   /logo-metal.png      the full logo with the sword (tall, about 0.46 : 1), for headers
 * Shared by all three design options. Decorative unless `title` is given.
 */
export function Crest({ className = "", title, full = false }: { className?: string; title?: string; full?: boolean }) {
  const variant = full ? "crest-full" : "crest-medallion";
  return (
    <img
      src={full ? "/logo-metal.png" : "/logo-medallion.png"}
      width={full ? 223 : 220}
      height={full ? 485 : 220}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      className={`crest crest-img ${variant} ${className}`}
      decoding="async"
    />
  );
}

export default function Logo({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <span className="logo">
      <span className="logo-mark" aria-hidden>
        <Crest />
      </span>
      {wordmark && (
        <span className="logo-word">
          <span className="logo-the">The</span>
          <span className="logo-name">Iron Temple</span>
        </span>
      )}
    </span>
  );
}
