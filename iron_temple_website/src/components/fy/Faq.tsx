"use client";
/**
 * Option 3 · FAQ with search-as-you-type: questions and answers filter live, matches are highlighted, and an
 * empty search offers to ask the question on WhatsApp instead.
 */
import { Fragment, useState } from "react";
import { faq, waLink } from "@/lib/content";
import { useBranch } from "@/lib/branch";
import { WhatsAppIcon } from "@/components/Button";
import { Head, Tag } from "./ui";

const norm = (s: string) => s.toLowerCase().normalize("NFKD");

function Mark({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const esc = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${esc})`, "ig"));
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

export default function Faq() {
  const b = useBranch();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const query = q.trim();
  const hits = faq.items.map((x, i) => ({ ...x, i })).filter((x) => !query || norm(`${x.q} ${x.a}`).includes(norm(query)));

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-h">
      <div className="wrap faq__grid">
        <Head n="10" kicker="Questions" title={<span id="faq-h">{faq.heading}</span>} lead="Type a word, like “timings”, “diet” or “parking”." />

        <div className="faq__box rv">
          <label className="search">
            <svg viewBox="0 0 24 24" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="sr-only">Search the questions</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions" autoComplete="off" />
            <span className="search__count" aria-live="polite">
              {hits.length} of {faq.items.length}
            </span>
          </label>

          <ul className="faq__list">
            {hits.map((x) => {
              const isOpen = query ? true : open === x.i;
              return (
                <li key={x.q} className="qa">
                  <button type="button" className="qa__q" aria-expanded={isOpen} aria-controls={`qa-${x.i}`} id={`qq-${x.i}`} onClick={() => setOpen(open === x.i ? null : x.i)}>
                    <span>
                      <Mark text={x.q} q={query} />
                    </span>
                    <i aria-hidden />
                  </button>
                  <div className="qa__a" id={`qa-${x.i}`} role="region" aria-labelledby={`qq-${x.i}`}>
                    <div>
                      <p>
                        <Mark text={x.a} q={query} /> {!x.confirmed && <Tag />}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {!hits.length && (
            <div className="faq__empty card">
              <p>
                No answer for “{query}” yet. Ask {b.short} directly and we&apos;ll reply on WhatsApp.
              </p>
              <a className="btn btn--red btn--sm" href={waLink(b.whatsapp.value, `Hi The Iron Temple ${b.short}! A question: ${query}`)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Ask on WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
