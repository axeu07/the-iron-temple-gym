"use client";
/** Floating WhatsApp button on every page (bottom-right). Messages the visitor's chosen temple. */
import { waLink } from "@/lib/content";
import { useBranch } from "@/lib/branch";
import { WhatsAppIcon } from "./Button";

export default function FloatingWhatsApp() {
  const b = useBranch();
  const text = b.stage === "presale" ? "Hi! I'd like to know about the pre-sale at The Iron Temple, Sahastradhara Road." : "Hi Iron Temple! I have a question.";
  return (
    <a href={waLink(b.whatsapp.value, text)} target="_blank" rel="noopener noreferrer" className="fab-wa" aria-label={`Chat with The Iron Temple ${b.short} on WhatsApp (opens in a new tab)`}>
      <WhatsAppIcon className="fab-wa-icon" />
      <span className="fab-wa-label">{b.short}</span>
    </a>
  );
}
