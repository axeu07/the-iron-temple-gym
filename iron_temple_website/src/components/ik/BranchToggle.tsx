"use client";
/**
 * Temple switch shared by the nav, plans, trial pass and visit: Dalanwala (open) / Sahastradhara Rd
 * (pre-sale). Each button carries a live dot from the branch's IST hours. The choice persists
 * (localStorage via @/lib/branch) and every section re-renders from it.
 */
import { useEffect, useState } from "react";
import { setBranch, useBranchId } from "@/lib/branch";
import { branchList } from "@/lib/ik/content";
import { branchStatus } from "@/lib/ik/hours";

export default function BranchToggle({ className = "", label = "Choose a temple" }: { className?: string; label?: string }) {
  const id = useBranchId();
  const [open, setOpen] = useState<Record<string, boolean> | null>(null);
  useEffect(() => {
    const tick = () => setOpen(Object.fromEntries(branchList.map((b) => [b.id, branchStatus(b).open])));
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className={`bt ${className}`} role="group" aria-label={label}>
      {branchList.map((b) => (
        <button key={b.id} type="button" aria-pressed={id === b.id} className={id === b.id ? "is-on" : ""} onClick={() => setBranch(b.id)}>
          <span className="bt-dot" data-state={open ? (open[b.id] ? "open" : "closed") : "unknown"} aria-hidden />
          {b.short}
        </button>
      ))}
    </div>
  );
}
