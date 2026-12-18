"use client";
/**
 * Option 3 · Hero: "Choose your path." A sentence you edit ("I want to [build muscle] at [Dalanwala],
 * [3 days] a week, [evenings]") builds a path card from real Iron Temple data: the temple (HYROX → Sahastradhara Rd),
 * a suggested week on that temple's open days, programs and coaching that fit, and the plan with prices as listed.
 * "Book this as a free trial" pre-fills the booking form.
 */
import { useRef, useState } from "react";
import { branchList, branches, offering, site, testament } from "@/lib/content";
import { setBranch, useBranch } from "@/lib/branch";
import { setPrefill } from "@/lib/booking";
import { DAY_SHORT } from "@/lib/hours";
import { gsap, SplitText, useGSAP } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Picture, LoopVideo } from "@/components/Media";
import { buildWeek, DAY_COUNTS, DAY_LONG, GOAL_PHRASE, GOALS, goalById, planCode, plansFor, programsFor, SLOT_PHRASE, SLOTS, slotFits, type GoalId } from "@/lib/fy/finder";
import { setGoal, useGoal } from "@/lib/fy/live";
import Slot from "./Slot";
import { Arrow, goTo, JumpLink, Status, Tag } from "./ui";

const SHORT: Record<string, [string, string]> = {
  "Strength training": ["Strength", "STR"],
  Weightlifting: ["Lifting", "LFT"],
  Cardio: ["Cardio", "CRD"],
  "Functional training": ["Functional", "FNC"],
  Yoga: ["Yoga", "YGA"],
  HYROX: ["HYROX", "HRX"],
  "Zumba & Bhangra": ["Dance", "DNC"],
};

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const b = useBranch();
  const goalId = useGoal();
  const goal = goalById(goalId);
  const [days, setDays] = useState<number>(3);
  const [slot, setSlot] = useState(3);

  // a time this temple can't serve falls back to the first one it can (derived, not stored)
  const k = slotFits(b, slot) ? slot : SLOTS.findIndex((_, i) => slotFits(b, i));
  const week = buildWeek(b, goal, days);
  const trainDays = week.filter((d) => d.kind === "train");
  const { training, coaching, missing } = programsFor(b, goal);
  const plans = plansFor(b, goal);
  const code = planCode(b, goalId, days);
  const hyroxElsewhere = goalId === "race" && b.id !== "sahastradhara";

  const pickGoal = (id: GoalId) => {
    setGoal(id);
    if (id === "race") setBranch("sahastradhara");
  };

  const book = () => {
    setPrefill({
      interest: b.stage === "presale" ? "Founding member pre-sale" : "Free trial",
      goal: `${goal.label} · ${trainDays.length} days a week (${trainDays.map((d) => DAY_SHORT[d.dow]).join(", ")}) · ${SLOT_PHRASE[k]}, ${SLOTS[k]}`,
    });
    goTo("book");
  };

  useGSAP(
    () => {
      if (reduced) return;
      const title = root.current?.querySelector(".hero__title");
      if (!title) return;
      gsap.set("[data-intro]", { visibility: "visible" });
      const split = SplitText.create(title, { type: "words", mask: "words" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(split.words, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.07 })
        .fromTo(".hero__eyebrow, .engine, .hero__ctas, .trust", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.25)
        .fromTo(".sol", { autoAlpha: 0, y: 48, rotate: 1.5 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.2 }, 0.35);
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section ref={root} id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden />
      <div className="hero__grid wrap">
        <div className="hero__copy">
          <p className="hero__eyebrow eyebrow" data-intro>
            <span className="dot" aria-hidden /> {site.name} · {site.city} · {site.tagline}
          </p>
          <h1 id="hero-title" className="hero__title" data-intro>
            Choose your <span className="hl">path.</span>
          </h1>

          <div className="engine" data-intro>
            <div className="engine__sentence">
              I want to{" "}
              <Slot label="Goal" value={goalId} display={GOAL_PHRASE[goalId]} onChange={pickGoal} options={GOALS.map((g) => ({ value: g.id, label: g.label, note: g.path }))} /> at{" "}
              <Slot label="Temple" value={b.id} display={b.short} onChange={(v) => setBranch(v)} options={branchList.map((x) => ({ value: x.id, label: x.short, note: x.stageLabel }))} />,{" "}
              <Slot label="Days a week" value={days} display={`${days} days`} onChange={setDays} options={DAY_COUNTS.map((n) => ({ value: n, label: `${n} days a week` }))} /> a week, in the{" "}
              <Slot label="Time of day" value={k} display={SLOT_PHRASE[k]} onChange={setSlot} options={SLOTS.map((s, i) => ({ value: i, label: s, disabled: !slotFits(b, i), note: slotFits(b, i) ? undefined : `${b.short} is closed then` }))} />.
            </div>
            <small className="engine__hint">Tap a word to change it. Your path updates as you go.</small>
          </div>

          <div className="hero__ctas" data-intro>
            <button type="button" className="btn btn--red btn--lg" onClick={book}>
              Book this as a free trial <Arrow />
            </button>
            <JumpLink href="#programs" className="btn btn--line btn--lg">
              See every program
            </JumpLink>
          </div>
          <ul className="trust" data-intro>
            <li>
              <b>{testament.numbers[0].value}★</b> Google · {testament.numbers[1].value} reviews
            </li>
            <li>
              <b>Certified</b> trainers
            </li>
            <li>
              <b>2</b> temples in {site.city}
            </li>
          </ul>
        </div>

        <article className="sol" data-intro aria-labelledby="sol-title" aria-live="polite">
          <div className="sol__scan" key={`${code}-${k}`} aria-hidden>
            <i />
          </div>
          <div className="sol__band">
            <Picture id={goal.photo} alt="" className="sol__still" sizes="(min-width: 1100px) 40vw, 100vw" eager />
            <div className="sol__clip" aria-hidden>
              <LoopVideo id={b.clip} />
            </div>
            <div className="sol__shade" aria-hidden />
            <div className="sol__head">
              <span className="k">Your path</span>
              <span className="sol__rx">{code}</span>
              <Status id={b.id} short className="status--light" />
            </div>
            <div className="sol__titles">
              <h2 id="sol-title" className="sol__title">
                {goal.path}
              </h2>
              <p className="sol__sum">
                {trainDays.length} days a week at {b.short}, {SLOT_PHRASE[k]} ({SLOTS[k]}).
              </p>
            </div>
          </div>

          <div className="sol__body">
            {hyroxElsewhere && (
              <p className="sol__warn" role="note">
                HYROX training is at the Sahastradhara Rd temple.{" "}
                <button type="button" className="linkbtn" onClick={() => setBranch("sahastradhara")}>
                  Switch to Sahastradhara Rd
                </button>
              </p>
            )}
            <div className="sol__weekhead">
              <span className="k">A suggested week</span>
              <Tag kind="info">Suggestion, not a timetable</Tag>
            </div>
            <ol className="week" aria-label={`Suggested week at ${b.short}`}>
              {week.map((d) => {
                const s = d.session ? (SHORT[d.session] ?? [d.session, d.session.slice(0, 3).toUpperCase()]) : null;
                const word = d.kind === "train" ? d.session : d.kind === "rest" ? "Recover" : "Closed";
                return (
                  <li key={d.dow} className={`day day--${d.kind}`} aria-label={`${DAY_LONG[d.dow]}: ${word}`}>
                    <b>{DAY_SHORT[d.dow]}</b>
                    <span className="lg">{s ? s[0] : d.kind === "rest" ? "Recover" : "Closed"}</span>
                    <span className="sm">{s ? s[1] : d.kind === "rest" ? "—" : "×"}</span>
                  </li>
                );
              })}
            </ol>
            {!b.hoursConfirmed && <p className="fineprint">{b.hoursNote}</p>}

            <div className="sol__grid">
              <div className="cell">
                <span className="k">Temple</span>
                <b>{b.short}</b>
                <small>
                  {b.stageLabel}
                  {b.stage === "presale" && " · opening date to be announced"}
                </small>
              </div>
              <div className="cell">
                <span className="k">Coaching</span>
                <b>{coaching.length ? coaching.map((p) => p.name).join(" + ") : "Trainers on the floor"}</b>
                <small>{coaching.length ? coaching[0].line : "Certified trainers at both temples."}</small>
              </div>
              <div className="cell cell--plan">
                <span className="k">Plan to ask about</span>
                {plans.map((p) => (
                  <p key={p.id} className="sol__plan">
                    <b>{p.name}</b>{" "}
                    <span className="sol__price">{p.price ? `${p.price} ${p.per}` : "Ask for today's rate"}</span>
                  </p>
                ))}
                {plans.some((p) => !p.confirmed) && <Tag>Prices to confirm</Tag>}
              </div>
              <div className="cell cell--wide">
                <span className="k">Programs that fit</span>
                <ul className="fits">
                  {training.map((p) => (
                    <li key={p.name}>{p.name}</li>
                  ))}
                  {coaching.map((p) => (
                    <li key={p.name} className="is-coach">
                      {p.name}
                    </li>
                  ))}
                  {missing.map((p) => (
                    <li key={p.name} className="is-missing">
                      {p.name} <small>· {branches.sahastradhara.short} only</small>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="sol__foot">
              <button type="button" className="btn btn--ink btn--block" onClick={book}>
                Try this free <Arrow />
              </button>
              <p className="fineprint">
                Built from what {site.name} offers. A trainer tailors it on day one. {offering.includesConfirmed ? "" : "Inclusions to confirm."}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
