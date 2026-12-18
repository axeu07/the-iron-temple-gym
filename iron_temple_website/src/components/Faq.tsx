"use client";
/** XIII · Questions at the gate. Single-open accordion with animated height (grid-rows trick, no JS measuring). */
import { useState } from "react";
import { faq, waLink } from "@/lib/content";
import { useBranch } from "@/lib/branch";
import Section, { SectionHead } from "./Section";
import Button, { WhatsAppIcon } from "./Button";
import { Tag } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const b = useBranch();
  return (
    <Section id="faq" className="faq">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <SectionHead id="faq" title={faq.heading} sub="Still unsure? Ask the temple directly." />
          <div className="reveal" style={{ ["--d" as string]: "360ms" }}>
            <Button href={waLink(b.whatsapp.value, `Hi The Iron Temple ${b.short}! I have a question:`)} external variant="ghost" icon={<WhatsAppIcon />}>
              Ask on WhatsApp
            </Button>
          </div>
        </div>
        <ul className="faq-list">
          {faq.items.map((it, i) => {
            const on = open === i;
            return (
              <li key={it.q} className={`faq-item reveal ${on ? "is-open" : ""}`} style={{ ["--d" as string]: `${i * 60}ms` }}>
                <h3>
                  <button type="button" className="faq-q" aria-expanded={on} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                    <span className="faq-num" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="faq-qt">{it.q}</span>
                    <span className="faq-x" aria-hidden />
                  </button>
                </h3>
                <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <p>
                      {it.a} {!it.confirmed && <Tag />}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
