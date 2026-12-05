import Image from "next/image";
import { sites } from "@/content/sites";

/** Every website I've built since March 2026, each card a link to the real thing. */
export default function Websites() {
  const shown = sites.filter((s) => s.shot && !s.hidden);
  const unshown = sites.filter((s) => !s.shot && !s.hidden);
  return (
    <section id="websites" className="section center" aria-labelledby="sites-title">
      <div className="section-head" data-reveal>
        <h2 id="sites-title" className="h2">
          Eleven websites since March
        </h2>
        <p className="lead">Designed with AI, built in Next.js and hosted on Vercel or cPanel, all by me.</p>
      </div>

      <ul className="sites" data-reveal>
        {shown.map((s, i) => (
          <li key={s.name}>
            <a className="site" href={s.url} target="_blank" rel="noopener noreferrer">
              <span className="site-shot">
                <Image
                  src={s.shot!}
                  alt={`${s.name} website, home page`}
                  width={1440}
                  height={900}
                  sizes={`(max-width: 600px) 92vw, (max-width: 1100px) 46vw, ${i < 2 ? 480 : 240}px`}
                />
              </span>
              <span className="site-name">
                {s.name} <span aria-hidden="true">↗</span>
              </span>
              <span className="muted small">{s.what}</span>
              <span className="muted small">{s.how}</span>
            </a>
          </li>
        ))}
      </ul>
      {unshown.length > 0 && (
        <p className="muted small sites-more">
          Also built:{" "}
          {unshown.map((s, i) => (
            <span key={s.name}>
              {i > 0 && ", "}
              <a className="link" href={s.url} target="_blank" rel="noopener noreferrer">
                {s.name} ↗
              </a>{" "}
              ({s.what.toLowerCase()}, {s.staging ? "staging" : "live"})
            </span>
          ))}
          .
        </p>
      )}
    </section>
  );
}
