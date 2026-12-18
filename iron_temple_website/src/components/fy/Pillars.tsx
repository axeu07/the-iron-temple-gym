"use client";
/**
 * Option 3 · "Four pillars": an isometric stack of four slabs (Strength, Endurance, Movement, Coaching),
 * each topped with a real photo of the floor. Pick a slab (or a tab) and the stack opens on it; the panel shows
 * that pillar's clip in a portrait frame, a still, the zones and programs behind it, and a goal to build a week on.
 */
import { useState, type CSSProperties } from "react";
import { rituals, sanctum, testament, type ProgramKind } from "@/lib/content";
import { useBranchId } from "@/lib/branch";
import { Picture, LoopVideo } from "@/components/Media";
import { imgUrl } from "@/lib/fy/media";
import { setGoal } from "@/lib/fy/live";
import type { GoalId } from "@/lib/fy/finder";
import { Arrow, goTo, Head } from "./ui";

type Pillar = { id: string; name: string; short: string; line: string; photo: string; still: string; clip?: string; kinds: ProgramKind[]; zones: string[]; goal: GoalId; extra?: string };

// bottom → top
const PILLARS: Pillar[] = [
  { id: "strength", name: "Strength", short: "Iron", line: "The heart of the temple: power racks, a full plate line, plate-loaded machines, cables and dumbbells along the mirror wall.", photo: "racks-red", still: "plates", clip: "zone-strength", kinds: ["strength"], zones: ["strength", "free", "cable"], goal: "strong" },
  { id: "endurance", name: "Endurance", short: "Engine", line: "Treadmills, spin bikes and cross-trainers by the windows, plus a turf lane with ropes, slam balls and the heavy bag.", photo: "turf-bag", still: "treadmills", clip: "zone-functional", kinds: ["cardio"], zones: ["cardio", "turf", "hyrox"], goal: "fatloss" },
  { id: "movement", name: "Movement", short: "Flow", line: "A wood-floored studio with a mirror wall for yoga, stretching and group sessions, and dance cardio at Sahastradhara Rd.", photo: "studio-mirrors", still: "group-stretch", kinds: ["mind", "dance"], zones: ["studio"], goal: "mobile" },
  { id: "coaching", name: "Coaching", short: "Guide", line: "Certified trainers, personal training and diet plans. Trainers are what members mention most in Google reviews.", photo: "floor-people", still: "member-curls", clip: "zone-cable", kinds: ["coach"], zones: [], goal: "start", extra: `“Trainers” · mentioned in ${testament.topics[0].count} reviews` },
];

export default function Pillars() {
  const [on, setOn] = useState(0);
  const [open, setOpen] = useState(false);
  const branch = useBranchId();
  const p = PILLARS[on];
  const zones = sanctum.zones.filter((z) => p.zones.includes(z.id));
  const progs = rituals.programs.filter((x) => p.kinds.includes(x.kind));

  const pick = (i: number) => {
    setOn(i);
    setOpen(true);
  };
  const build = () => {
    setGoal(p.goal);
    goTo("top");
  };

  return (
    <section id="pillars" className="section building" aria-labelledby="pillars-h" data-live>
      <div className="wrap">
        <Head n="03" kicker="What we train" title={<span id="pillars-h">Four pillars, one temple.</span>} lead="Everything on the floor holds up one of four things. Tap a pillar to open it." />

        <div className="bld">
          <div className="bld__stage rv">
            <div className={`iso ${open ? "is-open" : ""} has-on`} aria-hidden>
              <span className="iso__shadow" />
              {PILLARS.map((x, i) => (
                <span key={x.id} className={`slab ${i === on ? "on" : ""} ${i > on ? "above" : ""}`} style={{ ["--i" as string]: i } as CSSProperties} onClick={() => pick(i)}>
                  <span className="slab__top" style={{ backgroundImage: `url(${imgUrl(x.photo, 640)})` }}>
                    <span className="slab__label">
                      <b>{x.name}</b>
                      <span>{x.short}</span>
                    </span>
                  </span>
                  <span className="slab__front" />
                  <span className="slab__left" />
                </span>
              ))}
            </div>
            <div className="bld__tabs" role="tablist" aria-label="Pillars">
              {PILLARS.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  id={`pt-${x.id}`}
                  aria-selected={i === on}
                  aria-controls="pillar-panel"
                  tabIndex={i === on ? 0 : -1}
                  className="bld__tab"
                  onClick={() => pick(i)}
                  onKeyDown={(e) => {
                    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                    if (!d) return;
                    e.preventDefault();
                    const n = (on + d + PILLARS.length) % PILLARS.length;
                    pick(n);
                    document.getElementById(`pt-${PILLARS[n].id}`)?.focus();
                  }}
                >
                  <b>{x.name}</b>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>
          </div>

          <div id="pillar-panel" className="bld__panel card rv" role="tabpanel" aria-labelledby={`pt-${p.id}`} key={p.id}>
            <div className="bld__media">
              <Picture id={p.still} alt="" className="bld__still" sizes="(min-width: 1000px) 40vw, 100vw" />
              {p.clip && (
                <div className="bld__clip" aria-hidden>
                  <LoopVideo id={p.clip} />
                </div>
              )}
              <span className="bld__n" aria-hidden>
                {String(on + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="bld__body">
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              {zones.length > 0 && (
                <ul className="zones" aria-label="Zones">
                  {zones.map((z) => (
                    <li key={z.id}>
                      {z.name}
                      {z.branch !== "both" && <small> · Sahastradhara Rd</small>}
                    </li>
                  ))}
                </ul>
              )}
              {p.extra && <p className="bld__extra">{p.extra}</p>}
              <div className="solves">
                <span className="k">Programs</span>
                {progs.map((x) => (
                  <span key={x.name} className={`chip-s ${x.branch !== "both" && x.branch !== branch ? "is-off" : ""}`}>
                    {x.name}
                    {x.branch !== "both" && <small> · {x.branch === "sahastradhara" ? "Sahastradhara Rd" : "Dalanwala"}</small>}
                  </span>
                ))}
              </div>
              <div className="bld__ctas">
                <button type="button" className="btn btn--ink" onClick={build}>
                  Build my week around {p.name.toLowerCase()} <Arrow />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
