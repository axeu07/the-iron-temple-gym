"use client";
/**
 * Option 3 · Open hours. IKIGAI's "quiet hours" heatmap needs crowd data we don't have, so this is the honest
 * version: a week × hour grid of when each temple is open (from branches[x].hours), with the current hour in IST
 * marked live, and a day planner that shows which booking windows that day can take.
 */
import { useState } from "react";
import { branchList, oath } from "@/lib/content";
import { setBranch, useBranch } from "@/lib/branch";
import { DAY_SHORT, hoursRows, to12h, toMinutes } from "@/lib/hours";
import { DAY_LONG, SLOT_WINDOWS, slotFits, WEEK } from "@/lib/fy/finder";
import { useIst } from "@/lib/fy/live";
import { Head, Status, Tag } from "./ui";

const HOURS = Array.from({ length: 17 }, (_, i) => i + 5); // 5 AM … 9 PM (each cell is one hour)
const hLabel = (h: number) => `${h % 12 === 0 ? 12 : h % 12}${h < 12 ? "a" : "p"}`;

export default function Hours() {
  const b = useBranch();
  const ist = useIst();
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked ?? ist?.day ?? 1;

  const isOpen = (dow: number, h: number) => {
    const x = b.hours[dow];
    return !!x && h * 60 >= toMinutes(x.open) && (h + 1) * 60 <= toMinutes(x.close);
  };
  const nowH = ist ? Math.floor(ist.mins / 60) : -1;
  const clock = ist ? `${DAY_LONG[ist.day]} ${to12h(`${Math.floor(ist.mins / 60)}:${String(ist.mins % 60).padStart(2, "0")}`)}` : "…";

  return (
    <section id="hours" className="section hours" aria-labelledby="hours-h" data-live>
      <div className="wrap">
        <Head n="05" kicker="Open hours" title={<span id="hours-h">When the doors are open.</span>} lead="Every hour of the week at each temple, with right now marked live in Dehradun time." />

        <div className="heat-wrap card rv">
          <div className="heat-top">
            <div className="tswitch tswitch--light" role="group" aria-label="Temple">
              {branchList.map((x) => (
                <button key={x.id} type="button" aria-pressed={b.id === x.id} onClick={() => setBranch(x.id)}>
                  {x.short}
                </button>
              ))}
            </div>
            <Status id={b.id} />
          </div>

          <div className="heat-scroll">
            <table className="heat">
              <caption className="sr-only">Opening hours at {b.short}, by day and hour</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Day</span>
                  </th>
                  {HOURS.map((h, i) => (
                    <th key={h} scope="col" className={`heat__h ${i % 2 ? "odd" : ""}`}>
                      {hLabel(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WEEK.map((dow, y) => {
                  const today = ist?.day === dow;
                  const h = b.hours[dow];
                  return (
                    <tr key={dow} className={today ? "is-today" : ""}>
                      <th scope="row" className={`heat__d ${today ? "sel" : ""}`}>
                        {DAY_SHORT[dow]}
                      </th>
                      {h ? (
                        HOURS.map((hr, x) => {
                          const open = isOpen(dow, hr);
                          const now = today && hr === nowH;
                          return (
                            <td key={hr} className={`heat__c ${open ? "is-open" : ""} ${now ? "now" : ""}`} style={{ ["--x" as string]: x, ["--y" as string]: y }}>
                              <span className="sr-only">
                                {hLabel(hr)} {open ? "open" : "closed"}
                                {now ? " (now)" : ""}
                              </span>
                            </td>
                          );
                        })
                      ) : (
                        <td colSpan={HOURS.length} className="heat__closed">
                          Closed
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="heat__foot">
            <p className="heat__now">
              Now in Dehradun: <b>{clock}</b>
            </p>
            <p className="heat__legend">
              <i className="lg-open" /> Open <i className="lg-closed" /> Closed
            </p>
          </div>
          <ul className="heat__rows">
            {hoursRows(b).map((r) => (
              <li key={r.days}>
                <b>{r.days}</b> {r.label}
              </li>
            ))}
            {!b.hoursConfirmed && (
              <li className="heat__note">
                <Tag>Hours to confirm</Tag> {b.hoursNote}
              </li>
            )}
          </ul>

          <div className="dayplan">
            <p className="k">Plan a visit</p>
            <div className="daypick" role="group" aria-label="Day">
              {WEEK.map((dow) => (
                <button key={dow} type="button" aria-pressed={day === dow} onClick={() => setPicked(dow)}>
                  {DAY_SHORT[dow]}
                  <small>{ist?.day === dow ? "Today" : b.hours[dow] ? "Open" : "Closed"}</small>
                </button>
              ))}
            </div>
            <ul className="classes">
              {oath.slots.map((s, k) => {
                const ok = slotFits(b, k, day);
                const [from, to] = SLOT_WINDOWS[k];
                const live = ok && ist?.day === day && ist.mins >= from * 60 && ist.mins < to * 60;
                return (
                  <li key={s} className={`crow ${ok ? "" : "is-off"}`}>
                    <span className="crow__t">{s.split(" (")[0]}</span>
                    <span className="crow__n">{s.match(/\((.*)\)/)?.[1]}</span>
                    <span className="crow__r">{live ? <span className="badge badge--live">Now</span> : <span className={`busy ${ok ? "b0" : "b2"}`}>{ok ? "Can visit" : "Closed"}</span>}</span>
                  </li>
                );
              })}
            </ul>
            <p className="dayplan__note">We don&apos;t publish how busy each hour is. Ask the desk for quieter times when you book.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
