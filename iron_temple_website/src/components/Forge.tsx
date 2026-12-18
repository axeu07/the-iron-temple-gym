"use client";
/**
 * VI · The Forge. Three live tools (pure maths, no claims):
 *  - 1RM estimator (Epley + Brzycki average) with a loaded barbell drawn plate by plate and a % table
 *  - BMI with a needle gauge (WHO adult bands; Asian cut-offs noted)
 *  - Daily protein range by goal (g/kg ranges commonly used in sports nutrition)
 */
import { useId, useMemo, useState } from "react";
import { forge } from "@/lib/content";
import { setPrefill } from "@/lib/booking";
import Section, { SectionHead } from "./Section";

type Tab = "1rm" | "bmi" | "protein";
const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
const PLATE_COLOR: Record<number, string> = { 25: "#d7192a", 20: "#2453c9", 15: "#e2b31a", 10: "#1f9d55", 5: "#e8e4dc", 2.5: "#3a3a3a", 1.25: "#9a9a9a" };

function plateSplit(total: number, bar = 20) {
  let side = Math.max(0, (total - bar) / 2);
  const out: number[] = [];
  for (const p of PLATES) {
    while (side >= p - 1e-9 && out.length < 14) {
      out.push(p);
      side -= p;
    }
  }
  return { plates: out, rest: Math.round(side * 2 * 100) / 100 };
}

function Num({ label, value, onChange, min, max, step = 1, unit }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; unit: string }) {
  const id = useId();
  return (
    <div className="fg-field">
      <label htmlFor={id}>{label}</label>
      <div className="fg-input">
        <button type="button" aria-label={`Decrease ${label}`} onClick={() => onChange(Math.max(min, +(value - step).toFixed(2)))}>
          −
        </button>
        <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))} />
        <span className="fg-unit">{unit}</span>
        <button type="button" aria-label={`Increase ${label}`} onClick={() => onChange(Math.min(max, +(value + step).toFixed(2)))}>
          +
        </button>
      </div>
      <input type="range" aria-hidden tabIndex={-1} min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="fg-range" />
    </div>
  );
}

