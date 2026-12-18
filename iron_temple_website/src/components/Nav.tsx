"use client";
/**
 * Top bar: crest + wordmark, section links, the temple switch with a live status chip, and the red CTA.
 * A thin "blade" under the bar fills red as you scroll the page. Hides on scroll down, returns on scroll up.
 * Mobile: full-screen menu with the temple switch.
 */
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { scrollToTarget } from "@/lib/motion";
import { nav } from "@/lib/content";
import { StatusChip, TempleSwitch } from "./ui";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const blade = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 40);
        setHidden(y > 400 && y > last + 4);
        if (y < last - 4) setHidden(false);
        last = y;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        blade.current?.style.setProperty("--p", String(max > 0 ? y / max : 0));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // highlight the link of the section in view
  useEffect(() => {
    const ids = nav.links.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("menu-open");
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(href);
    history.replaceState(null, "", href);
  };

  return (
    <header className={`nav ${solid ? "is-solid" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-logo" onClick={(e) => go(e, "#top")} aria-label="The Iron Temple, back to top">
          {/* the gym's own metal logo (cut out from media_and_info/images/logos), logo only */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-metal.png" alt="" className="nav-logo-img" width={223} height={485} />
        </a>
        <nav aria-label="Main" className="nav-links">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} aria-current={active === l.href.slice(1) ? "location" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <div className="nav-temple">
            <TempleSwitch compact />
            <StatusChip bare short className="nav-status" />
          </div>
          <a href={nav.cta.href} className="btn btn-blood btn-sm" onClick={(e) => go(e, nav.cta.href)}>
            {nav.cta.label}
          </a>
          <button ref={toggleRef} type="button" className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            <span aria-hidden />
            <span aria-hidden />
          </button>
        </div>
      </div>
      <span ref={blade} className="nav-blade" aria-hidden />
      <div id="mobile-menu" ref={menuRef} className={`nav-menu ${open ? "is-open" : ""}`} hidden={!open}>
        <div className="nav-menu-temple">
          <TempleSwitch />
          <StatusChip />
        </div>
        <nav aria-label="Mobile">
          {nav.links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} style={{ ["--i" as string]: i }}>
              <span className="nm-num">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
          <a href={nav.cta.href} className="btn btn-blood" onClick={(e) => go(e, nav.cta.href)}>
            {nav.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
