"use client";
/**
 * IV · The Sanctum. A walk through the training zones. Desktop: the row of "chambers" is pinned and
 * moves sideways with the scroll (one GSAP tween, transform only), with a red progress rail.
 * Mobile / reduced motion: a native swipe row with scroll-snap. Each chamber plays its loop when visible.
 */
import { useRef } from "react";
import { branches, sanctum } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { setPrefill } from "@/lib/booking";
import Section, { SectionHead } from "./Section";
import { LoopVideo, Picture } from "./Media";
import { Tag } from "./ui";

export default function Sanctum() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const t = track.current!;
        const dist = () => Math.max(0, t.scrollWidth - window.innerWidth + 64);
        const tween = gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (st) => rail.current?.style.setProperty("--p", st.progress.toFixed(3)),
          },
        });
        // each chamber's image drifts against the movement (depth)
        gsap.utils.toArray<HTMLElement>(".ch-media-inner", t).forEach((m) => {
          gsap.fromTo(m, { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: m.closest(".chamber"), containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
        return () => ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { dependencies: [reduced] },
  );

  return (
    <Section id="sanctum" className="sanctum" stack={false}>
      <div ref={pin} className="sanctum-pin fx-pin">
        <div className="wrap sanctum-head">
          <SectionHead id="sanctum" title={sanctum.heading} sub={sanctum.sub} />
          <span className="sanctum-rail" aria-hidden>
            <span ref={rail} />
          </span>
        </div>
        <div ref={track} className="sanctum-track" role="list" aria-label="Training zones">
          {sanctum.zones.map((z, i) => (
            <article key={z.id} className={`chamber ${z.branch === "sahastradhara" ? "is-new" : ""}`} role="listitem" data-tilt>
              <div className="ch-media">
                <div className="ch-media-inner">{z.clip ? <LoopVideo id={z.clip} /> : <Picture id={z.photo!} alt={z.name} sizes="(min-width: 900px) 34vw, 82vw" />}</div>
                <span className="ch-num">{String(i + 1).padStart(2, "0")}</span>
                {z.branch === "sahastradhara" && <span className="ch-flag">{branches.sahastradhara.short} · coming</span>}
              </div>
              <div className="ch-body">
                <h3>{z.name}</h3>
                <p>{z.line}</p>
                <ul className="ch-tags">
                  {z.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a
                  className="ch-cta"
                  href="#oath"
                  onClick={() => setPrefill({ interest: "Free trial", goal: `I'd like to train in: ${z.name}` })}
                >
                  Train here →
                </a>
              </div>
            </article>
          ))}
          <article className="chamber chamber-end" role="listitem">
            <div className="ch-end">
              <p>Seen enough?</p>
              <a className="btn btn-blood" href="#oath">
                Walk in for a free trial
              </a>
              <Tag>Trial policy to confirm</Tag>
            </div>
          </article>
        </div>
      </div>
    </Section>
  );
}
