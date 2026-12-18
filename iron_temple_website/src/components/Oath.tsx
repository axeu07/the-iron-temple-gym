"use client";
/**
 * XII · The Oath. Free-trial request → WhatsApp (no backend).
 *  - temple choice is the page-wide temple (changing it here changes it everywhere)
 *  - "Day" offers the next 8 days in IST and disables days the chosen temple is closed
 *  - "Time" offers only slots that fall inside that day's hours
 *  - goal / interest arrive pre-filled from the path finder, zones and plans (lib/booking.ts)
 *  - a live "Temple Pass" mirrors the form and gets stamped on submit
 */
import { useEffect, useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { oath, branchList, waLink } from "@/lib/content";
import { setBranch, useBranch } from "@/lib/branch";
import { getPrefill, PREFILL_EVENT, type Prefill } from "@/lib/booking";
import { DAY_SHORT, istNow, toMinutes } from "@/lib/hours";
import Section, { SectionHead } from "./Section";
import Button, { WhatsAppIcon } from "./Button";
import { Crest } from "./Logo";
import { Tag } from "./ui";

// slot windows (24 h) matching oath.slots
const SLOT_WINDOWS: [number, number][] = [
  [5, 8],
  [8, 11],
  [12, 16],
  [17, 20],
  [20, 22],
];
const noop = () => () => {};
const istDateKey = () => {
  const d = istNow().date;
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Oath() {
  const b = useBranch();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<string>(oath.interests[0]);
  const [goal, setGoal] = useState("");
  const [dayKey, setDayKey] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  // next 8 days in IST. Today's IST date is read on the client only, so SSR doesn't freeze a date.
  const todayIst = useSyncExternalStore(noop, istDateKey, () => "");
  const days = useMemo(() => {
    if (!todayIst) return [];
    const [y, m, dd] = todayIst.split("-").map(Number);
    return Array.from({ length: 8 }, (_, i) => {
      const d = new Date(y, m, dd + i);
      return { key: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : DAY_SHORT[d.getDay()], sub: `${d.getDate()} ${MONTHS[d.getMonth()]}`, dow: d.getDay() };
    });
  }, [todayIst]);

  // prefill from other sections
  useEffect(() => {
    const apply = (p: Prefill | null) => {
      if (!p) return;
      if (p.interest) setInterest(p.interest);
      if (p.goal) setGoal(p.goal);
    };
    apply(getPrefill());
    const on = (e: Event) => apply((e as CustomEvent<Prefill>).detail);
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
  }, []);

  // a picked day/slot the chosen temple can't serve is simply ignored (derived, not reset in an effect)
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

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (name.trim().length < 2) return setError("Please add your name.");
    if (!/^[6-9]\d{9}$/.test(digits)) return setError("Please add a valid 10-digit mobile number.");
    setError("");
    const msg = [
      `Hi The Iron Temple ${b.short}! I'd like to book: ${interest}.`,
      `Name: ${name.trim()}`,
      `Phone: +91 ${digits}`,
      day ? `Day: ${day.label} (${day.sub})` : "",
      slotValid ? `Time: ${slotValid}` : "",
      goal.trim() ? `Goal: ${goal.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    setSent(true);
    window.open(waLink(b.whatsapp.value, msg), "_blank", "noopener,noreferrer");
  };

  return (
    <Section id="oath" className="oath" tone="stone">
      <div className="wrap">
        <SectionHead id="oath" title={oath.heading} sub={oath.sub}>
          {!oath.trialConfirmed && (
            <p className="reveal oath-tag" style={{ ["--d" as string]: "320ms" }}>
              <Tag>Free-trial policy to confirm</Tag>
            </p>
          )}
        </SectionHead>

        <div className="oath-grid">
          <form className="oath-form reveal" onSubmit={submit} noValidate>
            <fieldset className="of-temple">
              <legend>Temple</legend>
              <div className="of-temples">
                {branchList.map((x) => (
                  <label key={x.id} className="of-temple-opt" data-stage={x.stage}>
                    <input type="radio" name="temple" value={x.id} checked={b.id === x.id} onChange={() => setBranch(x.id)} />
                    <span>
                      <strong>{x.short}</strong>
                      <small>{x.stageLabel}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="of-row">
              <label className="of-field">
                <span>Your name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
              </label>
              <label className="of-field">
                <span>Mobile number</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="98xxxxxxxx" required />
              </label>
            </div>

            <label className="of-field">
              <span>I&apos;m interested in</span>
              <select value={interest} onChange={(e) => setInterest(e.target.value)}>
                {oath.interests.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>

            <fieldset className="of-days">
              <legend>Day</legend>
              <div className="of-chips">
                {days.map((d) => {
                  const closed = !b.hours[d.dow];
                  return (
                    <button key={d.key} type="button" className="of-chip" aria-pressed={day?.key === d.key} disabled={closed} onClick={() => setDayKey(d.key)} title={closed ? "Closed" : undefined}>
                      <strong>{d.label}</strong>
                      <small>{closed ? "Closed" : d.sub}</small>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="of-slots">
              <legend>Time {!day && <small>(pick a day first)</small>}</legend>
              <div className="of-chips">
                {oath.slots.map((s, k) => (
                  <button key={s} type="button" className="of-chip of-chip-wide" aria-pressed={slotValid === s} disabled={!day || !slotOk[k]} onClick={() => setSlot(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="of-field">
              <span>Your goal (optional)</span>
              <textarea value={goal} onChange={(e) => setGoal(e.target.value)} rows={2} placeholder="e.g. lose 8 kg, first time in a gym, get stronger" />
            </label>

            {error && (
              <p className="of-error" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" icon={<WhatsAppIcon />} className="of-submit">
              Send on WhatsApp
            </Button>
            <p className="of-small">Opens WhatsApp with your details for {b.phoneDisplay}. Nothing is stored on this site.</p>
          </form>

          {/* live pass */}
          <div className={`pass reveal ${sent ? "is-stamped" : ""}`} style={{ ["--d" as string]: "140ms" }} aria-live="polite">
            <div className="pass-top">
              <Crest className="pass-crest" />
              <div>
                <p className="pass-kicker">Temple pass</p>
                <p className="pass-temple">{b.short}</p>
              </div>
            </div>
            <dl className="pass-rows">
              <div>
                <dt>Name</dt>
                <dd>{name || "—"}</dd>
              </div>
              <div>
                <dt>For</dt>
                <dd>{interest}</dd>
              </div>
              <div>
                <dt>Day</dt>
                <dd>{day ? `${day.label}, ${day.sub}` : "—"}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{slotValid || "—"}</dd>
              </div>
            </dl>
            <p className="pass-oath">“{oath.pledge}”</p>
            <span className="pass-stamp" aria-hidden>
              Sworn in
            </span>
            <span className="pass-perf" aria-hidden />
          </div>
        </div>
      </div>
    </Section>
  );
}
