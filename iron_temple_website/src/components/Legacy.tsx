"use client";
/**
 * IX · The Legacy. The Sahastradhara Road launch, told as a dated timeline from the gym's own posts.
 * Desktop: the media frame is sticky and swaps its footage as each step scrolls into the middle
 * (IntersectionObserver); a red line grows down the timeline. Then the four founder perks, the two
 * Founding Member posters and the reserve CTA (WhatsApp to the Sahastradhara number; also sets the
 * page-wide temple to Sahastradhara Rd).
 */
import { useEffect, useRef, useState } from "react";
import { legacy, branches, waLink } from "@/lib/content";
import { setBranch } from "@/lib/branch";
import Section, { SectionHead } from "./Section";
import { LoopVideo, Picture } from "./Media";
import Button, { WhatsAppIcon } from "./Button";
import { Icon, Tag } from "./ui";

// footage per timeline step (same order as legacy.timeline)
const STEP_MEDIA: { clip?: string; photo?: string }[] = [{ clip: "st-tower" }, { clip: "st-aaraha" }, { clip: "st-build" }, { clip: "st-tent" }, { photo: "st-founding-1" }, { clip: "st-presale" }];

export default function Legacy() {
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const b = branches.sahastradhara;

  useEffect(() => {
    const items = Array.from(list.current?.querySelectorAll<HTMLElement>("[data-step]") ?? []);
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <Section id="legacy" className="legacy" tone="blood">
      <div className="lg-embers" aria-hidden />
      <div className="wrap">
        <SectionHead
          id="legacy"
          mega
          title={
            <>
              {legacy.heading[0]}
              <br />
              <span className="txt-blood">{legacy.heading[1]}</span>
            </>
          }
          sub={legacy.sub}
        />

        <div className="lg-story">
          <div className="lg-stage">
            <div className="lg-frame">
              {STEP_MEDIA.map((m, k) => (
                <div key={k} className={`lg-media ${k === step ? "is-on" : ""}`} aria-hidden={k !== step}>
                  {m.clip ? <LoopVideo id={m.clip} play={k === step} /> : <Picture id={m.photo!} alt="Founding Member poster" sizes="(min-width: 900px) 30vw, 80vw" />}
                </div>
              ))}
              <span className="lg-frame-tag">
                <Icon name="pin" /> IB Tower · {b.landmark}
              </span>
            </div>
          </div>
          <ol ref={list} className="lg-timeline" style={{ ["--p" as string]: (step + 1) / legacy.timeline.length }}>
            {legacy.timeline.map((t, k) => (
              <li key={t.date} data-step={k} className={`${k <= step ? "is-past" : ""} ${"upcoming" in t && t.upcoming ? "is-upcoming" : ""}`}>
                <time>{t.date}</time>
                <h3>{t.title}</h3>
                <p>{t.line}</p>
                {"upcoming" in t && t.upcoming && <Tag>Date to be announced</Tag>}
              </li>
            ))}
          </ol>
        </div>

        <div className="lg-perks">
          {legacy.perks.map((p, k) => (
            <article key={p.title} className="lg-perk reveal" style={{ ["--d" as string]: `${k * 90}ms` }}>
              <span className="lg-perk-n">{String(k + 1).padStart(2, "0")}</span>
              <h3>{p.title}</h3>
              <p>{p.line}</p>
            </article>
          ))}
        </div>
        <p className="lg-note">{legacy.perksNote}</p>

        <div className="lg-cta reveal">
          <div className="lg-posters" aria-hidden>
            <Picture id="st-founding-1" alt="" sizes="200px" />
            <Picture id="st-founding-2" alt="" sizes="200px" />
          </div>
          <div className="lg-cta-body">
            <p className="lg-cta-kicker">Limited memberships · pre-sale live</p>
            <h3>Be a founder of the second temple.</h3>
            <div className="lg-cta-btns">
              <Button href={waLink(b.whatsapp.value, legacy.waText)} external icon={<WhatsAppIcon />} onClick={() => setBranch("sahastradhara")}>
                {legacy.cta}
              </Button>
              <Button href={`tel:${b.phoneE164}`} variant="ghost" icon={<Icon name="phone" />}>
                {b.phoneDisplay}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
