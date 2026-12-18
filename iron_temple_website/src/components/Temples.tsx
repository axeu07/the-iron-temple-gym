"use client";
/**
 * III · Two Temples. Two facade cards side by side; the chosen temple widens (flex-grow) and shows its
 * footage, live status, hours, features and actions. Choosing one sets the page-wide temple (nav, plans,
 * booking form, floating WhatsApp and the visit section all follow).
 */
import { branchList, telLink, waLink, fullAddress } from "@/lib/content";
import { setBranch, useBranchId } from "@/lib/branch";
import { hoursRows } from "@/lib/hours";
import Section, { SectionHead } from "./Section";
import { LoopVideo, Picture } from "./Media";
import { WhatsAppIcon } from "./Button";
import { Confirm, Icon, StatusChip, Stars } from "./ui";

export default function Temples() {
  const chosen = useBranchId();
  return (
    <Section id="temples" className="temples">
      <div className="wrap">
        <SectionHead
          id="temples"
          title={
            <>
              One brotherhood.
              <br />
              Two temples.
            </>
          }
          sub="The original temple in Dalanwala is open and training. The second is rising on Sahastradhara Road, with Founding Member pre-sale now live. Pick yours: the whole page follows."
        />
        <div className="tp-row">
          {branchList.map((b, i) => {
            const on = chosen === b.id;
            return (
              <article key={b.id} className={`tp-card reveal ${on ? "is-on" : ""}`} data-stage={b.stage} style={{ ["--d" as string]: `${i * 120}ms` }}>
                <button type="button" className="tp-select" aria-pressed={on} onClick={() => setBranch(b.id)}>
                  <span className="sr-only">Choose {b.short}</span>
                </button>
                <div className="tp-media">
                  <Picture id={b.photo} alt={`${b.name}`} sizes="(min-width: 900px) 60vw, 100vw" />
                  {on && <LoopVideo id={b.clip} className="tp-clip" />}
                  <span className="tp-shade" aria-hidden />
                </div>
                <div className="tp-body">
                  <p className="tp-num">{["I", "II"][i]}</p>
                  <span className="tp-stage" data-stage={b.stage}>
                    {b.stageLabel}
                  </span>
                  <h3 className="tp-name">{b.short}</h3>
                  <p className="tp-addr">
                    <Icon name="pin" /> {b.landmark}
                  </p>
                  <div className="tp-rating">
                    <Stars value={b.rating.value} />
                    <span>
                      {b.rating.value.toFixed(1)} · {b.rating.count} {b.rating.source} {b.rating.count === 1 ? "review" : "reviews"}
                    </span>
                  </div>
                  <div className="tp-more" aria-hidden={!on}>
                    <p className="tp-blurb">{b.blurb}</p>
                    <StatusChip branch={b.id} />
                    <dl className="tp-hours">
                      {hoursRows(b).map((r) => (
                        <div key={r.days}>
                          <dt>{r.days}</dt>
                          <dd>{r.label}</dd>
                        </div>
                      ))}
                    </dl>
                    {!b.hoursConfirmed && (
                      <p className="tp-note">
                        {b.hoursNote} <Confirm confirmed={false} />
                      </p>
                    )}
                    <ul className="tp-features">
                      {b.features.map((f) => (
                        <li key={f}>
                          <Icon name="check" /> {f}
                        </li>
                      ))}
                    </ul>
                    <p className="tp-full">{fullAddress(b)}</p>
                    <div className="tp-actions">
                      <a className="btn btn-blood btn-sm" href={waLink(b.whatsapp.value, b.stage === "presale" ? "Hi! I'd like to know about the pre-sale at Sahastradhara Road." : "Hi Iron Temple! I'd like to visit the Dalanwala gym.")} target="_blank" rel="noopener noreferrer" tabIndex={on ? 0 : -1}>
                        <WhatsAppIcon /> WhatsApp
                      </a>
                      <a className="btn btn-ghost btn-sm" href={telLink(b)} tabIndex={on ? 0 : -1}>
                        <Icon name="phone" /> {b.phoneDisplay}
                      </a>
                      <a className="btn btn-ghost btn-sm" href={b.mapsUrl} target="_blank" rel="noopener noreferrer" tabIndex={on ? 0 : -1}>
                        <Icon name="pin" /> Directions
                      </a>
                      <a className="btn btn-ghost btn-sm" href={b.instagram.url} target="_blank" rel="noopener noreferrer" tabIndex={on ? 0 : -1}>
                        <Icon name="insta" /> {b.instagram.handle}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
