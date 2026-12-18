"use client";
/**
 * Option 3 · Plans calculator. Only offering.plans for the chosen temple, prices exactly as listed (all marked
 * TO CONFIRM; they come from a past offer). Any plan without a public price reads "Ask for today's rate" and no
 * total is made up: the WhatsApp message asks for the rate instead.
 */
import { useState } from "react";
import { offering, waLink } from "@/lib/content";
import { useBranch } from "@/lib/branch";
import { plansAt } from "@/lib/fy/finder";
import { WhatsAppIcon } from "@/components/Button";
import { Head, JumpLink, Tag } from "./ui";

const rupees = (s: string) => Number(s.replace(/[^\d]/g, ""));
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function Plans() {
  const b = useBranch();
  const all = plansAt(b.id);
  const base = all.filter((p) => p.id !== "joining" && p.id !== "pt");
  const joining = all.find((p) => p.id === "joining");
  const pt = all.find((p) => p.id === "pt");

  const [pickedId, setPickedId] = useState<string>("");
  const [addJoin, setAddJoin] = useState(true);
  const [addPt, setAddPt] = useState(false);
  // a plan from the other temple is simply not shown; fall back to this temple's featured plan (derived)
  const plan = base.find((p) => p.id === pickedId) ?? base.find((p) => p.featured) ?? base[0];

  const lines = [plan, addJoin ? joining : undefined, addPt ? pt : undefined].filter((p): p is NonNullable<typeof p> => !!p);
  const allPriced = lines.every((p) => p.price);
  const total = allPriced ? lines.reduce((s, p) => s + rupees(p.price!), 0) : null;
  const months = plan.id === "q" ? 4 : null;
  const max = Math.max(...lines.map((p) => (p.price ? rupees(p.price) : 0)), 1);

  const msg = `Hi The Iron Temple ${b.short}! I'd like today's rate for: ${lines.map((p) => p.name).join(" + ")}.`;

  return (
    <section id="plans" className="section plans" aria-labelledby="plans-h">
      <div className="wrap">
        <Head n="06" kicker={`Plans at ${b.short}`} title={<span id="plans-h">What it costs, honestly.</span>} lead={offering.sub}>
          <Tag>Prices from a past offer · to confirm</Tag>
        </Head>

        <div className="pc">
          <div className="pc__in card rv">
            <fieldset className="seg-field">
              <legend className="k">Plan</legend>
              <div className="seg seg--big">
                {base.map((p) => (
                  <label key={p.id}>
                    <input type="radio" name="plan" value={p.id} checked={plan.id === p.id} onChange={() => setPickedId(p.id)} />
                    <span>
                      {p.featured && <em className="pop-dot">{b.stage === "presale" ? "Pre-sale" : "Offer"}</em>}
                      <b>{p.name}</b>
                      <small>{p.price ?? "Ask"}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <p className="pc__plannote">{plan.note}</p>

            <p className="k pc__k2">Add on</p>
            <div className="toggles">
              {joining && (
                <label className="toggle">
                  <input type="checkbox" checked={addJoin} onChange={(e) => setAddJoin(e.target.checked)} />
                  <span className="toggle__ui" aria-hidden />
                  <span className="toggle__txt">
                    <b>
                      {joining.name} · {joining.price}
                      {joining.was && <s> {joining.was}</s>}
                    </b>
                    <small>{joining.note}</small>
                  </span>
                </label>
              )}
              {pt && (
                <label className="toggle">
                  <input type="checkbox" checked={addPt} onChange={(e) => setAddPt(e.target.checked)} />
                  <span className="toggle__ui" aria-hidden />
                  <span className="toggle__txt">
                    <b>{pt.name}</b>
                    <small>{pt.note}</small>
                  </span>
                </label>
              )}
            </div>

            <p className="k pc__k2">
              Every plan includes {!offering.includesConfirmed && <Tag />}
            </p>
            <ul className="ticks">
              {offering.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="pc__out rv" aria-live="polite">
            <div className="pc__top">
              <span className="k">You&apos;d pay</span>
              <Tag>To confirm</Tag>
            </div>
            <div className="pc__total">
              {total !== null ? (
                <>
                  <b>{inr(total)}</b>
                  <span>{lines.length > 1 ? "to start" : plan.per}</span>
                </>
              ) : (
                <>
                  <b className="is-ask">Ask for today&apos;s rate</b>
                  <span>{plan.per}</span>
                </>
              )}
            </div>
            {total !== null && months && plan.price && (
              <p className="pc__pt">
                {plan.name} works out to about {inr(Math.round(rupees(plan.price) / months))} a month over {months} months.
              </p>
            )}
            <div className="pc__bars">
              {lines.map((p, k) => (
                <div key={p.id} className={`pbar ${p.id === plan.id ? "on" : ""}`} style={{ ["--k" as string]: k }}>
                  <span>{p.name}</span>
                  <span className="pbar__track">
                    <i className="pbar__fill" style={{ ["--w" as string]: p.price ? `${(rupees(p.price) / max) * 100}%` : "0%" }} />
                  </span>
                  <span className="pbar__v">{p.price ?? "Ask"}</span>
                </div>
              ))}
            </div>
            <div className="pc__ctas">
              <a className="btn btn--red" href={waLink(b.whatsapp.value, msg)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Confirm on WhatsApp
              </a>
              <JumpLink href="#book" className="btn btn--line-dark">
                Book a free trial first
              </JumpLink>
            </div>
            <p className="pc__note">
              We confirm your price on WhatsApp before you pay. Nothing here is a bill.
              {!b.whatsapp.confirmed && ` WhatsApp for ${b.short} to confirm; you can also call ${b.phoneDisplay}.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
