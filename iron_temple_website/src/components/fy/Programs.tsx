"use client";
/**
 * Option 3 · Programs bento: rituals.programs at the chosen temple, filterable by kind. Programs only at the
 * other temple are listed after a divider and labelled. Each card opens a sheet (<dialog>) with the goals it
 * serves and a "Try it free" that pre-fills the booking form.
 */
import { useEffect, useRef, useState } from "react";
import { branches, rituals, type Program, type ProgramKind } from "@/lib/content";
import { setBranch, useBranch } from "@/lib/branch";
import { setPrefill } from "@/lib/booking";
import { Picture } from "@/components/Media";
import { Crest } from "@/components/Logo";
import { GOALS } from "@/lib/fy/finder";
import { getLenis } from "@/lib/motion";
import { Arrow, goTo, Head, Tag } from "./ui";

const PHOTO: Record<string, string> = {
  "Strength training": "racks-red",
  Weightlifting: "plates",
  Cardio: "treadmills",
  "Functional training": "turf-bag",
  Yoga: "studio-mirrors",
  "Personal training": "floor-people",
  HYROX: "st-tower-wide",
};
const KIND_LABEL: Record<ProgramKind, string> = { strength: "Strength", cardio: "Cardio", mind: "Mind & body", dance: "Dance", coach: "Coaching" };
const FILTERS: { id: "all" | ProgramKind | "move"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "strength", label: "Strength" },
  { id: "cardio", label: "Cardio" },
  { id: "move", label: "Mind & dance" },
  { id: "coach", label: "Coaching" },
];
const match = (f: (typeof FILTERS)[number]["id"], p: Program) => f === "all" || (f === "move" ? p.kind === "mind" || p.kind === "dance" : p.kind === f);
const where = (p: Program) => (p.branch === "both" ? "Both temples" : `${branches[p.branch].short} only`);

export default function Programs() {
  const b = useBranch();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [sheet, setSheet] = useState<Program | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  const here = rituals.programs.filter((p) => p.branch === "both" || p.branch === b.id);
  const there = rituals.programs.filter((p) => p.branch !== "both" && p.branch !== b.id);
  const shown = here.filter((p) => match(filter, p));
  const elsewhere = there.filter((p) => match(filter, p));

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (sheet && !d.open) d.showModal();
    if (!sheet && d.open) d.close();
    // the page behind a modal shouldn't scroll
    const lenis = getLenis();
    if (sheet) lenis?.stop();
    else lenis?.start();
  }, [sheet]);

  const tryIt = (p: Program) => {
    if (p.branch !== "both") setBranch(p.branch);
    setPrefill({ interest: p.branch === "sahastradhara" ? "Founding member pre-sale" : p.name === "Diet plans" ? "Diet plan" : p.name === "Personal training" ? "Personal training" : "Free trial", goal: `Try ${p.name}` });
    setSheet(null);
    setTimeout(() => goTo("book"), 50);
  };

  const card = (p: Program, i: number, off = false) => {
    const photo = PHOTO[p.name];
    return (
      <button key={p.name} type="button" className={`pcard ${i === 0 && !off ? "pcard--feature" : ""} ${off ? "pcard--off" : ""}`} style={{ ["--k" as string]: i }} onClick={() => setSheet(p)} aria-haspopup="dialog">
        <span className="pcard__media" aria-hidden>
          {photo ? (
            <Picture id={photo} alt="" sizes="(min-width: 1000px) 33vw, 50vw" />
          ) : (
            <span className="pcard__plate">
              <Crest />
            </span>
          )}
        </span>
        <span className="pcard__top">
          <span className="pcard__kind">{KIND_LABEL[p.kind]}</span>
          <span className="pcard__go" aria-hidden>
            <Arrow />
          </span>
        </span>
        <span className="pcard__bottom">
          {p.branch !== "both" && <span className="pcard__where">{where(p)}</span>}
          <span className="pcard__name">{p.name}</span>
          <span className="pcard__short">{p.line}</span>
          {!p.confirmed && <Tag />}
        </span>
      </button>
    );
  };

  const goals = sheet ? GOALS.filter((g) => (g.try as readonly string[]).includes(sheet.name)) : [];

  return (
    <section id="programs" className="section programs" aria-labelledby="programs-h">
      <div className="wrap">
        <Head n="04" kicker={`Programs at ${b.short}`} title={<span id="programs-h">Every way in.</span>} lead={`${here.length} programs at ${b.short}${there.length ? `, plus ${there.length} at ${branches[there[0].branch as "dalanwala" | "sahastradhara"].short}` : ""}. Tap one for the details.`} />

        <div className="filters rv" role="group" aria-label="Filter programs">
          {FILTERS.map((f) => {
            const n = here.filter((p) => match(f.id, p)).length;
            return (
              <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label} <small>{n}</small>
              </button>
            );
          })}
        </div>

        <div className="bento" aria-live="polite">
          {shown.map((p, i) => card(p, i))}
          {!shown.length && <p className="bento__empty">Nothing in this group at {b.short} yet.</p>}
        </div>

        {elsewhere.length > 0 && (
          <div className="elsewhere">
            <p className="k">
              Only at {branches[elsewhere[0].branch as "dalanwala" | "sahastradhara"].short}
              <button type="button" className="linkbtn" onClick={() => setBranch(elsewhere[0].branch as "dalanwala" | "sahastradhara")}>
                Switch temple
              </button>
            </p>
            <div className="bento bento--small">{elsewhere.map((p, i) => card(p, i, true))}</div>
          </div>
        )}
      </div>

      <dialog ref={dlg} className="sheet" data-lenis-prevent aria-labelledby="sheet-h" onClose={() => setSheet(null)} onClick={(e) => e.target === e.currentTarget && setSheet(null)}>
        {sheet && (
          <div className="sheet__in">
            <button type="button" className="sheet__x" onClick={() => setSheet(null)} aria-label="Close">
              ×
            </button>
            <div className="sheet__media">
              {PHOTO[sheet.name] ? (
                <Picture id={PHOTO[sheet.name]} alt="" sizes="(min-width: 700px) 560px, 100vw" />
              ) : (
                <span className="pcard__plate">
                  <Crest />
                </span>
              )}
            </div>
            <div className="sheet__body">
              <p className="k">
                {KIND_LABEL[sheet.kind]} · {where(sheet)}
              </p>
              <h3 id="sheet-h">{sheet.name}</h3>
              <p>{sheet.line}</p>
              {sheet.branch === "sahastradhara" && <p className="fineprint">Part of the new Sahastradhara Rd temple. Opening date to be announced.</p>}
              {goals.length > 0 && (
                <div className="solves">
                  <span className="k">Good for</span>
                  {goals.map((g) => (
                    <span key={g.id} className="chip-s">
                      {g.label}
                    </span>
                  ))}
                </div>
              )}
              <button type="button" className="btn btn--red btn--block" onClick={() => tryIt(sheet)}>
                {sheet.branch === "sahastradhara" ? "Ask about it" : "Try it free"} <Arrow />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
