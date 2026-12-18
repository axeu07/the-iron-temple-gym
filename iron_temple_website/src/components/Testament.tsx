"use client";
/**
 * VIII · The Testament. Rating numbers count up, Google's review topics grow as bars (relative to the
 * most-mentioned topic), and real reviews rotate on a stone tablet (auto-advance every 7 s, paused on
 * hover/focus and under reduced motion; arrows + dots for manual control).
 */
import { useCallback, useEffect, useState } from "react";
import { testament, branches } from "@/lib/content";
import { useReducedMotion } from "@/lib/useReducedMotion";
import Section, { SectionHead } from "./Section";
import { Stars, Icon } from "./ui";

export default function Testament() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testament.reviews.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);
  const max = Math.max(...testament.topics.map((t) => t.count));

  useEffect(() => {
    if (reduced || paused) return;
    const t = setTimeout(() => go(1), 7000);
    return () => clearTimeout(t);
  }, [i, paused, reduced, go]);

  const r = testament.reviews[i];
  return (
    <Section id="testament" className="testament">
      <div className="wrap">
        <SectionHead id="testament" title={testament.heading} sub={testament.sub} />

        <ul className="ts-numbers">
          {testament.numbers.map((x, k) => (
            <li key={x.label} className="reveal" style={{ ["--d" as string]: `${k * 80}ms` }}>
              <span className="ts-num">
                <span data-count={x.value}>{x.value}</span>
                <span className="ts-suffix">{x.suffix}</span>
              </span>
              <span className="ts-label">{x.label}</span>
            </li>
          ))}
        </ul>

        <div className="ts-split">
          <div className="ts-topics reveal">
            <h3>What members mention most</h3>
            <ol>
              {testament.topics.map((t) => (
                <li key={t.label} style={{ ["--w" as string]: `${(t.count / max) * 100}%` }}>
                  <span className="ts-topic">{t.label}</span>
                  <span className="ts-bar" aria-hidden>
                    <span />
                  </span>
                  <span className="ts-count">{t.count}</span>
                </li>
              ))}
            </ol>
            <p className="ts-src">Google review topics, with the number of reviews that mention each.</p>
          </div>

          <figure className="ts-tablet reveal" style={{ ["--d" as string]: "120ms" }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            <span className="ts-quote" aria-hidden>
              “
            </span>
            <blockquote key={i} className="ts-text" aria-live="polite">
              <p>{r.text}</p>
            </blockquote>
            <figcaption className="ts-by">
              <span className="ts-avatar" aria-hidden>
                {r.name.charAt(0)}
              </span>
              <span>
                <strong>{r.name}</strong>
                <span className="ts-meta">
                  <Stars value={r.stars} /> Google · {r.when}
                </span>
              </span>
            </figcaption>
            <div className="ts-ctrl">
              <button type="button" onClick={() => go(-1)} aria-label="Previous review">
                ←
              </button>
              <div className="ts-dots">
                {testament.reviews.map((x, k) => (
                  <button key={x.name} type="button" aria-label={`Review ${k + 1} of ${n}`} aria-current={k === i} onClick={() => setI(k)}>
                    <span style={{ animationPlayState: paused || reduced ? "paused" : "running" }} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => go(1)} aria-label="Next review">
                →
              </button>
            </div>
          </figure>
        </div>

        <div className="ts-foot reveal">
          <p className="ts-google">“{testament.googleLine}” <span>· Google&apos;s summary of our reviews</span></p>
          <div className="ts-links">
            <a className="btn btn-ghost btn-sm" href={branches.dalanwala.mapsUrl} target="_blank" rel="noopener noreferrer">
              Read all {branches.dalanwala.rating.count} on Google <Icon name="arrow" />
            </a>
          </div>
          <p className="ts-src">{testament.source}</p>
        </div>
      </div>
    </Section>
  );
}
