"use client";
/**
 * Option 3 · Book a free trial → WhatsApp (no backend; nothing is stored). Same rules as Option 1's form:
 *  - the temple radio is the page-wide temple (setBranch)
 *  - the next 8 days in IST; days the temple is closed are disabled
 *  - time windows only where they overlap that day's hours
 *  - name ≥ 2 characters, Indian mobile /^[6-9]\d{9}$/ after stripping a leading 91
 *  - goal / interest arrive pre-filled from the path finder, numbers, programs (lib/booking.ts)
 * A ticket beside the form fills in live as you type and prints when sent.
 */
import { useEffect, useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { branchList, oath, waLink } from "@/lib/content";
import { setBranch, useBranch } from "@/lib/branch";
import { getPrefill, PREFILL_EVENT, type Prefill } from "@/lib/booking";
import { DAY_SHORT, istNow, toMinutes } from "@/lib/hours";
import { WhatsAppIcon } from "@/components/Button";
import { Crest } from "@/components/Logo";
import { SLOT_WINDOWS } from "@/lib/fy/finder";
import { Head, Tag } from "./ui";

const noop = () => () => {};
const istDateKey = () => {
  const d = istNow().date;
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Book() {
  const b = useBranch();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<string>(oath.interests[0]);
  const [goal, setGoalText] = useState("");
  const [dayKey, setDayKey] = useState("");
  const [slot, setSlot] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(0);
  const [flash, setFlash] = useState(0);

  const todayIst = useSyncExternalStore(noop, istDateKey, () => "");
  const days = useMemo(() => {
    if (!todayIst) return [];
    const [y, m, dd] = todayIst.split("-").map(Number);
    return Array.from({ length: 8 }, (_, i) => {
      const d = new Date(y, m, dd + i);
      return { key: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, label: i === 0 ? "Today" : i === 1 ? "Tmrw" : DAY_SHORT[d.getDay()], long: i === 0 ? "Today" : i === 1 ? "Tomorrow" : DAY_SHORT[d.getDay()], date: d.getDate(), sub: `${d.getDate()} ${MONTHS[d.getMonth()]}`, dow: d.getDay() };
    });
  }, [todayIst]);

  // pre-fill from the finder, numbers and programs
  useEffect(() => {
    const apply = (p: Prefill | null, fromEvent = false) => {
      if (!p) return;
      if (p.interest) setInterest(p.interest);
      if (p.goal) setGoalText(p.goal);
      if (fromEvent) setFlash((n) => n + 1);
    };
    apply(getPrefill());
    const on = (e: Event) => apply((e as CustomEvent<Prefill>).detail, true);
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
  }, []);

  // a day/slot the chosen temple can't serve is ignored (derived)
  const day = days.find((d) => d.key === dayKey && b.hours[d.dow]);
  const hours = day ? b.hours[day.dow] : null;
  const slotOk = useMemo(
    () =>
      oath.slots.map((_, k) => {
        if (!hours) return false;
        const [s, e] = SLOT_WINDOWS[k];
        return s * 60 < toMinutes(hours.close) && e * 60 > toMinutes(hours.open);
      }),
    [hours],
  );
  const slotIdx = oath.slots.indexOf(slot as (typeof oath.slots)[number]);
  const slotValid = slotIdx >= 0 && slotOk[slotIdx] ? slot : "";
  const digits = phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Please add your name.");
    if (!/^[6-9]\d{9}$/.test(digits)) return setError("Please add a valid 10-digit mobile number.");
    setError("");
    const msg = [
      `Hi The Iron Temple ${b.short}! I'd like to book: ${interest}.`,
      `Name: ${name.trim()}`,
      `Phone: +91 ${digits}`,
      day ? `Day: ${day.long} (${day.sub})` : "",
      slotValid ? `Time: ${slotValid}` : "",
      goal.trim() ? `Goal: ${goal.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    setSent((n) => n + 1);
    window.open(waLink(b.whatsapp.value, msg), "_blank", "noopener,noreferrer");
  };

  const step1 = !!day;
  const step2 = !!slotValid;
  const step3 = name.trim().length >= 2 && /^[6-9]\d{9}$/.test(digits);

  return (
    <section id="book" className="section book" aria-labelledby="book-h">
      <div className="wrap">
        <Head n="11" kicker="Free trial" title={<span id="book-h">Book your first session.</span>} lead={oath.sub}>
          {!oath.trialConfirmed && <Tag>Free-trial policy to confirm</Tag>}
        </Head>

        <div className="book__grid">
          <form key={flash} className={`booker card rv ${flash ? "flash" : ""}`} onSubmit={submit} noValidate>
            <div className="bform">
              <div role="group" aria-labelledby="bs1" className={`bstep ${step1 ? "done" : ""}`}>
                <span className="bstep__n" aria-hidden>
                  <b>1</b>
                  <i>✓</i>
                </span>
                <div className="bstep__body">
                  <p id="bs1" className="k">Temple &amp; day</p>
                  <div className="seg seg--temple" role="radiogroup" aria-label="Temple">
                    {branchList.map((x) => (
                      <label key={x.id}>
                        <input type="radio" name="temple" value={x.id} checked={b.id === x.id} onChange={() => setBranch(x.id)} />
                        <span>
                          {x.short}
                          <small>{x.stageLabel}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                  <div className="days" role="group" aria-label="Day">
                    {days.map((d) => {
                      const closed = !b.hours[d.dow];
                      return (
                        <button key={d.key} type="button" className="dchip" aria-pressed={day?.key === d.key} disabled={closed} onClick={() => setDayKey(d.key)} aria-label={`${d.long}, ${d.sub}${closed ? ", closed" : ""}`}>
                          <small>{d.label}</small>
                          <b>{d.date}</b>
                          <em>{closed ? "Closed" : MONTHS[Number(d.key.split("-")[1]) - 1]}</em>
                        </button>
                      );
                    })}
                    {!days.length && <span className="fineprint">Loading dates…</span>}
                  </div>
                </div>
              </div>

              <div role="group" aria-labelledby="bs2" className={`bstep ${step2 ? "done" : ""}`}>
                <span className="bstep__n" aria-hidden>
                  <b>2</b>
                  <i>✓</i>
                </span>
                <div className="bstep__body">
                  <p id="bs2" className="k">Time {!day && <small>(pick a day first)</small>}</p>
                  <div className="slots" role="group" aria-label="Time">
                    {oath.slots.map((s, k) => (
                      <button key={s} type="button" className="tslot" aria-pressed={slotValid === s} disabled={!day || !slotOk[k]} onClick={() => setSlot(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                  {!b.hoursConfirmed && <p className="fineprint">{b.hoursNote}</p>}
                </div>
              </div>

              <div role="group" aria-labelledby="bs3" className={`bstep ${step3 ? "done" : ""}`}>
                <span className="bstep__n" aria-hidden>
                  <b>3</b>
                  <i>✓</i>
                </span>
                <div className="bstep__body">
                  <p id="bs3" className="k">You</p>
                  <div className="frow">
                    <label className="field">
                      <span>Your name</span>
                      <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
                    </label>
                    <label className="field">
                      <span>Mobile number</span>
                      <span className="phone">
                        <span aria-hidden>+91</span>
                        <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel-national" placeholder="98xxxxxxxx" required aria-describedby="phone-hint" />
                      </span>
                    </label>
                  </div>
                  <label className="field">
                    <span>I&apos;m interested in</span>
                    <select value={interest} onChange={(e) => setInterest(e.target.value)}>
                      {oath.interests.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>Your goal (optional)</span>
                    <textarea value={goal} onChange={(e) => setGoalText(e.target.value)} rows={2} placeholder="e.g. lose 8 kg, first time in a gym, get stronger" />
                  </label>
                  <p id="phone-hint" className="sr-only">
                    10-digit Indian mobile number
                  </p>
                </div>
              </div>

              {error && (
                <p className="ferror" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="btn btn--red btn--lg btn--block">
                <WhatsAppIcon /> Send on WhatsApp
              </button>
              <p className="fineprint">
                Opens WhatsApp with your details for {b.phoneDisplay}. Nothing is stored on this site.
                {!b.whatsapp.confirmed && " This temple's WhatsApp number is still to be confirmed; you can also call."}
              </p>
            </div>
          </form>

          <div className="ticket-col rv">
            <div className="tk-slot" aria-hidden />
            <div key={sent} className={`tk ${sent ? "is-sent" : ""}`} aria-live="polite" aria-label="Your trial ticket">
              <div className="tk__top">
                <Crest className="tk__crest" />
                <div>
                  <p className="k">Trial ticket</p>
                  <p className="tk__temple">{b.short}</p>
                </div>
              </div>
              <dl className="tk__rows">
                <div>
                  <dt>Name</dt>
                  <dd>{name.trim() || "—"}</dd>
                </div>
                <div>
                  <dt>Mobile</dt>
                  <dd>{digits ? `+91 ${digits}` : "—"}</dd>
                </div>
                <div>
                  <dt>For</dt>
                  <dd>{interest}</dd>
                </div>
                <div>
                  <dt>Day</dt>
                  <dd>{day ? `${day.long}, ${day.sub}` : "—"}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{slotValid || "—"}</dd>
                </div>
                {goal.trim() && (
                  <div className="tk__goal">
                    <dt>Goal</dt>
                    <dd>{goal.trim()}</dd>
                  </div>
                )}
              </dl>
              <div className="tk__perf" aria-hidden />
              <p className="tk__pledge">“{oath.pledge}”</p>
              <span className="tk__stamp" aria-hidden>
                Sent
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
