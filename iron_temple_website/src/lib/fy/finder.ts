/**
 * Option 3 · the path finder's brain. Everything here is derived from content.ts:
 *  - which temple suits a goal (HYROX lives at Sahastradhara Rd only)
 *  - a suggested training week laid only on the days that temple is open
 *  - the programs and coaching from rituals.programs that fit the goal and temple
 *  - the plan from offering.plans, with prices exactly as listed (all TO CONFIRM)
 * Suggestions only: nothing here is a fixed timetable.
 */
import { branches, offering, oath, rituals, type Branch, type BranchId, type Plan, type Program } from "@/lib/content";
import { toMinutes } from "@/lib/hours";

export const GOALS = rituals.finder.goals;
export type Goal = (typeof GOALS)[number];
export type GoalId = Goal["id"];
export const goalById = (id: GoalId) => GOALS.find((g) => g.id === id) ?? GOALS[0];

/** Plain-English goal phrases for the "I want to …" sentence. */
export const GOAL_PHRASE: Record<GoalId, string> = {
  muscle: "build muscle",
  fatloss: "lose fat",
  strong: "get strong",
  mobile: "move better",
  race: "train for HYROX",
  start: "start from zero",
};

/** Monday-first week, as day indexes (0 = Sunday, matching Branch.hours). */
export const WEEK = [1, 2, 3, 4, 5, 6, 0] as const;
export const DAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

/** Training days per week offered by the finder. */
export const DAY_COUNTS = [2, 3, 4, 5, 6] as const;

/** 24 h windows matching oath.slots (same as the booking form in Option 1). */
export const SLOT_WINDOWS: [number, number][] = [
  [5, 8],
  [8, 11],
  [12, 16],
  [17, 20],
  [20, 22],
];
export const SLOTS = oath.slots;
/** Short phrases for the sentence: "in the early morning". */
export const SLOT_PHRASE = ["early mornings", "mornings", "afternoons", "evenings", "late evenings"] as const;

/** Does slot k overlap the temple's hours on that day (or on any open day when no day is given)? */
export function slotFits(b: Branch, k: number, dow?: number) {
  const [s, e] = SLOT_WINDOWS[k];
  const days = dow === undefined ? WEEK.map((d) => d) : [dow];
  return days.some((d) => {
    const h = b.hours[d];
    return !!h && s * 60 < toMinutes(h.close) && e * 60 > toMinutes(h.open);
  });
}

export const programsAt = (id: BranchId): Program[] => rituals.programs.filter((p) => p.branch === "both" || p.branch === id);
export const plansAt = (id: BranchId): Plan[] => offering.plans.filter((p) => p.branch === "both" || p.branch === id);
export const programByName = (name: string) => rituals.programs.find((p) => p.name === name);

/** The temple a goal points to: HYROX is only at Sahastradhara Rd; everything else stays at the visitor's temple. */
export const templeFor = (goal: GoalId, chosen: BranchId): BranchId => (goal === "race" ? "sahastradhara" : chosen);

export type DayCell = { dow: number; kind: "train" | "rest" | "closed"; session?: string };

/** Programs for a goal at a temple, split into training sessions and coaching (PT, diet). */
export function programsFor(b: Branch, goal: Goal) {
  const here = new Set(programsAt(b.id).map((p) => p.name));
  const fit = goal.try.map((n) => programByName(n)).filter((p): p is Program => !!p);
  const available = fit.filter((p) => here.has(p.name));
  const missing = fit.filter((p) => !here.has(p.name));
  return {
    training: available.filter((p) => p.kind !== "coach"),
    coaching: available.filter((p) => p.kind === "coach"),
    missing,
  };
}

/**
 * Spread n training days evenly over the temple's open days (Mon first), rotate the goal's sessions
 * through them, and mark the rest as recovery or closed.
 */
export function buildWeek(b: Branch, goal: Goal, n: number): DayCell[] {
  const open = WEEK.filter((d) => b.hours[d]);
  const count = Math.min(n, open.length);
  const train = new Set(Array.from({ length: count }, (_, i) => open[Math.floor((i * open.length) / count)]));
  const sessions = programsFor(b, goal).training.map((p) => p.name);
  const pool = sessions.length ? sessions : ["Strength training"];
  let i = 0;
  return WEEK.map((dow) => {
    if (!b.hours[dow]) return { dow, kind: "closed" };
    if (train.has(dow)) return { dow, kind: "train", session: pool[i++ % pool.length] };
    return { dow, kind: "rest" };
  });
}

/** The plan to suggest: the featured plan at that temple, plus personal training when the goal leans on a coach. */
export function plansFor(b: Branch, goal: Goal): Plan[] {
  const here = plansAt(b.id);
  const main = here.find((p) => p.featured) ?? here[0];
  const pt = (goal.try as readonly string[]).includes("Personal training") ? here.find((p) => p.id === "pt") : undefined;
  return [main, pt].filter((p): p is Plan => !!p);
}

/** A short reference code for the plan card, e.g. "DAL·MUS·3". Decorative. */
export const planCode = (b: Branch, goal: GoalId, n: number) => `${b.id.slice(0, 3).toUpperCase()}·${goal.slice(0, 3).toUpperCase()}·${n}`;

export const otherBranch = (id: BranchId) => (id === "dalanwala" ? branches.sahastradhara : branches.dalanwala);
