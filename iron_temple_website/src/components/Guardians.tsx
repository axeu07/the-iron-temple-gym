"use client";
/**
 * VII · The Guardians. Trainer cards (names TO CONFIRM except the one tagged on Instagram) and a wall of
 * real reels filmed at the gym. On desktop a reel plays while hovered/focused (others hold their poster);
 * on touch screens each reel plays while it is on screen. Every reel row drifts at its own speed.
 */
import { useState } from "react";
import { guardians, branches } from "@/lib/content";
import Section, { SectionHead } from "./Section";
import { LoopVideo, InkPlaceholder } from "./Media";
import { useFinePointer } from "@/lib/useReducedMotion";
import { Confirm, Icon, Tag } from "./ui";

export default function Guardians() {
  const fine = useFinePointer();
  const [hot, setHot] = useState<string | null>(null);

  return (
    <Section id="guardians" className="guardians">
      <div className="wrap">
        <SectionHead id="guardians" title={guardians.heading} sub={guardians.sub} />

        <ul className="gd-people">
          {guardians.people.map((p, i) => (
            <li key={i} className="gd-card reveal" style={{ ["--d" as string]: `${i * 90}ms` }} data-tilt>
              <div className="gd-portrait">
                {p.reel ? <LoopVideo id={p.reel} /> : <InkPlaceholder label={`${p.name} portrait`} tag="PHOTO COMING" />}
                <span className="gd-shield" aria-hidden>
                  <Icon name="shield" />
                </span>
              </div>
              <div className="gd-info">
                <h3>{p.name}</h3>
                <p>
                  {p.role} {p.handle && <span className="gd-handle">{p.handle}</span>}
                </p>
                <Confirm confirmed={p.confirmed} />
              </div>
            </li>
          ))}
        </ul>

        <div className="gd-reels-head reveal">
          <h3>On the floor this month</h3>
          <a href={branches.dalanwala.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
            <Icon name="insta" /> More on Instagram
          </a>
        </div>
        <ul className="gd-reels" onMouseLeave={() => setHot(null)}>
          {guardians.reels.map((r, i) => (
            <li
              key={r.clip}
              className={`gd-reel reveal ${hot === r.clip ? "is-hot" : ""}`}
              style={{ ["--d" as string]: `${i * 70}ms` }}
              onMouseEnter={() => setHot(r.clip)}
              onFocus={() => setHot(r.clip)}
              tabIndex={0}
              data-cursor="Play"
            >
              <LoopVideo id={r.clip} play={!fine || hot === r.clip} />
              <div className="gd-reel-cap">
                <span className="gd-reel-play" aria-hidden>
                  <Icon name="play" />
                </span>
                <strong>{r.title}</strong>
                <span>{r.by}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="gd-note">
          <Tag>TO CONFIRM</Tag> {guardians.reelsNote}
        </p>
      </div>
    </Section>
  );
}
