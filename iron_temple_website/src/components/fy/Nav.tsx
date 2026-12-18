"use client";
/**
 * Option 3 · fixed header: crest + name, section pills, the temple switch (shared site-wide), live status,
 * the free-trial CTA, and a full-screen menu on phones. A thin red line tracks scroll progress.
 */
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { branchList, site } from "@/lib/content";
import { setBranch, useBranchId } from "@/lib/branch";
import { Crest } from "@/components/Logo";
import { getLenis } from "@/lib/motion";
import { NAV_LINKS } from "@/lib/fy/nav";
import { goTo, JumpLink, Status } from "./ui";


export function TempleSwitch({ className = "" }: { className?: string }) {
  const id = useBranchId();
  return (
    <div className={`tswitch ${className}`} role="group" aria-label="Choose your temple">
      {branchList.map((b) => (
        <button key={b.id} type="button" aria-pressed={id === b.id} onClick={() => setBranch(b.id)}>
          {b.short}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const id = useBranchId();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  // close first (which restarts smooth scroll), then travel
  const closeAndGo = (e: MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      goTo(href.slice(1));
      history.replaceState(null, "", href);
    }, 60);
  };

  // hide on scroll down, show on scroll up; solid background once past the top
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      setHidden(y > 480 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // menu: lock scroll, Escape closes, focus moves in and back
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.classList.add("menu-open");
    menuRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const burger = burgerRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      burger?.focus();
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${solid ? "is-solid" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
        <div className="nav__progress" aria-hidden>
          <i />
        </div>
        <div className="nav__in">
          <JumpLink href="#top" className="nav__logo" aria-label={`${site.name}, back to top`}>
            <Crest className="nav__crest" />
            <span className="nav__word">
              <small>The</small>
              <b>Iron Temple</b>
            </span>
          </JumpLink>
          <nav className="nav__links" aria-label="Sections">
            {NAV_LINKS.slice(1).map((l) => (
              <JumpLink key={l.href} href={l.href}>
                {l.label}
              </JumpLink>
            ))}
          </nav>
          <div className="nav__right">
            <TempleSwitch className="nav__switch" />
            <Status id={id} short className="nav__status" />
            <JumpLink href="#book" className="btn btn--red btn--sm nav__cta">
              Free trial
            </JumpLink>
            <button ref={burgerRef} type="button" className="burger" aria-expanded={open} aria-controls="fy-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      <div id="fy-menu" ref={menuRef} className={`menu ${open ? "is-open" : ""}`} hidden={!open} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="menu__in">
          <p className="k">Choose your temple</p>
          <TempleSwitch className="menu__switch" />
          <Status id={id} />
          <nav className="menu__links" aria-label="Sections">
            {NAV_LINKS.map((l, i) => (
              <a key={l.href} href={l.href} onClick={(e) => closeAndGo(e, l.href)}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#book" className="btn btn--red btn--lg btn--block" onClick={(e) => closeAndGo(e, "#book")}>
            Book a free trial
          </a>
          <p className="menu__tag">{site.tagline}</p>
        </div>
      </div>
    </>
  );
}
