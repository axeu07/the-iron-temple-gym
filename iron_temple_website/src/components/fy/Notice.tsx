"use client";
/**
 * Option 3 · Notice board: the Sahastradhara Road story (legacy.timeline) pinned up as notes, plus the founding
 * member perks as listed on the gym's poster, and a WhatsApp line to reserve.
 */
import { branches, legacy, waLink } from "@/lib/content";
import { setBranch } from "@/lib/branch";
import { Picture } from "@/components/Media";
import { WhatsAppIcon } from "@/components/Button";
import { Head, PhoneIcon, Tag } from "./ui";

export default function Notice() {
  const s = branches.sahastradhara;
  return (
    <section id="notice" className="section notice" aria-labelledby="notice-h">
      <div className="wrap">
        <Head n="08" kicker="Notice board · Sahastradhara Rd" title={<span id="notice-h">{legacy.heading.join(" ")}</span>} lead={legacy.sub} />

        <ol className="board">
          {legacy.timeline.map((t, i) => (
            <li key={t.title} className={`note card rv ${"upcoming" in t && t.upcoming ? "note--soon" : ""}`} style={{ ["--d" as string]: i, ["--tilt" as string]: `${((i % 3) - 1) * 0.8}deg` }}>
              <span className="note__pin" aria-hidden />
              <time className="k">{t.date}</time>
              <b>{t.title}</b>
              <p>{t.line}</p>
            </li>
          ))}
        </ol>

        <div className="founders card rv">
          <div className="founders__media">
            <Picture id="st-founding-2" alt="The Founding Member poster for the Sahastradhara Road temple" sizes="(min-width: 900px) 30vw, 100vw" />
          </div>
          <div className="founders__body">
            <p className="k">Founding members get</p>
            <ul className="perks">
              {legacy.perks.map((p) => (
                <li key={p.title}>
                  <b>{p.title}</b>
                  <span>{p.line}</span>
                </li>
              ))}
            </ul>
            <p className="fineprint">{legacy.perksNote}</p>
            <div className="bld__ctas">
              <a className="btn btn--red" href={waLink(s.whatsapp.value, legacy.waText)} target="_blank" rel="noopener noreferrer" onClick={() => setBranch("sahastradhara")}>
                <WhatsAppIcon /> {legacy.cta}
              </a>
              <a className="btn btn--line" href={`tel:${s.phoneE164}`}>
                <PhoneIcon /> {s.phoneDisplay}
              </a>
            </div>
            {!s.whatsapp.confirmed && <Tag>WhatsApp number to confirm</Tag>}
          </div>
        </div>
      </div>
    </section>
  );
}
