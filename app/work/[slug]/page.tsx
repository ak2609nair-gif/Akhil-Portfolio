import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import Reveals from "@/components/Reveals";
import { work, getWork, type Block, type Img } from "@/content/work";

// Every case study is prerendered from generateStaticParams, and links to them prefetch the full page,
// so reading params outside <Suspense> doesn't slow navigation.
export const instant = false;

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) return {};
  return { title: w.title, description: w.summary, openGraph: { images: [w.cover.src] } };
}

function Figure({ img, sizes }: { img: Img; sizes: string }) {
  return (
    <figure className="cs-figure" data-reveal="self">
      <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes={sizes} />
      {img.caption && <figcaption>{img.caption}</figcaption>}
    </figure>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.kind) {
    case "text":
      return (
        <section className="grid wrap cs-block" data-reveal>
          <h2 className="h3">{b.heading}</h2>
          <div className="copy">
            {b.body.map((p, i) => (
              <p key={i} className={i === 0 ? "statement" : "body"}>
                {p}
              </p>
            ))}
          </div>
        </section>
      );
    case "list":
      return (
        <section className="grid wrap cs-block" data-reveal>
          <h2 className="h3">{b.heading}</h2>
          <div className="copy">
            {b.intro && <p className="statement">{b.intro}</p>}
            <ul className="cs-items">
              {b.items.map((it) => (
                <li key={it.title}>
                  <h3 className="strong">{it.title}</h3>
                  <p className="body">{it.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "stats":
      return (
        <section className="grid wrap cs-block" data-reveal>
          <h2 className="h3">{b.heading}</h2>
          <div className="copy">
            {b.intro && <p className="statement">{b.intro}</p>}
            <dl className="cs-figs">
              {b.stats.map((s) => (
                <div key={s.label}>
                  <dt className="tnum">{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      );
    case "image":
      return (
        <div className="grid wrap">
          <Figure img={b.img} sizes="(max-width: 900px) 92vw, 94vw" />
        </div>
      );
    case "pair":
      return (
        <div className="grid wrap cs-pair">
          {b.images.map((img) => (
            <Figure key={img.src} img={img} sizes="(max-width: 900px) 92vw, 46vw" />
          ))}
        </div>
      );
    case "quote":
      return (
        <figure className="cs-quote grid wrap" data-reveal>
          <blockquote>&ldquo;{b.quote}&rdquo;</blockquote>
          <figcaption>{b.who}</figcaption>
        </figure>
      );
  }
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) notFound();
  const i = work.findIndex((x) => x.slug === slug);
  const next = work[(i + 1) % work.length];

  return (
    <div className="frame" suppressHydrationWarning>
      <main id="main">
        <header className="cs-hero">
          <Nav home={false} />
          <div className="wrap cs-top" data-reveal>
            <div className="cs-top-copy">
              <h1 className="cs-title">
                {w.title}
              </h1>
              <p className="statement">
                {w.tagline}
              </p>
              <dl className="cs-meta">
                <div>
                  <dt>Role</dt>
                  <dd>{w.role}</dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>{w.team}</dd>
                </div>
                <div>
                  <dt>Context</dt>
                  <dd>{w.course}</dd>
                </div>
                <div>
                  <dt>Year · Platform</dt>
                  <dd>
                    {w.year} · {w.platform}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="cs-cover">
              <Image src={w.cover.src} alt={w.cover.alt} width={w.cover.w} height={w.cover.h} priority sizes="(max-width: 900px) 92vw, 48vw" />
            </div>
          </div>
        </header>

        <section className="cs-glance" aria-labelledby="cs-glance" data-reveal>
          <div className="cs-glance-row">
            <h2 id="cs-glance" className="h3 cs-glance-title">
              In short
            </h2>
            <dl className="pdr cs-glance-pdr">
              <div>
                <dt>Problem</dt>
                <dd>{w.problem}</dd>
              </div>
              <div>
                <dt>What I did</dt>
                <dd>{w.did}</dd>
              </div>
              <div>
                <dt>Result</dt>
                <dd>{w.result}</dd>
              </div>
            </dl>
          </div>
          <dl className="cs-figs-top">
            {w.stats.map((s) => (
              <div key={s.label}>
                <dt className="tnum">
                  {s.value}
                </dt>
                <dd className="body">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="cs-methods">Methods: {w.methods.join(", ")}</p>
        </section>

        <div className="cs-body">
          {w.blocks.map((b, idx) => (
            <BlockView key={idx} b={b} />
          ))}
        </div>

        <Link href={`/work/${next.slug}`} prefetch={true} className="cs-next">
          <span className="statement">Next case study</span>
          <strong className="h2">{next.title} →</strong>
        </Link>
      </main>
      <Contact />
      <Reveals />
    </div>
  );
}
