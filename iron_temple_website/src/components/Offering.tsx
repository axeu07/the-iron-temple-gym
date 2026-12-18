"use client";
/**
 * X · The Offering. Plans for the chosen temple, drawn as iron weight plates (a ring with the bar hole,
 * raised lettering and a spin on hover). The temple switch here swaps the set with a short stagger.
 * Only publicly seen prices are shown, all marked TO CONFIRM; the rest say "Ask us".
 * Each plate's button opens WhatsApp to that temple with the plan named.
 */
import { offering, waLink, type Plan } from "@/lib/content";
import { useBranch } from "@/lib/branch";
import { setPrefill } from "@/lib/booking";
import Section, { SectionHead } from "./Section";
import { WhatsAppIcon } from "./Button";
import { Confirm, Icon, Tag, TempleSwitch } from "./ui";

function PlateCard({ p, i, wa }: { p: Plan; i: number; wa: string }) {
  return (
    <li className={`plate ${p.featured ? "is-featured" : ""}`} style={{ ["--i" as string]: i }} data-tilt>
      <div className="plate-disc" aria-hidden>
        <span className="plate-ring" />
        <span className="plate-hole" />
        <span className="plate-arc">THE IRON TEMPLE · THE IRON TEMPLE ·</span>
      </div>
      <div className="plate-body">
        {p.featured && <span className="plate-badge">Best value</span>}
        <h3>{p.name}</h3>
        <p className="plate-price">
          {p.price ? (
            <>
              {p.was && <s>{p.was}</s>} <strong>{p.price}</strong>
            </>
          ) : (
            <strong className="plate-ask">Ask us</strong>
          )}
          <span>{p.per}</span>
        </p>
        <p className="plate-note">
          {p.note} <Confirm confirmed={p.confirmed} />
        </p>
        <a className="btn btn-blood btn-sm" href={wa} target="_blank" rel="noopener noreferrer" onClick={() => setPrefill({ interest: "Membership", goal: `Plan: ${p.name}` })}>
          <WhatsAppIcon /> Ask about this
        </a>
      </div>
    </li>
  );
}

export default function Offering() {
  const b = useBranch();
  const plans = offering.plans.filter((p) => p.branch === "both" || p.branch === b.id);
  return (
    <Section id="offering" className="offering">
      <div className="wrap">
        <SectionHead id="offering" title={offering.heading} sub={offering.sub}>
          <div className="of-switch reveal" style={{ ["--d" as string]: "320ms" }}>
            <span>Showing plans for</span>
            <TempleSwitch />
          </div>
        </SectionHead>

        <ul className="plates" key={b.id}>
          {plans.map((p, i) => (
            <PlateCard key={p.id} p={p} i={i} wa={waLink(b.whatsapp.value, `Hi! I'd like to know about the "${p.name}" plan at The Iron Temple, ${b.short}.`)} />
          ))}
        </ul>

        <div className="of-includes reveal">
          <h3>
            Every membership comes with <Tag>TO CONFIRM</Tag>
          </h3>
          <ul>
            {offering.includes.map((x) => (
              <li key={x}>
                <Icon name="check" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
