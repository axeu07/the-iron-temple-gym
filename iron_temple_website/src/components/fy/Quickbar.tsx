"use client";
/**
 * Option 3 · quick actions. Phones: a slim bar (Book · WhatsApp · Call) that sits above the design switch.
 * Larger screens: one WhatsApp button bottom-right, clear of the centred switch. Hidden near the top of the page.
 */
import { useEffect, useState } from "react";
import { waLink } from "@/lib/content";
import { useBranch } from "@/lib/branch";
import { WhatsAppIcon } from "@/components/Button";
import { JumpLink, PhoneIcon } from "./ui";

export default function Quickbar() {
  const b = useBranch();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const wa = waLink(b.whatsapp.value, `Hi The Iron Temple ${b.short}!`);
  return (
    <>
      <nav className={`qbar ${show ? "is-on" : ""}`} aria-label="Quick actions">
        <JumpLink href="#book" className="qbar__book">
          Free trial
        </JumpLink>
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${b.short}`}>
          <WhatsAppIcon /> <span>WhatsApp</span>
        </a>
        <a href={`tel:${b.phoneE164}`} aria-label={`Call ${b.short}`}>
          <PhoneIcon /> <span>Call</span>
        </a>
      </nav>
      <a className={`fab ${show ? "is-on" : ""}`} href={wa} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp The Iron Temple ${b.short}`}>
        <WhatsAppIcon />
      </a>
    </>
  );
}
