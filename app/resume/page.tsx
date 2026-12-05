import type { Metadata } from "next";
import { resume } from "@/content/resume";
import styles from "./resume.module.css";

export const metadata: Metadata = { title: "Resume", robots: { index: false } };

const href = (text: string) =>
  text.includes("@") ? `mailto:${text}` : /\.(com|in|design)\b/.test(text) ? `https://${text}` : undefined;

/**
 * The printable source of /Akhil_Nair_Resume.pdf. Edit content/resume.ts, then run `npm run resume`.
 * Built for applicant tracking systems: one column, real text in reading order, standard headings,
 * a standard font, no tables, icons, images or page headers.
 */
export default function Resume() {
  return (
    <main className={styles.page}>
      <h1 className={styles.name}>{resume.name}</h1>
      <p className={styles.title}>{resume.title}</p>
      <p className={styles.contact}>
        {resume.contact.map((c, i) => {
          const h = href(c);
          return (
            <span key={c}>
              {i > 0 && " | "}
              {h ? <a href={h}>{c}</a> : c}
            </span>
          );
        })}
      </p>

      <h2 className={styles.h2}>Summary</h2>
      <p>{resume.summary}</p>

      <h2 className={styles.h2}>Skills</h2>
      {resume.skills.map((g) => (
        <p key={g.group} className={styles.skill}>
          <strong>{g.group}:</strong> {g.items}
        </p>
      ))}

      <h2 className={styles.h2}>Experience</h2>
      {resume.experience.filter((j) => !("siteOnly" in j)).map((j) => (
        <div className={styles.entry} key={j.title + j.company}>
          <p className={styles.line}>
            <span>
              <strong>{j.title}</strong> | {j.company}, {j.location}
            </span>
            <span className={styles.dates}>{j.dates}</span>
          </p>
          {j.bullets.length > 0 && (
            <ul className={styles.bullets}>
              {j.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))}

      <h2 className={styles.h2}>Projects</h2>
      {resume.projects.map((p) => (
        <div className={styles.entry} key={p.name}>
          <p className={styles.line}>
            <span>
              <strong>{p.name}</strong> | {p.context}
            </span>
            <span className={styles.dates}>{p.dates}</span>
          </p>
          <ul className={styles.bullets}>
            {p.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2 className={styles.h2}>Education</h2>
      {resume.education.map((e) => (
        <div className={styles.entry} key={e.degree}>
          <p className={styles.line}>
            <span>
              <strong>{e.degree}</strong>
            </span>
            <span className={styles.dates}>{e.dates}</span>
          </p>
          <p>
            {e.school}
            {e.note && `. ${e.note}`}
          </p>
        </div>
      ))}
    </main>
  );
}
