"use client";
/** Floating WhatsApp button on every page (bottom-right), to the chosen temple. */
import { useBranch } from "@/lib/branch";
import { waLink } from "@/lib/ik/content";
import { WhatsAppIcon } from "./Button";

export default function FloatingWhatsApp() {
  const b = useBranch();
  return (
    <a href={waLink("Hi Iron Temple! I have a question.", b)} target="_blank" rel="noopener noreferrer" className="fab-wa" aria-label={`Chat with The Iron Temple ${b.short} on WhatsApp (opens in a new tab)`}>
      <WhatsAppIcon className="fab-wa-icon" />
      <span className="fab-wa-label">WhatsApp</span>
    </a>
  );
}
