"use client";
/**
 * Intro (~2.4 s, once per session, skippable with the button, Esc or a click):
 *   0–1.0s   two iron gate doors stand closed; the official logo rises out of the dark
 *   1.0–1.3s the logo heats up (red glow), a red flash, "THE IRON TEMPLE" stamps in, the page lights (`.lit` + IGNITE)
 *   1.4–2.4s the gates swing open (3D) onto the hero and the logo lifts away
 * Transform/opacity/filter only. Reduced motion: skips straight to the final state.
 */
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/motion";
import { IGNITE, INTRO_DONE, INTRO_KEY } from "@/lib/intro";
import { Crest } from "./Logo";

export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (html.dataset.intro !== "pending" || !el) {
      html.classList.add("lit");
      setActive(false);
      return;
    }
    html.dataset.intro = "running";
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    let finished = false;
    const ignite = () => {
      if (html.classList.contains("lit")) return;
      html.classList.add("lit");
      window.dispatchEvent(new Event(IGNITE));
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* private mode: the intro may replay, which is fine */
      }
      ignite();
      delete html.dataset.intro;
      window.dispatchEvent(new Event(INTRO_DONE));
      setActive(false);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ onComplete: finish, defaults: { force3D: true } });
    tl.fromTo(q(".gate"), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0)
      .fromTo(q(".intro-crest .crest"), { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, 0.1)
      .to(q(".intro-crest"), { "--fill": 1, duration: 0.3, ease: "power2.out" }, 1.0)
      .fromTo(q(".intro-flash"), { scale: 0.4, opacity: 0.9 }, { scale: 3, opacity: 0, duration: 0.5, ease: "power2.out" }, 1.0)
      .fromTo(q(".intro-name"), { scale: 1.8, opacity: 0, letterSpacing: "0.6em" }, { scale: 1, opacity: 1, letterSpacing: "0.18em", duration: 0.35, ease: "power4.out" }, 1.05)
      .call(ignite, [], 1.3)
      .to(q(".gate-l"), { rotateY: -100, duration: 1.0, ease: "power3.inOut" }, 1.4)
      .to(q(".gate-r"), { rotateY: 100, duration: 1.0, ease: "power3.inOut" }, 1.4)
      .to(q(".intro-center"), { y: -40, scale: 0.85, opacity: 0, duration: 0.6, ease: "power2.in" }, 1.45)
      .to(q(".intro-bg"), { opacity: 0, duration: 0.7, ease: "power2.inOut" }, 1.6)
      .to(q(".intro-skip"), { opacity: 0, duration: 0.2 }, 1.4);

    const skip = () => {
      tl.kill();
      gsap.to(el, { opacity: 0, duration: 0.25, onComplete: finish });
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
    window.addEventListener("keydown", onKey);
    el.addEventListener("click", skip);
    return () => {
      tl.kill();
      gsap.killTweensOf(el);
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("click", skip);
      // StrictMode (dev) mounts twice: hand the state back so the next mount replays it.
      if (!finished) html.dataset.intro = "pending";
    };
  }, []);

  if (!active) return null;
  return (
    <div ref={root} className="intro" role="presentation">
      <div className="intro-bg" />
      <div className="gates" aria-hidden>
        <div className="gate gate-l">
          <span className="gate-ring" />
        </div>
        <div className="gate gate-r">
          <span className="gate-ring" />
        </div>
      </div>
      <div className="intro-center">
        <span className="intro-flash" aria-hidden />
        <div className="intro-crest">
          <Crest />
        </div>
        <p className="intro-name">The Iron Temple</p>
        <p className="intro-sub">Here we worship fitness</p>
      </div>
      <button type="button" className="intro-skip">
        Skip intro
      </button>
    </div>
  );
}
