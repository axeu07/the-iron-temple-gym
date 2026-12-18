/**
 * Design selector shared by Option A (/) and Option B (/b/). Self-styled (inline) so neither
 * design's stylesheet has to know about it. Plain <a> links: the two designs use separate root
 * layouts, so moving between them is a full page load anyway.
 */
const wrap: React.CSSProperties = {
  position: "fixed",
  left: "50%",
  bottom: 14,
  transform: "translateX(-50%)",
  whiteSpace: "nowrap",
  zIndex: 90,
  display: "inline-flex",
  alignItems: "center",
  gap: 2,
  padding: 3,
  borderRadius: 999,
  background: "rgb(12 11 10 / 0.78)",
  border: "1px solid rgb(239 230 214 / 0.16)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  font: "600 11px/1 system-ui, sans-serif",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  boxShadow: "0 8px 24px rgb(0 0 0 / 0.35)",
};
const item = (active: boolean): React.CSSProperties => ({
  display: "inline-block",
  whiteSpace: "nowrap",
  padding: "8px 12px",
  borderRadius: 999,
  textDecoration: "none",
  color: active ? "#0c0b0a" : "rgb(239 230 214 / 0.78)",
  background: active ? "#c9a273" : "transparent",
});

export type DesignId = "a" | "b" | "c";
/** The three design options, in order. URLs stay /a/ /b/ /c/; labels are numbered. */
export const designs: { id: DesignId; href: string; label: string }[] = [
  { id: "a", href: "/a/", label: "Option 1" },
  { id: "b", href: "/b/", label: "Option 2" },
  { id: "c", href: "/c/", label: "Option 3" },
];

export default function DesignSwitch({ current }: { current: DesignId }) {
  return (
    <nav aria-label="Design options" style={wrap} data-design-switch="">
      {/* each design is its own root layout: a full page load is required, so a plain <a> is correct */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" style={item(false)} aria-label="All design options" title="All design options">
        ⌂
      </a>
      {designs.map((d) => (
        <a key={d.id} href={d.href} style={item(current === d.id)} aria-current={current === d.id ? "page" : undefined}>
          {d.label}
        </a>
      ))}
    </nav>
  );
}
