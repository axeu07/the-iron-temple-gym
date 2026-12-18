"use client";
/**
 * XIV · Find the temple. One card per branch: photo (click-to-load Google Maps, so no third-party
 * request until asked), live status, address, hours, and call / WhatsApp / directions.
 * The visitor's chosen temple is highlighted and listed first.
 */
import { useState } from "react";
import { branchList, fullAddress, telLink, visit, waLink, type Branch } from "@/lib/content";
import { hoursRows } from "@/lib/hours";
import { useBranchId } from "@/lib/branch";
import Section, { SectionHead } from "./Section";
import Button, { WhatsAppIcon } from "./Button";
import { Picture } from "./Media";
import { Confirm, Icon, StatusChip } from "./ui";

function VisitCard({ b, chosen, i }: { b: Branch; chosen: boolean; i: number }) {
  const [map, setMap] = useState(false);
  return (
    <article className={`vs-card reveal ${chosen ? "is-chosen" : ""}`} data-stage={b.stage} style={{ ["--d" as string]: `${i * 140}ms` }}>
      <div className="vs-media">
        {map ? (
          <iframe title={`Map: ${b.name}`} src={b.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        ) : (
          <>
            <Picture id={b.photo} alt={`${b.name}`} sizes="(min-width: 1024px) 45vw, 100vw" />
            <button type="button" className="vs-map-btn" onClick={() => setMap(true)}>
              <Icon name="pin" />
              <span>
                {visit.mapButton}
                <small>{visit.mapNote}</small>
              </span>
            </button>
          </>
        )}
        <span className="vs-stage" data-stage={b.stage}>
          {b.stageLabel}
        </span>
      </div>
      <div className="vs-body">
        <h3 className="vs-name">
          <span>The Iron Temple</span>
          {b.short}
        </h3>
        <StatusChip branch={b.id} />
        <address className="vs-addr">
          <Icon name="pin" />
          <span>{fullAddress(b)}</span>
        </address>
        <div className="vs-hours">
          <Icon name="clock" />
          <table>
            <tbody>
              {hoursRows(b).map((r) => (
                <tr key={r.days}>
                  <th scope="row">{r.days}</th>
                  <td>{r.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Confirm confirmed={b.hoursConfirmed} />
        </div>
        {!b.hoursConfirmed && <p className="vs-note">{b.hoursNote}</p>}
        <div className="vs-actions">
          <Button href={b.mapsUrl} external>
            Directions
          </Button>
          <Button href={waLink(b.whatsapp.value, `Hi The Iron Temple ${b.short}! I'd like to visit.`)} external variant="ghost" icon={<WhatsAppIcon />}>
            WhatsApp
          </Button>
          <Button href={telLink(b)} variant="steel" icon={<Icon name="phone" />}>
            {b.phoneDisplay}
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function Visit() {
  const id = useBranchId();
  const list = [...branchList].sort((a, b) => (a.id === id ? -1 : b.id === id ? 1 : 0));
  return (
    <Section id="visit" className="visit" stack={false}>
      <div className="wrap">
        <SectionHead id="visit" title={visit.heading} sub={visit.sub} />
        <div className="vs-grid">
          {list.map((b, i) => (
            <VisitCard key={b.id} b={b} chosen={b.id === id} i={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
