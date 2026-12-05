import Image from "next/image";
import { profile } from "@/content/profile";

const shots = [
  { src: "/sites/harbortech.jpg", w: 1440, h: 900, note: "HarborTech, live" },
  { src: "/sites/thecurve.jpg", w: 1440, h: 900, note: "The Curve, 3D tower" },
  { src: "/work/meditrack-screens.jpg", w: 2000, h: 914, note: "MediTrack, SUS 86.25" },
];

/** Who I am in two lines, a pile of real work, and the numbers. */
export default function About() {
  return (
    <section id="about" className="section center" aria-labelledby="about-title">
      <div className="section-head" data-reveal>
        <h2 id="about-title" className="h2">
          About me
        </h2>
        <p className="about-lead">
          Hi, I&apos;m Akhil, a product and UX designer with <strong>2+ years</strong> designing enterprise products for
          clients like <strong>3M and Amaron</strong>. Since March 2026 I&apos;ve also designed, built and shipped{" "}
          <strong>11 client websites</strong> myself.
        </p>
      </div>

      <div className="collage" data-reveal>
        {shots.map((s, i) => (
          <figure className={`collage-item c${i + 1}`} key={s.src}>
            <Image src={s.src} alt="" width={s.w} height={s.h} sizes="(max-width: 700px) 70vw, 360px" />
            <figcaption>{s.note}</figcaption>
          </figure>
        ))}
      </div>

      <dl className="stats" data-reveal>
        {profile.proof.map((p) => (
          <div className="stat" key={p.unit}>
            <dt className="tnum">{p.value}</dt>
            <dd>
              <strong>{p.unit}</strong> {p.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
