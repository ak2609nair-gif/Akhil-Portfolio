import Image from "next/image";
import { profile } from "@/content/profile";
import Nav from "./Nav";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Nav />
      <div className="hero-in" data-reveal>
        <p className="hero-name">
          <Image
            className="hero-avatar"
            src={profile.portraitFull}
            alt=""
            width={1023}
            height={1537}
            priority
            sizes="64px"
          />
          <span>
            Akhil Nair<span className="accent">.</span>
          </span>
        </p>
        <h1 id="hero-title" className="hero-title">
          I design complex products{" "}
          <Image
            className="hero-chip"
            src="/sites/thecurve.jpg"
            alt=""
            width={1440}
            height={900}
            sizes="96px"
          />{" "}
          and ship them, <span className="soft">with clarity, data and care.</span>
        </h1>
        <div className="hero-row">
          <div className="hero-actions">
            <a className="btn btn-accent" href="#contact">
              Talk with me
            </a>
            <a className="btn btn-outline" href={profile.resume} download>
              Download my CV
            </a>
          </div>
          <ul className="socials" aria-label="Profiles">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.links.behance} target="_blank" rel="noopener noreferrer">
                Behance
              </a>
            </li>
          </ul>
        </div>
        <p className="pill">
          <i aria-hidden="true" />
          {profile.status} · {profile.location}
        </p>
      </div>
    </section>
  );
}
