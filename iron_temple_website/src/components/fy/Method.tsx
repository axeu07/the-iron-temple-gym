"use client";
/**
 * Option 3 · "How we coach": a four-step loop (Listen → Plan → Train → Improve). Generic on purpose:
 * each step only restates what the gym already says (trainers, customised workouts, diet plans, progression).
 * The step in the middle of the screen lights its node; the dot travels the ring by CSS transition.
 */
import { useEffect, useRef, useState } from "react";
import { Picture } from "@/components/Media";
import { Head } from "./ui";

const STEPS = [
  { k: "Listen", title: "Tell us where you are", line: "Your goal, your schedule, old injuries, what you've tried. A trainer starts from you, not a template.", photo: "floor-people" },
  { k: "Plan", title: "Get a plan that fits", line: "A customised workout and, if you want it, a diet plan from the trainers. Members mention both in their reviews.", photo: "member-curls" },
  { k: "Train", title: "Train with eyes on your form", line: "Racks, plates, machines, turf and studio, with certified trainers on the floor checking how you move.", photo: "racks-red" },
  { k: "Improve", title: "Progress, then repeat", line: "Progressive training: as you get stronger the plan moves with you, and the loop starts again.", photo: "group-stretch" },
];

// ring geometry (viewBox 400 × 400)
const C = 200;
const R = 150;
const LEN = 2 * Math.PI * R;
const node = (i: number) => {
  const a = (i / STEPS.length) * Math.PI * 2 - Math.PI / 2;
  return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
};

export default function Method() {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(list.current?.querySelectorAll<HTMLElement>("[data-step]") ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const frac = (on + 1) / STEPS.length;

  return (
    <section id="method" className="section method" aria-labelledby="method-h">
      <div className="wrap method__grid">
        <div className="method__stick">
          <Head n="01" kicker="How we coach" title={<span id="method-h">One loop, on repeat.</span>} lead="Every member, beginner or regular, goes round the same four steps. The loop is the plan." />
          <div className="loop rv" aria-hidden>
            <svg viewBox="0 0 400 400" className="loop__svg">
              <defs>
                <linearGradient id="loopGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ff3d4b" />
                  <stop offset="1" stopColor="#a50f1d" />
                </linearGradient>
              </defs>
              <circle className="loop__track" cx={C} cy={C} r={R} />
              <circle className="loop__arc" cx={C} cy={C} r={R} style={{ strokeDasharray: LEN, strokeDashoffset: LEN * (1 - frac) }} />
              {STEPS.map((s, i) => {
                const p = node(i);
                return (
                  <g key={s.k} className={`loop__node ${i <= on ? "on" : ""}`} transform={`translate(${p.x} ${p.y})`}>
                    <circle r="17" />
                    <text className="n" textAnchor="middle" dy="4.5">
                      {i + 1}
                    </text>
                  </g>
                );
              })}
              <g className="loop__dotwrap" style={{ transform: `rotate(${(on / STEPS.length) * 360}deg)` }}>
                <circle className="loop__dot" cx={C} cy={C - R} r="9" />
              </g>
            </svg>
            <div className="loop__centre">
              <span className="k">
                {String(on + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
              </span>
              <b>{STEPS[on].k}</b>
            </div>
          </div>
        </div>

        <ol ref={list} className="steps">
          {STEPS.map((s, i) => (
            <li key={s.k} data-step={i} className={`step card rv ${on === i ? "on" : ""}`}>
              <Picture id={s.photo} alt="" className="step__img" sizes="120px" />
              <div>
                <p className="step__k">
                  <span>{String(i + 1).padStart(2, "0")}</span> {s.k}
                </p>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
