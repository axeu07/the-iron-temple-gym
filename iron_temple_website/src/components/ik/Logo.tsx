/**
 * The Iron Temple crest (shared vector from @/components/Logo) with the wordmark set in the Option 2
 * display face. `.logo-mark svg` is what the nav spins on navigation, so the crest spins in place of the ensō.
 */
import { Crest } from "@/components/Logo";

export default function Logo({ className = "", sub = true }: { className?: string; sub?: boolean }) {
  return (
    <span className={`logo ${className}`} aria-label="The Iron Temple" role="img">
      <span className="logo-mark" aria-hidden>
        <Crest className="ik-crest" />
      </span>
      <span className="logo-text" aria-hidden>
        <span className="logo-word">IRON TEMPLE</span>
        {sub && <span className="logo-sub">Dehradun</span>}
      </span>
    </span>
  );
}
