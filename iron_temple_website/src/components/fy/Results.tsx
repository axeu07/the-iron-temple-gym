"use client";
/**
 * Option 3 · Reviews. Real numbers and quotes from testament: the ratings, what Google reviewers mention most
 * (with counts, drawn as bars), and four reviews quoted as published.
 */
import { branches, testament } from "@/lib/content";
import { Head, Stars } from "./ui";

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export default function Results() {
  const d = branches.dalanwala;
  const s = branches.sahastradhara;
  const top = testament.topics[0].count;
  return (
    <section id="results" className="section results" aria-labelledby="results-h">
      <div className="wrap">
        <Head n="07" kicker="Reviews" title={<span id="results-h">Written by members.</span>} lead={testament.sub} />

        <div className="res-grid">
          <div className="res-chart card rv" data-live>
            <p className="k">What reviews mention most</p>
            <ul className="dchart">
              {testament.topics.map((t, k) => (
                <li key={t.label} className="drow" style={{ ["--k" as string]: k }}>
                  <span className="drow__lab">
                    <b>{t.label}</b>
                    <span>{t.count}</span>
                  </span>
                  <span className="drow__track" aria-hidden>
                    <i className="drow__bar" style={{ ["--w" as string]: `${Math.max(2, (t.count / top) * 100)}%` }} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="fineprint">Google&apos;s review topics for {d.short}, with the number of reviews that mention each.</p>
          </div>

          <div className="res-ratings">
            <div className="rating card rv">
              <span className="k">Google · {d.short}</span>
              <div className="rating__score">
                <b>{d.rating.value}</b>
                <span>/ 5 · {d.rating.count} reviews</span>
              </div>
              <Stars value={d.rating.value} />
              <a href={d.mapsUrl} target="_blank" rel="noopener noreferrer">
                Read them on Google
              </a>
            </div>
            <div className="rating card rv">
              <span className="k">Justdial</span>
              <div className="rating__score">
                <b>{testament.numbers[2].value}</b>
                <span>/ 5</span>
              </div>
              <Stars value={Number(testament.numbers[2].value)} />
            </div>
            <div className="rating card rv">
              <span className="k">Google · {s.short}</span>
              <div className="rating__score">
                <b>{s.rating.value.toFixed(1)}</b>
                <span>/ 5 · {s.rating.count} review</span>
              </div>
              <Stars value={s.rating.value} />
              <small className="fineprint">New temple, early days.</small>
            </div>
            <blockquote className="rating rating--quote card rv">
              <q>{testament.googleLine}</q>
              <small className="k">Google review highlight</small>
            </blockquote>
          </div>
        </div>

        <ul className="reviews">
          {testament.reviews.map((r, i) => (
            <li key={r.name} className="review card rv" style={{ ["--d" as string]: i }}>
              <Stars value={r.stars} />
              <q>{r.text}</q>
              <footer>
                <span className="avatar" aria-hidden>
                  {initials(r.name)}
                </span>
                <span>
                  <b>{r.name}</b>
                  <span>Google · {r.when}</span>
                </span>
              </footer>
            </li>
          ))}
        </ul>
        <p className="fineprint rv">{testament.source}</p>
      </div>
    </section>
  );
}
