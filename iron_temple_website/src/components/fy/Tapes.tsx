"use client";
/**
 * Option 3 · two crossing tapes under the hero: real numbers (ink) over the goals (red).
 * Picking a goal on the red tape rebuilds the path card and scrolls back to it.
 * CSS marquee; the duplicate half is hidden from assistive tech and the tab order.
 */
import { testament } from "@/lib/content";
import { GOALS, type GoalId } from "@/lib/fy/finder";
import { setGoal, useGoal } from "@/lib/fy/live";
import { setBranch } from "@/lib/branch";
import { goTo } from "./ui";

const facts = [
  ...testament.numbers.map((n) => `${n.value}${n.suffix} ${n.label}`),
  ...testament.topics.slice(0, 4).map((t) => `“${t.label}” · ${t.count} reviews`),
];

export default function Tapes() {
  const goal = useGoal();
  const pick = (id: GoalId) => {
    setGoal(id);
    if (id === "race") setBranch("sahastradhara");
    goTo("top");
  };
  const half = (dup: boolean) => (
    <div className="marquee__half" aria-hidden={dup || undefined}>
      {GOALS.map((g, i) => (
        <span key={g.id} className="goal-wrap">
          <button type="button" className="goal-chip" aria-pressed={goal === g.id} tabIndex={dup ? -1 : undefined} onClick={() => pick(g.id)}>
            <span className="goal-chip__i">{String(i + 1).padStart(2, "0")}</span>
            {g.label}
          </button>
          <span className="tape__sep" aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="tapes" aria-label="Numbers and goals">
      <div className="tape tape--ink">
        <div className="marquee__track ticker">
          {[false, true].map((dup) => (
            <ul key={String(dup)} className="marquee__half" aria-hidden={dup || undefined}>
              {facts.map((f) => (
                <li key={f} className="tick">
                  {f}
                  <span className="tape__sep" aria-hidden>
                    ●
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="tape tape--red">
        <div className="marquee__track">
          {half(false)}
          {half(true)}
        </div>
      </div>
    </section>
  );
}
