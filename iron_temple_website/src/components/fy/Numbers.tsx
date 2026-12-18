"use client";
/**
 * Option 3 · "Your numbers": BMI (Asian cut-offs), BMR (Mifflin–St Jeor), daily burn, goal calories,
 * protein and water. Pure maths in lib/fy/body.ts; nothing leaves the page. "Take these to a trainer"
 * pre-fills the booking form with the numbers.
 */
import { useState, type CSSProperties } from "react";
import { forge } from "@/lib/content";
import { setPrefill } from "@/lib/booking";
import { ACTIVITY, AIMS, BMI_BANDS, fmt, numbers, type ActivityId, type Aim, type Sex } from "@/lib/fy/body";
import { Arrow, goTo, Head } from "./ui";

const RING = 113.1; // 2πr, r = 18

function Range({ label, unit, value, min, max, onChange }: { label: string; unit: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  const id = `fy-${label.toLowerCase()}`;
  return (
    <div className="range-field">
      <label className="k" htmlFor={id}>
        {label}
      </label>
      <output className="range__val" htmlFor={id}>
        {value} <small>{unit}</small>
      </output>
      <input id={id} type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ ["--p" as string]: `${((value - min) / (max - min)) * 100}%` } as CSSProperties} />
    </div>
  );
}

function Seg<T extends string>({ legend, name, value, options, onChange, wrap = false }: { legend: string; name: string; value: T; options: { id: T; label: string; note?: string }[]; onChange: (v: T) => void; wrap?: boolean }) {
  return (
    <fieldset className="seg-field">
      <legend className="k">{legend}</legend>
      <div className={`seg ${wrap ? "seg--wrap" : ""}`}>
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            <span>
              {o.label}
              {o.note && <small>{o.note}</small>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Numbers() {
  const [sex, setSex] = useState<Sex>("m");
  const [age, setAge] = useState(28);
  const [height, setHeight] = useState(172);
  const [weight, setWeight] = useState(74);
  const [activity, setActivity] = useState<ActivityId>("light");
  const [aim, setAim] = useState<Aim>("lose");
  const n = numbers({ sex, age, height, weight, activity, aim });

  const goalPct = Math.min(1, n.goal / (n.tdee * 1.25));
  const proteinPct = Math.min(1, n.protein / (2.2 * weight));
  const aimLabel = AIMS.find((a) => a.id === aim)?.label ?? "";

  const take = () => {
    setPrefill({ interest: "Diet plan", goal: `${aimLabel}. My numbers: ${weight} kg, ${height} cm, ${age} yrs · BMI ${n.bmi} · about ${fmt(n.goal)} kcal and ${n.protein} g protein a day` });
    goTo("book");
  };

  return (
    <section id="numbers" className="section numbers" aria-labelledby="numbers-h">
      <div className="wrap">
        <Head n="02" kicker="Your numbers" title={<span id="numbers-h">Know your numbers before day one.</span>} lead="Five sliders, six numbers. Bring them to your first session and a trainer will fine-tune them on the floor.">
          <p className="fineprint">{forge.disclaimer}</p>
        </Head>

        <div className="calc">
          <form className="calc__in card rv" onSubmit={(e) => e.preventDefault()} aria-label="Your details">
            <Seg legend="Sex" name="sex" value={sex} onChange={setSex} options={[{ id: "m", label: "Male" }, { id: "f", label: "Female" }]} />
            <Range label="Age" unit="yrs" value={age} min={16} max={70} onChange={setAge} />
            <Range label="Height" unit="cm" value={height} min={140} max={205} onChange={setHeight} />
            <Range label="Weight" unit="kg" value={weight} min={40} max={150} onChange={setWeight} />
            <Seg legend="How active are you?" name="act" value={activity} onChange={setActivity} wrap options={ACTIVITY.map((a) => ({ id: a.id, label: a.label, note: a.note }))} />
            <Seg legend="Your goal" name="aim" value={aim} onChange={setAim} options={AIMS} />
          </form>

          <div className="calc__out" aria-live="polite">
            <div className="tile tile--bmi card rv">
              <span className="k">BMI · Asian cut-offs</span>
              <div className="big">
                <b>{n.bmi}</b>
                <span className={`pill ${n.band.c}`}>{n.band.label}</span>
              </div>
              <div className="scale" aria-hidden>
                <span className="s1" style={{ ["--w" as string]: 6.5 }} />
                <span className="s2" style={{ ["--w" as string]: 4.5 }} />
                <span className="s3" style={{ ["--w" as string]: 2 }} />
                <span className="s4" style={{ ["--w" as string]: 15 }} />
                <i style={{ ["--m" as string]: `${n.marker}%` }} />
              </div>
              <div className="scale__legend" aria-hidden>
                {BMI_BANDS.map((b, i) => (
                  <span key={b.label}>{i === 0 ? "<18.5" : i === 1 ? "18.5–22.9" : i === 2 ? "23–24.9" : "25+"}</span>
                ))}
              </div>
            </div>

            <div className="tile card rv">
              <span className="k">At rest (BMR)</span>
              <div className="big">
                <b>{fmt(n.bmr)}</b>
                <small>kcal / day</small>
              </div>
              <p className="tile__note">What your body burns doing nothing.</p>
            </div>

            <div className="tile card rv">
              <span className="k">Daily burn</span>
              <div className="big">
                <b>{fmt(n.tdee)}</b>
                <small>kcal / day</small>
              </div>
              <p className="tile__note">With your activity level.</p>
            </div>

            <div className={`tile tile--goal card rv ${aim === "gain" ? "gain" : ""}`}>
              <span className="k">To {aimLabel.toLowerCase()}</span>
              <div className="big">
                <b>{fmt(n.goal)}</b>
                <small>kcal / day</small>
              </div>
              <div className="ring-row">
                <svg viewBox="0 0 44 44" className="ring" aria-hidden>
                  <circle className="ring__bg" cx="22" cy="22" r="18" />
                  <circle className="ring__fg" cx="22" cy="22" r="18" style={{ strokeDashoffset: RING * (1 - goalPct) }} />
                </svg>
                <p className="tile__note">{aim === "lose" ? "About 500 below your burn." : aim === "gain" ? "About 300 above your burn." : "Matches your burn."}</p>
              </div>
            </div>

            <div className="tile card rv">
              <span className="k">Protein</span>
              <div className="big">
                <b>{n.protein}</b>
                <small>g / day</small>
              </div>
              <div className="ring-row">
                <svg viewBox="0 0 44 44" className="ring ring--red" aria-hidden>
                  <circle className="ring__bg" cx="22" cy="22" r="18" />
                  <circle className="ring__fg" cx="22" cy="22" r="18" style={{ strokeDashoffset: RING * (1 - proteinPct) }} />
                </svg>
                <p className="tile__note">1.6 g per kg of body weight.</p>
              </div>
            </div>

            <div className="tile tile--water card rv">
              <span className="k">Water</span>
              <div className="big">
                <b>{n.water}</b>
                <small>litres / day</small>
              </div>
              <span className="glass" aria-hidden>
                <i style={{ ["--fill" as string]: `${Math.min(100, (n.water / 5) * 100)}%` }} />
              </span>
            </div>

            <button type="button" className="tile tile--cta card rv" onClick={take}>
              <span className="k">Next step</span>
              <b>Take these numbers to a trainer and get a diet plan that fits.</b>
              <span className="tile__go">
                Book with my numbers <Arrow />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
