"use client";
/** Small shared UI: section labels, honesty tags, live open/closed chips, stars and the temple switch. */
import { useEffect, useState, type ReactNode } from "react";
import { branchStatus, type GymStatus } from "@/lib/hours";
import { branchList, branches, type BranchId } from "@/lib/content";
import { setBranch, useBranchId } from "@/lib/branch";

/** `IV —— The Sanctum · Training zones` label line. */
export function MicroLabel({ index, temple, children, className = "" }: { index?: string; temple?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`micro ${className}`}>
      {index && <span className="micro-index">{index}</span>}
      <span aria-hidden className="micro-rule" />
      {temple && (
        <span className="micro-temple">
          {temple}
          <span aria-hidden> · </span>
        </span>
      )}
      <span>{children}</span>
    </p>
  );
}

/** Dashed pill marking unconfirmed or demo content: TO CONFIRM / SAMPLE / PHOTO COMING. */
export function Tag({ children = "TO CONFIRM", className = "" }: { children?: ReactNode; className?: string }) {
  return <span className={`demo-tag ${className}`}>{children}</span>;
}

/** Renders a TO CONFIRM tag only when `confirmed` is false. */
export function Confirm({ confirmed, label = "TO CONFIRM" }: { confirmed: boolean; label?: string }) {
  return confirmed ? null : <Tag>{label}</Tag>;
}

/** Re-evaluates a branch's status every 30 s (null until mounted, so SSR shows the static hours). */
export function useStatus(id: BranchId) {
  const [status, setStatus] = useState<GymStatus | null>(null);
  useEffect(() => {
    const tick = () => setStatus(branchStatus(branches[id]));
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, [id]);
  return status;
}

/** Live status from IST for one branch (defaults to the visitor's chosen temple). */
export function StatusChip({ branch, className = "", bare = false, short = false }: { branch?: BranchId; className?: string; bare?: boolean; short?: boolean }) {
  const chosen = useBranchId();
  const id = branch ?? chosen;
  const status = useStatus(id);
  const text = status ? (short ? status.short : status.text) : branches[id].hoursNote;
  const state = status ? (status.open ? "open" : "closed") : "unknown";
  return (
    <span className={`${bare ? "status-bare" : "chip"} status ${className}`} data-state={state} data-stage={branches[id].stage}>
      <span aria-hidden className="status-dot" />
      <span>{text}</span>
    </span>
  );
}

export function Chip({ children, href, className = "" }: { children: ReactNode; href?: string; className?: string }) {
  if (href) {
    return (
      <a href={href} className={`chip chip-link ${className}`}>
        {children}
      </a>
    );
  }
  return <span className={`chip ${className}`}>{children}</span>;
}

export function Stars({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`stars ${className}`} role="img" aria-label={`${value} out of 5 stars`}>
      <span aria-hidden className="stars-base">★★★★★</span>
      <span aria-hidden className="stars-fill" style={{ width: `${(value / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

/** Segmented switch between the two temples. Changing it updates every branch-aware part of the page. */
export function TempleSwitch({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const id = useBranchId();
  return (
    <div className={`temple-switch ${compact ? "is-compact" : ""} ${className}`} role="radiogroup" aria-label="Choose your temple">
      {branchList.map((b) => (
        <button key={b.id} type="button" role="radio" aria-checked={id === b.id} className="ts-opt" onClick={() => setBranch(b.id)}>
          <span className="ts-name">{b.short}</span>
          {!compact && <span className="ts-stage" data-stage={b.stage}>{b.stageLabel}</span>}
        </button>
      ))}
      <span className="ts-thumb" aria-hidden data-pos={id === "dalanwala" ? 0 : 1} />
    </div>
  );
}

/** Small line icons used across sections. */
export function Icon({ name, className = "" }: { name: "dumbbell" | "heart" | "target" | "rise" | "pin" | "clock" | "phone" | "mail" | "insta" | "fb" | "arrow" | "play" | "check" | "shield"; className?: string }) {
  const p: Record<string, ReactNode> = {
    dumbbell: <path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12" />,
    heart: <path d="M12 20s-7-4.4-9-9a4.9 4.9 0 0 1 9-3.6A4.9 4.9 0 0 1 21 11c-2 4.6-9 9-9 9z" />,
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" />
      </>
    ),
    rise: <path d="M4 18l5-5 4 3 7-8M15 8h5v5" />,
    pin: (
      <>
        <path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    phone: <path d="M5 4h4l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3.5 6l8.5 7 8.5-7" />
      </>
    ),
    insta: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.9" />
      </>
    ),
    fb: <path d="M14 21v-7h2.5l.5-3H14V9.2c0-.9.3-1.6 1.6-1.6H17V5a19 19 0 0 0-2.3-.1C12.4 4.9 11 6.3 11 8.8V11H8.5v3H11v7" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    play: <path d="M8 5.5v13l10.5-6.5z" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    shield: <path d="M12 3l7.5 2.6V11c0 5-3.2 8.4-7.5 10-4.3-1.6-7.5-5-7.5-10V5.6z" />,
  };
  return (
    <svg viewBox="0 0 24 24" className={`icon ${className}`} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}
