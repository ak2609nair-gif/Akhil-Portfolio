import { profile } from "@/content/profile";
import CopyEmail from "./CopyEmail";

/** A minimal footer inside the white frame: one line, the email, and the links. */
export default function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-in" data-reveal>
        <h2 id="contact-title" className="h2">
          Let&apos;s talk<span className="accent">.</span>
        </h2>
        <p className="lead">
          I&apos;m actively looking for new roles, ideally where I can own a product and go deep on the people who use
          it. Email is the fastest way to reach me.
        </p>
        <p className="contact-email">
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <CopyEmail email={profile.email} />
        </p>
        <ul className="contact-links">
          <li>
            <a className="btn btn-accent" href={profile.resume} download>
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </li>
          <li>
            <a className="btn btn-outline" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a className="btn btn-outline" href={profile.links.behance} target="_blank" rel="noopener noreferrer">
              Behance <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </div>
      <div className="foot">
        <span>© 2026 Akhil Sanjeev Nair</span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}
