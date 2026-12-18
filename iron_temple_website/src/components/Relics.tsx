"use client";
/**
 * XI · The Relics. A filterable photo wall (The floor / Zones / Members / Sahastradhara Rd / Brand).
 * Filtering animates the re-layout with GSAP Flip (instant under reduced motion). Click a photo for the
 * lightbox (native <dialog>: Esc, arrows, focus trap).
 */
import { useLayoutEffect, useRef, useState } from "react";
import { Flip } from "gsap/Flip";
import { gsap } from "@/lib/motion";
import { relics } from "@/lib/content";
import { images } from "@/lib/media";
import Section, { SectionHead } from "./Section";
import { Picture } from "./Media";
import Lightbox from "./Lightbox";

if (typeof window !== "undefined") gsap.registerPlugin(Flip);

export default function Relics() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const grid = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const items = relics.items.filter((x) => images[x.photo]);
  const visible = items.filter((x) => filter === "all" || x.tag === filter);

  const choose = (id: string) => {
    if (id === filter) return;
    if (grid.current) flipState.current = Flip.getState(grid.current.querySelectorAll(".rl-item"));
    setFilter(id);
  };

  useLayoutEffect(() => {
    const st = flipState.current;
    if (!st || !grid.current) return;
    flipState.current = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Flip.from(st, {
      targets: grid.current.querySelectorAll(".rl-item"),
      duration: 0.6,
      ease: "power3.inOut",
      absolute: true,
      scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.35 }),
    });
  }, [filter]);

  const cur = open !== null ? visible[open] : null;
  return (
    <Section id="relics" className="relics">
      <div className="wrap">
        <SectionHead id="relics" title={relics.heading} sub={relics.sub} />
        <div className="rl-filters reveal" role="tablist" aria-label="Filter photos">
          {relics.filters.map((f) => {
            const n = f.id === "all" ? items.length : items.filter((x) => x.tag === f.id).length;
            return (
              <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} className="rl-filter" onClick={() => choose(f.id)}>
                {f.label} <span>{n}</span>
              </button>
            );
          })}
        </div>
        <ul ref={grid} className="rl-grid">
          {visible.map((x, k) => (
            <li key={x.photo} className="rl-item" data-flip-id={x.photo}>
              <button type="button" className="rl-btn" onClick={() => setOpen(k)} aria-label={`Open photo: ${x.alt}`} data-cursor="View">
                <Picture id={x.photo} alt={x.alt} sizes="(min-width: 1100px) 25vw, (min-width: 700px) 33vw, 50vw" />
                <span className="rl-cap">{x.alt}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox
        open={open !== null}
        onClose={() => setOpen(null)}
        onPrev={() => setOpen((o) => (o === null ? o : (o - 1 + visible.length) % visible.length))}
        onNext={() => setOpen((o) => (o === null ? o : (o + 1) % visible.length))}
        caption={cur?.alt ?? ""}
        counter={open !== null ? `${open + 1} / ${visible.length}` : ""}
      >
        {cur && <Picture id={cur.photo} alt={cur.alt} sizes="90vw" eager />}
      </Lightbox>
    </Section>
  );
}
