"use client";
/** Option 3 · shared bits: tags, section heads, jump links, stars, live status, arrow. */
import type { MouseEvent, ReactNode } from "react";
import type { BranchId } from "@/lib/content";
import { scrollToTarget } from "@/lib/motion";
import { useStatus } from "@/components/ui";

/** Visible honesty tag. `kind` sets the colour: confirm (to confirm), sample, info. */
export function Tag({ children = "To confirm", kind = "confirm", className = "" }: { children?: ReactNode; kind?: "confirm" | "sample" | "info"; className?: string }) {
  return <span className={`tag tag--${kind} ${className}`}>{children}</span>;
}

export function Kicker({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="kicker">
      <span>{n}</span>
      {children}
    </p>
  );
}

export function Head({ n, kicker, title, lead, children, className = "" }: { n: string; kicker: string; title: ReactNode; lead?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <header className={`head rv ${className}`}>
      <Kicker n={n}>{kicker}</Kicker>
      <h2 className="h2">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </header>
  );
}

/** Same-page link that scrolls through Lenis and leaves room for the fixed nav. */
export function jump(e: MouseEvent<HTMLElement>, href: string) {
  if (!href.startsWith("#")) return;
  const el = document.querySelector<HTMLElement>(href);
  if (!el) return;
  e.preventDefault();
  scrollToTarget(el, -72);
  history.replaceState(null, "", href);
  // move focus for keyboard users without a second scroll
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

/** Scroll to an id from code (after a prefill, a goal pick …). */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (el) scrollToTarget(el, -72);
}

export function JumpLink({ href, className = "", children, onClick, ...rest }: { href: string; className?: string; children: ReactNode; onClick?: () => void; "aria-label"?: string }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        onClick?.();
        jump(e, href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function Stars({ value, label }: { value: number; label?: string }) {
  return (
    <span className="stars" role="img" aria-label={label ?? `${value} out of 5 stars`}>
      <i style={{ ["--p" as string]: `${(value / 5) * 100}%` }} />
    </span>
  );
}

/** Live open / closed dot for a temple, from its hours in IST. Renders a neutral placeholder until mounted. */
export function Status({ id, short = false, className = "" }: { id: BranchId; short?: boolean; className?: string }) {
  const s = useStatus(id);
  return (
    <span className={`status ${s?.open ? "is-open" : ""} ${className}`} aria-live="polite">
      <i aria-hidden />
      {s ? (short ? s.short : s.text) : "Checking hours…"}
    </span>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" className={`arr ${className}`} aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

export function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function InstaIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
