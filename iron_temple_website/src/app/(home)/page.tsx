import { site } from "@/lib/content";
import { Crest } from "@/components/Logo";

const options = [
  {
    key: "a",
    href: "/a/",
    label: "Option 1",
    name: "Forged in Iron",
    brief: "Dark, bold and high-energy. Iron textures, red light and a big hero with gym videos.",
    preview: "/previews/option-a.jpg",
  },
  {
    key: "b",
    href: "/b/",
    label: "Option 2",
    name: "Four Pillars",
    brief: "Big condensed type and animated rings that tell the story of strength, endurance, balance and community.",
    preview: "/previews/option-b.jpg",
  },
  {
    key: "c",
    href: "/c/",
    label: "Option 3",
    name: "Find Your Path",
    brief: "Light and interactive. Visitors pick a goal and the page builds their week, plan and free-trial pass.",
    preview: "/previews/option-c.jpg",
  },
] as const;

export default function ChooseDesign() {
  return (
    <main className="hm">
      <header className="hm-head">
        <span className="hm-brand">
          <Crest className="hm-crest" />
          <span className="hm-name">{site.name}</span>
        </span>
        <h1 className="hm-title">Here are three options for your demo website</h1>
        <p className="hm-sub">Open any option to explore it. You can switch between them at any time.</p>
      </header>

      <ul className="hm-cards" aria-label="Design options">
        {options.map((o) => (
          <li key={o.key}>
            <a href={o.href} className={`hm-card hm-card-${o.key}`}>
              <span className="hm-media" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export; screenshot of the option's homepage */}
                <img className="media-el" src={o.preview} alt="" width={1440} height={900} />
              </span>
              <span className="hm-body">
                <span className="hm-label">{o.label}</span>
                <span className="hm-card-name">{o.name}</span>
                <span className="hm-brief">{o.brief}</span>
                <span className="hm-cta">View {o.label}&nbsp;&nbsp;→</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
