"use client";
/**
 * Option 3 · reveals and "live" sections, mounted after <main>.
 *  - `.rv` elements get `.is-in` once they enter (CSS does the motion, and only hides them under
 *    `.js` + prefers-reduced-motion: no-preference, so reduced motion and no-JS show everything)
 *  - `[data-live]` sections get `.is-live` while on screen, so ambient loops pause off screen
 */
import { useEffect } from "react";

export default function Reveal() {
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          seen.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const live = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle("is-live", e.isIntersecting);
    });
    const watch = () => {
      document.querySelectorAll(".rv:not(.is-in)").forEach((el) => seen.observe(el));
      document.querySelectorAll("[data-live]").forEach((el) => live.observe(el));
    };
    watch();
    // sections re-render (temple switch, filters) and add new .rv nodes: pick them up
    const mo = new MutationObserver(watch);
    const main = document.getElementById("main");
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => {
      seen.disconnect();
      live.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
