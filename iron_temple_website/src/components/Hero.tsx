"use client";
/**
 * I · The Gates. A temple facade: a pediment over three arched "pillars" that play real footage from
 * the Dalanwala floor, the headline from the gym's own bio, live status for both temples and the rating.
 * Pillars rise at different speeds as you scroll (transform only). Videos wait for the intro.
 */
import { useEffect, useRef, useState } from "react";
import { branchList, branches, hero, site } from "@/lib/content";
import { gsap, scrollToTarget, useGSAP } from "@/lib/motion";
import { whenIgnited } from "@/lib/intro";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { LoopVideo } from "./Media";
import Button from "./Button";
import { Icon, StatusChip, Stars } from "./ui";
import Embers from "./Embers";
import HeroClock from "./HeroClock";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  const reduced = useReducedMotion();
  const g = branches.dalanwala.rating;

  useEffect(() => whenIgnited(() => setLit(true)), []);

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      // entrance once the page is lit
      const stop = whenIgnited(() => {
        gsap.fromTo(q(".hero-word"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.08, delay: 0.15 });
        gsap.fromTo(q(".hero-pillar"), { yPercent: 18, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.12 });
        gsap.fromTo(q(".hero-pediment"), { yPercent: -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 });
        gsap.fromTo(q(".hero-fade"), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.5 });
      });
      // scroll: pillars drift at different rates, the facade sinks away
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        q(".hero-pillar").forEach((p, i) => {
          gsap.to(p, { yPercent: [-14, -26, -8][i] ?? -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        });
        gsap.to(q(".hero-copy"), { yPercent: 30, opacity: 0.2, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
      return () => {
        stop();
        mm.revert();
      };
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} id="top" data-section="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-hex" aria-hidden />
      <Embers />
      <div className="hero-temple" aria-hidden={false}>
        <div className="hero-pediment" aria-hidden>
          <svg viewBox="0 0 600 90" preserveAspectRatio="none">
            <path d="M0 88 L300 6 L600 88 Z" />
          </svg>
          <span className="hero-pediment-text">{site.motto}</span>
        </div>
        <div className="hero-pillars">
          {hero.pillars.map((p, i) => (
            <figure key={p.clip} className="hero-pillar" style={{ ["--i" as string]: i }}>
              <div className="hero-arch">
                <LoopVideo id={p.clip} play={lit} eager={i === 1} />
                <span className="hero-arch-shade" aria-hidden />
              </div>
              <figcaption className="hero-pillar-cap">
                <span>{String(i + 1).padStart(2, "0")}</span> {p.label}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="hero-steps" aria-hidden>
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="hero-copy">
        {/* desktop: the name, cast like forged iron, fills the space above the headline (the h1 already names the gym) */}
        <div className="hero-emblem hero-fade" aria-hidden>
          <span className="hero-emblem-word">
            <span className="hero-emblem-the">The</span>
            <span className="hero-emblem-name">Iron Temple</span>
          </span>
        </div>
        <p className="hero-kicker hero-fade">
          <Icon name="pin" /> {hero.kicker}
        </p>
        <h1 id="hero-title" className="hero-title" aria-label={`The Iron Temple. ${site.tagline}.`}>
          {hero.headline.map((w, i) => (
            <span key={w} className={`hero-line hero-line-${i}`} aria-hidden>
              <span className="hero-word">{w}</span>
            </span>
          ))}
        </h1>
        <p className="hero-sub hero-fade">{hero.sub}</p>
        <div className="hero-ctas hero-fade">
          <Button href={hero.ctaPrimary.href} onClick={(e) => (e.preventDefault(), scrollToTarget(hero.ctaPrimary.href))}>
            {hero.ctaPrimary.label}
          </Button>
          <Button href={hero.ctaSecondary.href} variant="ghost" onClick={(e) => (e.preventDefault(), scrollToTarget(hero.ctaSecondary.href))}>
            {hero.ctaSecondary.label}
          </Button>
        </div>
      </div>

      <aside className="hero-board hero-fade" aria-label="Both temples right now">
        <a className="hero-rating" href={branches.dalanwala.mapsUrl} target="_blank" rel="noopener noreferrer">
          <strong>{g.value.toFixed(1)}</strong>
          <span>
            <Stars value={g.value} />
            <small>
              {g.count} {g.source} reviews
            </small>
          </span>
        </a>
        <HeroClock />
        <ul className="hero-status">
          {branchList.map((b) => (
            <li key={b.id}>
              <span className="hs-name">{b.short}</span>
              <StatusChip branch={b.id} bare />
            </li>
          ))}
        </ul>
      </aside>

      <button type="button" className="hero-scroll" onClick={() => scrollToTarget("#creed")} aria-label="Scroll to the creed">
        <span aria-hidden />
      </button>
    </section>
  );
}
