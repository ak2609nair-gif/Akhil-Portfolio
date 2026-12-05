import { resume } from "@/content/resume";

/** A timeline of roles. Each card says what I did there, with the numbers. */
export default function Experience() {
  return (
    <section id="experience" className="section center" aria-labelledby="xp-title">
      <div className="section-head" data-reveal>
        <h2 id="xp-title" className="h2">
          Work experience
        </h2>
        <p className="lead">From intern to junior UX designer at Alchemy, and now also the person who builds every client website.</p>
      </div>
      <ol className="timeline">
        {resume.experience.map((j, i) => (
          <li className="tl-item" key={j.title + j.company} data-reveal>
            <span className={`tl-date tnum${i === 0 ? " is-now" : ""}`}>{j.dates.replace("Present", "Now")}</span>
            <div className="tl-card">
              <h3 className="tl-role">{j.title}</h3>
              <p className="muted small">
                {j.company}, {j.location}
              </p>
              {j.bullets.length > 0 && (
                <>
                  <p className="tl-label">What I did</p>
                  <ul className="tl-points">
                    {j.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
