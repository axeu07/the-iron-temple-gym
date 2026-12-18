"use client";
/**
 * V · The Rituals. Three dynamic parts:
 *  1. Programs, filtered by the chosen temple (branch-only programs are flagged).
 *  2. A SAMPLE weekly timetable with live NOW / NEXT markers computed from IST; tap a day to switch.
 *  3. The path finder: pick a goal → suggested path + what to try → pre-fills the free-trial form.
 */
import { useEffect, useMemo, useState } from "react";
import { rituals, timetable, branches, type ProgramKind } from "@/lib/content";
import { useBranch } from "@/lib/branch";
import { istNow, to12h, toMinutes } from "@/lib/hours";
import { setPrefill } from "@/lib/booking";
import { scrollToTarget } from "@/lib/motion";
import Section, { SectionHead } from "./Section";
import { Picture } from "./Media";
import Button from "./Button";
import { Tag } from "./ui";

const KIND_LABEL: Record<ProgramKind, string> = { strength: "Strength", cardio: "Conditioning", mind: "Mind & mobility", dance: "Dance", coach: "Coaching" };

function useIst() {
  const [now, setNow] = useState<{ day: number; mins: number } | null>(null);
  useEffect(() => {
    const tick = () => setNow(istNow());
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export default function Rituals() {
  const b = useBranch();
  const now = useIst();
  // timetable day index: 0..5 = Mon..Sat
  const today = now ? (now.day === 0 ? -1 : now.day - 1) : -1;
  const [day, setDay] = useState<number | null>(null);
  const shown = day ?? (today >= 0 ? today : 0);
  const [goal, setGoal] = useState<string>(rituals.finder.goals[0].id);
  const g = rituals.finder.goals.find((x) => x.id === goal)!;

  // show every program; ones only at the other temple are dimmed and flagged
  const programs = useMemo(() => [...rituals.programs].sort((x, y) => Number(x.branch !== "both" && x.branch !== b.id) - Number(y.branch !== "both" && y.branch !== b.id)), [b.id]);

  const slots = timetable.schedule[shown];
  const live = (() => {
    if (!now || shown !== today) return { nowIdx: -1, nextIdx: -1 };
    const m = now.mins;
    const nowIdx = slots.findIndex((s) => m >= toMinutes(s.time) && m < toMinutes(s.time) + s.mins);
    const nextIdx = slots.findIndex((s) => toMinutes(s.time) > m);
    return { nowIdx, nextIdx };
  })();

  const choose = () => {
    setPrefill({ interest: "Free trial", goal: `${g.label}: ${g.path}` });
    scrollToTarget("#oath");
  };

  return (
    <Section id="rituals" className="rituals">
      <div className="wrap">
        <SectionHead id="rituals" title={rituals.heading} sub={rituals.sub} />

        {/* 1. programs */}
        <ul className="rt-programs">
          {programs.map((p, i) => {
            const elsewhere = p.branch !== "both" && p.branch !== b.id;
            return (
              <li key={p.name} className={`rt-prog reveal ${elsewhere ? "is-elsewhere" : ""}`} data-kind={p.kind} style={{ ["--d" as string]: `${i * 50}ms` }}>
                <span className="rt-kind">{KIND_LABEL[p.kind]}</span>
                <h3>{p.name}</h3>
                <p>{p.line}</p>
                {p.branch !== "both" && <span className="rt-where">{p.branch === b.id ? `At ${branches[p.branch].short}` : `Only at ${branches[p.branch].short}`}</span>}
              </li>
            );
          })}
        </ul>

        <div className="rt-split">
          {/* 2. timetable */}
          <div className="rt-table reveal">
            <div className="rt-table-head">
              <h3>Weekly batches</h3>
              <Tag>SAMPLE</Tag>
            </div>
            <div className="rt-days" role="tablist" aria-label="Day">
              {timetable.days.map((d, i) => (
                <button key={d} type="button" role="tab" aria-selected={shown === i} className={`rt-day ${i === today ? "is-today" : ""}`} onClick={() => setDay(i)}>
                  {d}
                  {i === today && <span className="rt-today">Today</span>}
                </button>
              ))}
            </div>
            <ol className="rt-slots" role="tabpanel">
              {slots.map((s, i) => (
                <li key={s.time + s.name} className={`rt-slot ${i === live.nowIdx ? "is-now" : ""} ${i === live.nextIdx && live.nowIdx !== i ? "is-next" : ""}`} data-kind={s.kind}>
                  <time>{to12h(s.time)}</time>
                  <span className="rt-slot-name">{s.name}</span>
                  <span className="rt-slot-mins">{s.mins} min</span>
                  {i === live.nowIdx && <span className="rt-flag">Now</span>}
                  {i === live.nextIdx && live.nowIdx !== i && <span className="rt-flag rt-flag-next">Next</span>}
                </li>
              ))}
            </ol>
            <p className="rt-note">{timetable.note}</p>
          </div>

          {/* 3. path finder */}
          <div className="rt-finder reveal" style={{ ["--d" as string]: "120ms" }}>
            <h3>{rituals.finder.heading}</h3>
            <p className="rt-finder-sub">{rituals.finder.sub}</p>
            <div className="rt-goals" role="radiogroup" aria-label="Your goal">
              {rituals.finder.goals.map((x) => (
                <button key={x.id} type="button" role="radio" aria-checked={goal === x.id} className="rt-goal" onClick={() => setGoal(x.id)}>
                  {x.label}
                </button>
              ))}
            </div>
            <div className="rt-result" key={g.id}>
              <div className="rt-result-media">
                <Picture id={g.photo} alt="" sizes="(min-width: 900px) 30vw, 90vw" />
              </div>
              <div className="rt-result-body">
                <p className="rt-path-label">Your path</p>
                <p className="rt-path">{g.path}</p>
                <ul>
                  {g.try.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {g.id === "race" && b.id !== "sahastradhara" && <p className="rt-warn">HYROX training is planned for the Sahastradhara Road temple.</p>}
                <Button onClick={choose}>Start this path free</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
