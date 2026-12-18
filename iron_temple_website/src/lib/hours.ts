/**
 * Open / closed status per branch against its hours in IST (Asia/Kolkata), whatever the visitor's timezone.
 * Hours come from content.ts (per day, index 0 = Sunday, null = closed).
 */
import { branches, type Branch, type BranchId } from "./content";

export const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export const to12h = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

export function istNow(now = new Date()) {
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60_000);
  return { day: ist.getDay(), mins: ist.getHours() * 60 + ist.getMinutes(), date: ist };
}

export type GymStatus = { open: boolean; text: string; short: string; minsLeft?: number };

export function branchStatus(b: Branch, now = new Date()): GymStatus {
  const { day, mins } = istNow(now);
  const today = b.hours[day];
  const desk = b.stage === "presale" ? "Pre-sale desk" : "Open";
  if (today) {
    const o = toMinutes(today.open);
    const c = toMinutes(today.close);
    if (mins >= o && mins < c) return { open: true, text: `${desk} now · until ${to12h(today.close)}`, short: b.stage === "presale" ? "Desk open" : "Open now", minsLeft: c - mins };
    if (mins < o) return { open: false, text: `Closed · opens ${to12h(today.open)}`, short: `Opens ${to12h(today.open)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = b.hours[d];
    if (h) {
      const when = i === 1 ? "tomorrow" : DAY_SHORT[d];
      return { open: false, text: `Closed · opens ${when} ${to12h(h.open)}`, short: `Opens ${when} ${to12h(h.open)}` };
    }
  }
  return { open: false, text: "Closed", short: "Closed" };
}

export const statusFor = (id: BranchId, now = new Date()) => branchStatus(branches[id], now);

/** "Mon–Sat 5:00 AM – 10:00 PM" style rows, grouping identical consecutive days (Mon first). */
export function hoursRows(b: Branch) {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const rows: { days: string; label: string }[] = [];
  let start = order[0];
  const label = (d: number) => {
    const h = b.hours[d];
    return h ? `${to12h(h.open)} – ${to12h(h.close)}` : "Closed";
  };
  for (let i = 1; i <= order.length; i++) {
    const prev = order[i - 1];
    const cur = order[i];
    if (cur === undefined || label(cur) !== label(prev)) {
      rows.push({ days: start === prev ? DAY_SHORT[start] : `${DAY_SHORT[start]}–${DAY_SHORT[prev]}`, label: label(prev) });
      start = cur;
    }
  }
  return rows;
}
