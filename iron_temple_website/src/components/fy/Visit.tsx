"use client";
/**
 * Option 3 · Visit: both temples side by side with live status, address, hours, call / WhatsApp / directions,
 * and a Google map that only loads when asked (no third-party request until then).
 */
import { useState } from "react";
import { branchList, fullAddress, telLink, visit, waLink, type Branch } from "@/lib/content";
import { useBranchId } from "@/lib/branch";
import { hoursRows } from "@/lib/hours";
import { WhatsAppIcon } from "@/components/Button";
import { Picture } from "@/components/Media";
import { Head, PhoneIcon, PinIcon, Status, Tag } from "./ui";

function Card({ b, chosen }: { b: Branch; chosen: boolean }) {
  const [map, setMap] = useState(false);
  return (
    <article className={`visit card rv ${chosen ? "is-chosen" : ""}`} aria-labelledby={`v-${b.id}`}>
      <div className="visit__map">
        {map ? (
          <iframe title={`Map: ${b.name}`} src={b.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        ) : (
          <>
            <Picture id={b.photo} alt="" sizes="(min-width: 900px) 45vw, 100vw" />
            <button type="button" className="visit__load" onClick={() => setMap(true)}>
              <PinIcon /> {visit.mapButton}
              <small>{visit.mapNote}</small>
            </button>
          </>
        )}
      </div>
      <div className="visit__body">
        <div className="visit__top">
          <h3 id={`v-${b.id}`}>{b.short}</h3>
          <span className={`pill ${b.stage === "open" ? "c2" : "c3"}`}>{b.stageLabel}</span>
        </div>
        <Status id={b.id} />
        <address>{fullAddress(b)}</address>
        <p className="fineprint">{b.landmark}</p>
        <ul className="visit__hours">
          {hoursRows(b).map((r) => (
            <li key={r.days}>
              <span>{r.days}</span>
              <b>{r.label}</b>
            </li>
          ))}
        </ul>
        {!b.hoursConfirmed && (
          <p className="fineprint">
            <Tag>Hours to confirm</Tag> {b.hoursNote}
          </p>
        )}
        <div className="visit__ctas">
          <a className="btn btn--ink btn--sm" href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
            <PinIcon /> Directions
          </a>
          <a className="btn btn--line btn--sm" href={telLink(b)}>
            <PhoneIcon /> {b.phoneDisplay}
          </a>
          <a className="btn btn--line btn--sm" href={waLink(b.whatsapp.value, `Hi The Iron Temple ${b.short}! I'd like to visit.`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp
          </a>
        </div>
        {!b.whatsapp.confirmed && <Tag>WhatsApp number to confirm</Tag>}
        <a className="visit__insta" href={b.instagram.url} target="_blank" rel="noopener noreferrer">
          {b.instagram.handle}
        </a>
      </div>
    </article>
  );
}

export default function Visit() {
  const chosen = useBranchId();
  return (
    <section id="visit" className="section visit-s" aria-labelledby="visit-h">
      <div className="wrap">
        <Head n="12" kicker="Visit" title={<span id="visit-h">{visit.heading}</span>} lead={visit.sub} />
        <div className="visits">
          {branchList.map((b) => (
            <Card key={b.id} b={b} chosen={b.id === chosen} />
          ))}
        </div>
      </div>
    </section>
  );
}
