/**
 * Hand-off from the path finder / plans / zones to the free-trial form (no backend: it only pre-fills).
 * Callers store an interest + goal; the form reads it on mount and listens for changes.
 */
export const PREFILL_EVENT = "iron:prefill";
const KEY = "iron-prefill";

export type Prefill = { interest?: string; goal?: string };

export function setPrefill(p: Prefill) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable: the event still carries it */
  }
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: p }));
}

export function getPrefill(): Prefill | null {
  try {
    const v = sessionStorage.getItem(KEY);
    return v ? (JSON.parse(v) as Prefill) : null;
  } catch {
    return null;
  }
}
