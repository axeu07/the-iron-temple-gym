"use client";
/**
 * Option 3 · small client stores:
 *  - useIst(): the current IST day/minute, refreshed every 30 s (null during SSR so no time is frozen into HTML)
 *  - useGoal()/setGoal(): the goal picked in the hero, shared with the tapes, pillars and programs
 */
import { useSyncExternalStore } from "react";
import { istNow } from "@/lib/hours";
import type { GoalId } from "./finder";

// ── IST clock ──────────────────────────────────────────────────────────────
const TICK = 30_000;
const clockSubs = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
function subscribeClock(cb: () => void) {
  clockSubs.add(cb);
  if (!timer) timer = setInterval(() => clockSubs.forEach((f) => f()), TICK);
  return () => {
    clockSubs.delete(cb);
    if (!clockSubs.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}
const clockSnap = () => Math.floor(Date.now() / TICK);

/** IST { day, mins, date } on the client; null on the server and during hydration. */
export function useIst() {
  const key = useSyncExternalStore(subscribeClock, clockSnap, () => 0);
  return key ? istNow(new Date(key * TICK)) : null;
}

// ── shared goal ────────────────────────────────────────────────────────────
const GOAL_EVENT = "fy:goal";
let goal: GoalId = "muscle";
function subscribeGoal(cb: () => void) {
  window.addEventListener(GOAL_EVENT, cb);
  return () => window.removeEventListener(GOAL_EVENT, cb);
}
export function setGoal(id: GoalId) {
  goal = id;
  window.dispatchEvent(new Event(GOAL_EVENT));
}
export function useGoal(): GoalId {
  return useSyncExternalStore(subscribeGoal, () => goal, () => "muscle");
}
