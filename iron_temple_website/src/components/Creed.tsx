"use client";
/**
 * II · The Creed. Three lines from the gym's own post, pinned on desktop and forged one by one with the
 * scroll: the first half ("No cheat codes.") is struck through, the second ("Just hard work.") glows red-hot
 * and cools to white. Then the four vows from the Founding Member / GTA poster icons.
 * Reduced motion / mobile: plain stacked lines, no pin.
 */
import { useRef } from "react";
import { creed } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import Section from "./Section";
import { Icon, MicroLabel } from "./ui";
import { sectionById } from "@/lib/content";

export default function Creed() {
  const pinRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const s = sectionById("creed");

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(pinRef);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: pinRef.current, start: "top top", end: "+=220%", scrub: 0.6, pin: true, anticipatePin: 1 } });
        q(".creed-line").forEach((line, i) => {
          const a = line.querySelector(".creed-a");
          const strike = line.querySelector(".creed-strike");
          const b = line.querySelector(".creed-b");
          const at = i * 1.2;
          tl.fromTo(line, { opacity: 0.12 }, { opacity: 1, duration: 0.3 }, at)
            .fromTo(a, { x: -40 }, { x: 0, duration: 0.4 }, at)
            .fromTo(strike, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.in" }, at + 0.35)
            .to(a, { opacity: 0.35, duration: 0.2 }, at + 0.6)
            .fromTo(b, { opacity: 0, x: 60, color: "#ff2a2a", textShadow: "0 0 40px rgba(255,40,40,.9)" }, { opacity: 1, x: 0, duration: 0.45 }, at + 0.55)
            .to(b, { color: "#f1ede6", textShadow: "0 0 0 rgba(255,40,40,0)", duration: 0.5 }, at + 1.0);
        });
        tl.fromTo(q(".creed-source"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2");
      });
      return () => mm.revert();
    },
    { scope: pinRef, dependencies: [reduced] },
  );

  return (
    <Section id="creed" className="creed" stack={false}>
      <div ref={pinRef} className="creed-pin fx-pin">
        <div className="creed-inner">
          <MicroLabel index={s.index} temple={s.temple} className="reveal">
            {s.label}
          </MicroLabel>
          <h2 id="creed-title" className="sr-only">
            The creed: no cheat codes, just hard work. No shortcuts, just discipline. Real strength, real transformation.
          </h2>
          <div className="creed-lines" aria-hidden>
            {creed.lines.map((l) => (
              <p key={l.a} className="creed-line">
                <span className="creed-a">
                  {l.a}
                  <span className="creed-strike" />
                </span>
                <span className="creed-b">{l.b}</span>
              </p>
            ))}
          </div>
          <p className="creed-source">{creed.source}</p>
        </div>
      </div>
      <div className="wrap creed-vows">
        {creed.vows.map((v, i) => (
          <article key={v.title} className="vow reveal" style={{ ["--d" as string]: `${i * 90}ms` }}>
            <span className="vow-num">{["I", "II", "III", "IV"][i]}</span>
            <Icon name={v.icon as "dumbbell"} className="vow-icon" />
            <h3>{v.title}</h3>
            <p>{v.line}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
