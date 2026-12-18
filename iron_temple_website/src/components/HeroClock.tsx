"use client";
/**
 * Live Dehradun (IST) clock for the hero board, ticking each second, with a real countdown from the
 * Dalanwala hours in content.ts: "Closes in 4h 18m" while open, "Opens in 6h 02m" while closed.
 * Renders nothing on the server (no hydration mismatch); the colon blinks in CSS.
 */
import { useSyncExternalStore } from "react";
import { branches } from "@/lib/content";
import { istNow, toMinutes } from "@/lib/hours";

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 1000);
  return () => window.clearInterval(id);
};
// a stable string snapshot (changes once a second)
const snap = () => {
  const { date } = istNow();
  return `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
};

const fmt = (m: number) => {
  const h = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  return h ? `${h}h ${mm}m` : `${m % 60}m`;
};

/** Minutes until the next open/close boundary for the open temple, from its weekly hours. */
function countdown() {
  const b = branches.dalanwala;
  const { day, mins } = istNow();
  const today = b.hours[day];
  if (today && mins >= toMinutes(today.open) && mins < toMinutes(today.close)) return { open: true, mins: toMinutes(today.close) - mins };
  if (today && mins < toMinutes(today.open)) return { open: false, mins: toMinutes(today.open) - mins };
  for (let i = 1; i <= 7; i++) {
    const h = b.hours[(day + i) % 7];
    if (h) return { open: false, mins: i * 1440 - mins + toMinutes(h.open) };
  }
  return null;
}

export default function HeroClock() {
  const t = useSyncExternalStore(subscribe, snap, () => "");
  if (!t) return <div className="hero-clock" aria-hidden />;
  const [H, M, S] = t.split(":").map(Number);
  const hr = H % 12 === 0 ? 12 : H % 12;
  const cd = countdown();
  return (
    <div className="hero-clock">
      <span className="hc-time" aria-label={`Dehradun time ${hr}:${String(M).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`}>
        <span aria-hidden>
          {String(hr).padStart(2, "0")}
          <i className="hc-colon">:</i>
          {String(M).padStart(2, "0")}
          <small className="hc-sec">{String(S).padStart(2, "0")}</small>
          <small className="hc-ampm">{H < 12 ? "AM" : "PM"}</small>
        </span>
      </span>
      <span className="hc-meta">
        <span>Dehradun · IST</span>
        {cd && (
          <span className={cd.open ? "hc-open" : "hc-closed"}>
            {cd.open ? "Dalanwala closes in" : "Dalanwala opens in"} {fmt(cd.mins)}
          </span>
        )}
      </span>
    </div>
  );
}