function OneRm() {
  const [w, setW] = useState(80);
  const [r, setR] = useState(5);
  const orm = useMemo(() => {
    if (r <= 1) return w;
    const epley = w * (1 + r / 30);
    const brzycki = r < 37 ? (w * 36) / (37 - r) : epley;
    return (epley + brzycki) / 2;
  }, [w, r]);
  const rounded = Math.round(orm * 2) / 2;
  const { plates, rest } = plateSplit(Math.round(orm / 2.5) * 2.5);
  return (
    <div className="fg-panel">
      <div className="fg-inputs">
        <Num label="Weight lifted" value={w} onChange={setW} min={20} max={400} step={2.5} unit="kg" />
        <Num label="Reps done" value={r} onChange={setR} min={1} max={15} unit="reps" />
      </div>
      <div className="fg-out">
        <p className="fg-big">
          <span>{rounded}</span>
          <small>kg estimated 1-rep max</small>
        </p>
        <div className="fg-bar" aria-label={`Barbell loaded to about ${Math.round(orm / 2.5) * 2.5} kg: per side ${plates.join(", ") || "no plates"} kg`} role="img">
          <span className="fg-sleeve" />
          <span className="fg-collar" />
          <span className="fg-plates">
            {plates.map((p, i) => (
              <span key={i} className="fg-plate" style={{ ["--h" as string]: `${40 + (p / 25) * 60}%`, ["--c" as string]: PLATE_COLOR[p] }} title={`${p} kg`}>
                <i>{p}</i>
              </span>
            ))}
          </span>
          <span className="fg-shaft" />
        </div>
        <p className="fg-small">20 kg bar · plates per side{rest > 0 ? ` · ${rest} kg not loadable` : ""}</p>
        <table className="fg-table">
          <caption className="sr-only">Training weights as a percentage of your estimated 1RM</caption>
          <thead>
            <tr>
              <th>%</th>
              <th>kg</th>
              <th>Use for</th>
            </tr>
          </thead>
          <tbody>
            {[
              [95, "1–2 reps · strength"],
              [85, "4–6 reps · strength"],
              [75, "8–10 reps · muscle"],
              [65, "12–15 reps · endurance"],
            ].map(([p, use]) => (
              <tr key={p as number}>
                <td>{p}%</td>
                <td>{Math.round(((orm * (p as number)) / 100) * 2) / 2}</td>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const BMI_BANDS = [
  { max: 18.5, label: "Underweight" },
  { max: 25, label: "Healthy range" },
  { max: 30, label: "Overweight" },
  { max: 99, label: "Obese range" },
];

function Bmi() {
  const [h, setH] = useState(172);
  const [w, setW] = useState(72);
  const bmi = w / (h / 100) ** 2;
  const band = BMI_BANDS.find((b) => bmi < b.max)!;
  const angle = Math.max(-90, Math.min(90, ((Math.min(40, Math.max(15, bmi)) - 15) / 25) * 180 - 90));
  return (
    <div className="fg-panel">
      <div className="fg-inputs">
        <Num label="Height" value={h} onChange={setH} min={120} max={220} unit="cm" />
        <Num label="Weight" value={w} onChange={setW} min={30} max={200} step={0.5} unit="kg" />
      </div>
      <div className="fg-out">
        <div className="fg-gauge" role="img" aria-label={`BMI ${bmi.toFixed(1)}, ${band.label}`}>
          <svg viewBox="0 0 200 110" aria-hidden>
            <path d="M15 100 A85 85 0 0 1 185 100" className="fg-arc" />
            <path d="M15 100 A85 85 0 0 1 185 100" className="fg-arc-hot" pathLength={1} style={{ strokeDasharray: `${(angle + 90) / 180} 1` }} />
            <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "100px 100px", transition: "transform .6s cubic-bezier(.2,1.4,.4,1)" }}>
              <path d="M100 100 L100 26" className="fg-needle" />
            </g>
            <circle cx="100" cy="100" r="7" className="fg-hub" />
          </svg>
          <p className="fg-big">
            <span>{bmi.toFixed(1)}</span>
            <small>{band.label}</small>
          </p>
        </div>
        <p className="fg-small">For many South Asian adults, health risk starts rising from a BMI of about 23. BMI doesn&apos;t see muscle: lifters often read high.</p>
      </div>
    </div>
  );
}

const GOALS = [
  { id: "maintain", label: "Stay fit", lo: 1.2, hi: 1.6 },
  { id: "muscle", label: "Build muscle", lo: 1.6, hi: 2.2 },
  { id: "cut", label: "Lose fat, keep muscle", lo: 1.8, hi: 2.4 },
];

function Protein() {
  const [w, setW] = useState(70);
  const [g, setG] = useState("muscle");
  const goal = GOALS.find((x) => x.id === g)!;
  const lo = Math.round(w * goal.lo);
  const hi = Math.round(w * goal.hi);
  return (
    <div className="fg-panel">
      <div className="fg-inputs">
        <Num label="Body weight" value={w} onChange={setW} min={35} max={180} unit="kg" />
        <div className="fg-field">
          <span className="fg-label">Goal</span>
          <div className="fg-seg" role="radiogroup" aria-label="Goal">
            {GOALS.map((x) => (
              <button key={x.id} type="button" role="radio" aria-checked={g === x.id} onClick={() => setG(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="fg-out">
        <p className="fg-big">
          <span>
            {lo}–{hi}
          </span>
          <small>grams of protein a day</small>
        </p>
        <div className="fg-meals" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ ["--d" as string]: `${i * 60}ms` }}>
              <b>{Math.round((lo + hi) / 2 / 4)}g</b>
              meal {i + 1}
            </span>
          ))}
        </div>
        <p className="fg-small">
          {goal.lo}–{goal.hi} g per kg of body weight, spread over about four meals. Ask your trainer for a diet plan that fits.
        </p>
      </div>
    </div>
  );
}

export default function Forge() {
  const [tab, setTab] = useState<Tab>("1rm");
  const tabs: { id: Tab; label: string; sub: string }[] = [
    { id: "1rm", label: "1-Rep Max", sub: "How strong are you?" },
    { id: "bmi", label: "BMI", sub: "Where do you start?" },
    { id: "protein", label: "Protein", sub: "How much to eat?" },
  ];
  return (
    <Section id="forge" className="forge" tone="stone">
      <div className="wrap">
        <SectionHead id="forge" title={forge.heading} sub={forge.sub} />
        <div className="fg reveal">
          <div className="fg-tabs" role="tablist" aria-label="Tools">
            {tabs.map((t) => (
              <button key={t.id} type="button" role="tab" id={`fg-tab-${t.id}`} aria-selected={tab === t.id} aria-controls="fg-panel" className="fg-tab" onClick={() => setTab(t.id)}>
                <strong>{t.label}</strong>
                <span>{t.sub}</span>
              </button>
            ))}
          </div>
          <div id="fg-panel" role="tabpanel" aria-labelledby={`fg-tab-${tab}`} className="fg-stage" key={tab}>
            {tab === "1rm" && <OneRm />}
            {tab === "bmi" && <Bmi />}
            {tab === "protein" && <Protein />}
          </div>
          <div className="fg-foot">
            <p>{forge.disclaimer}</p>
            <a href="#oath" className="btn btn-ghost btn-sm" onClick={() => setPrefill({ interest: "Personal training", goal: "Help me plan my training and diet" })}>
              Get a coach to plan it →
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
