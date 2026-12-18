"use client";
/**
 * 10 Visit, merged into the top of the footer: temple switch, address, hours and directions on the left;
 * the chosen temple's photo on the right. "Load the map" swaps the photo for a Google Maps embed (no
 * third-party request until the visitor asks).
 */
import { useState } from "react";
import { useBranch } from "@/lib/branch";
import { fullAddress, telLink, visit, waLink } from "@/lib/ik/content";
import { hoursRows } from "@/lib/ik/hours";
import { SectionHead } from "./Section";
import { Picture } from "./Media";
import Button, { WhatsAppIcon } from "./Button";
import BranchToggle from "./BranchToggle";
import { Confirm, StatusChip } from "./ui";

export default function Visit() {
  const [map, setMap] = useState(false);
  const b = useBranch();
  return (
    <div id="visit" data-section="visit" aria-labelledby="visit-title" className="visit vs-merged" role="region">
      <div className="wrap vs-grid">
        <div className="vs-info">
          <SectionHead id="visit" title={visit.heading} sub={visit.sub} />
          <BranchToggle className="vs-bt reveal" />
          <div className="vs-card reveal">
            <p className="vs-name">
              {b.name} <span className="vs-stage">{b.stageLabel}</span>
            </p>
            <p>{fullAddress(b)}</p>
            <ul className="vs-hours">
              {hoursRows(b).map((r) => (
                <li key={r.days}>
                  <span>{r.days}</span> <span>{r.label}</span>
                </li>
              ))}
            </ul>
            <p className="vs-note">
              <Confirm confirmed={b.hoursConfirmed} /> {b.hoursNote}
            </p>
            <StatusChip />
            <p>
              <a href={telLink(b)}>{b.phoneDisplay}</a>
            </p>
          </div>
          <div className="vs-actions reveal">
            <Button href={b.mapsUrl} external>
              Get directions
            </Button>
            <Button href={waLink(`Hi Iron Temple (${b.short})! I'd like to visit.`, b)} external variant="ghost" icon={<WhatsAppIcon />}>
              WhatsApp
            </Button>
          </div>
        </div>

        <div className="vs-photo reveal">
          {map ? (
            <iframe key={b.id} title={`Map: ${fullAddress(b)}`} src={b.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          ) : (
            <Picture key={b.id} id={b.photo} alt={b.name} sizes="(min-width: 1024px) 50vw, 100vw" />
          )}
          <button type="button" className="vs-photo-toggle" onClick={() => setMap((m) => !m)} aria-pressed={map}>
            <span className="vs-pin" aria-hidden />
            {map ? "Show photo" : visit.mapButton}
          </button>
        </div>
      </div>
    </div>
  );
}
