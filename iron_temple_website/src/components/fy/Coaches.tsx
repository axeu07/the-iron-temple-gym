"use client";
/**
 * Option 3 · Coaches + reels. People from guardians.people (every name is TO CONFIRM; unnamed trainers say so),
 * and the gym's reels in portrait frames. Only one reel plays at a time: the one hovered / focused / tapped.
 */
import { useState } from "react";
import { branches, guardians } from "@/lib/content";
import { LoopVideo } from "@/components/Media";
import { Crest } from "@/components/Logo";
import { Head, InstaIcon, Tag } from "./ui";

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
const insta = (handle: string) => `https://www.instagram.com/${handle.replace(/^@/, "")}/`;

export default function Coaches() {
  const [playing, setPlaying] = useState(0);
  const [lead, ...rest] = guardians.people;
  return (
    <section id="coaches" className="section coaches" aria-labelledby="coaches-h">
      <div className="wrap">
        <Head n="09" kicker="Coaches" title={<span id="coaches-h">The people on the floor.</span>} lead={guardians.sub} />

        <div className="team">
          <article className="coach coach--lead card rv">
            <span className="avatar" aria-hidden>
              {initials(lead.name)}
            </span>
            <div>
              <h3>{lead.name}</h3>
              <p className="role">
                {lead.role} · {lead.handle}
              </p>
            </div>
            <ul className="creds">
              <li>Training reels filmed at The Iron Temple, below</li>
            </ul>
            {!lead.confirmed && <Tag>Name &amp; role to confirm</Tag>}
            {lead.handle && (
              <a className="btn btn--red btn--sm" href={insta(lead.handle)} target="_blank" rel="noopener noreferrer">
                <InstaIcon /> {lead.handle}
              </a>
            )}
          </article>
          <div className="team__grid">
            {rest.map((p, i) => (
              <article key={i} className="coach coach--tbc card rv">
                <span className="avatar avatar--crest" aria-hidden>
                  <Crest />
                </span>
                <h3>{p.name}</h3>
                <p className="role">{p.role}</p>
                <Tag>Profile coming</Tag>
              </article>
            ))}
            <a className="coach coach--more card rv" href={branches.dalanwala.instagram.url} target="_blank" rel="noopener noreferrer">
              <InstaIcon />
              <h3>More on Instagram</h3>
              <p className="role">{branches.dalanwala.instagram.handle}</p>
            </a>
          </div>
        </div>

        <ul className="reels" aria-label="Reels filmed at The Iron Temple">
          {guardians.reels.map((r, i) => (
            <li key={r.clip}>
            <button
              type="button"
              className={`reel rv ${playing === i ? "is-playing" : ""}`}
              style={{ ["--d" as string]: i }}
              aria-pressed={playing === i}
              aria-label={`Play reel: ${r.title}, by ${r.by}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setPlaying(i)}
              onFocus={() => setPlaying(i)}
              onClick={() => setPlaying(i)}
            >
              <LoopVideo id={r.clip} play={playing === i} />
              <span className="reel__cap">
                <b>{r.title}</b>
                <small>{r.by}</small>
              </span>
              <span className="reel__play" aria-hidden>
                <svg viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
            </li>
          ))}
        </ul>
        <p className="fineprint rv">{guardians.reelsNote}</p>
      </div>
    </section>
  );
}
