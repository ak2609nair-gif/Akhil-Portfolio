import Image from "next/image";
import Link from "next/link";
import { work } from "@/content/work";
import { alchemyPanel } from "@/content/impact";

/** My work as four cards, each with the numbers that came out of it. */
export default function Portfolio() {
  const cards = [
    {
      key: "alchemy",
      title: alchemyPanel.title,
      year: "2026",
      text: alchemyPanel.subtitle,
      metrics: alchemyPanel.metrics,
      img: { src: "/sites/thecurve.jpg", w: 1440, h: 900, pos: "70% 30%" },
      href: "#websites",
    },
    ...work.map((w) => ({
      key: w.slug,
      title: w.title,
      year: w.year.replace(" – ", "–"),
      text: w.tagline,
      metrics: w.stats,
      img: w.card,
      href: `/work/${w.slug}`,
    })),
  ];

  return (
    <section id="work" className="section center" aria-labelledby="work-title">
      <div className="section-head" data-reveal>
        <h2 id="work-title" className="h2">
          My work
        </h2>
        <p className="lead">What I designed, and the numbers that came out of it.</p>
      </div>
      <ul className="cards">
        {cards.map((c) => (
          <li key={c.key} className="card" data-reveal>
            <Link href={c.href} className="card-link" prefetch={c.href.startsWith("/")}>
              <span className="card-img">
                <Image
                  src={c.img.src}
                  alt=""
                  width={c.img.w}
                  height={c.img.h}
                  sizes="(max-width: 700px) 90vw, 460px"
                  style={c.img.pos ? { objectPosition: c.img.pos } : undefined}
                />
              </span>
              <span className="card-head">
                <span className="card-title">{c.title}</span>
                <span className="muted small">{c.year}</span>
              </span>
              <span className="muted card-text">{c.text}</span>
              <span className="chips">
                {c.metrics.map((m) => (
                  <span className="chip" key={m.label}>
                    <b className="tnum">{m.value}</b> {m.label}
                  </span>
                ))}
              </span>
              <span className="card-more">
                {c.href.startsWith("/") ? "Read case study" : "See the websites"} <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
