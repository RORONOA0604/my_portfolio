import { experience } from "../data/experience"
import "./Experience.css"

export default function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <header className="experience-header">
        <p className="section-label">PROFESSIONAL EXPERIENCE</p>
        <h2 id="experience-title"><span>From Learning to Building.</span></h2>
        <p className="experience-subtitle">Turning technical knowledge into real-world software solutions.</p>
      </header>

      <ol className="experience-timeline" role="list">
        {experience.map((entry) => (
          <li className="experience-entry" key={entry.id}>
            <div className="experience-track" aria-hidden="true"><span /></div>
            <div className="experience-details">
              <h3 data-experience-detail>{entry.role}</h3>
              <p className="experience-company" data-experience-detail>{entry.company}</p>
              <p className="experience-location" data-experience-detail>{entry.location}</p>
              <p className="experience-duration" data-experience-detail>
                <time dateTime={entry.start.dateTime}>{entry.start.label}</time>
                {" – "}
                <time dateTime={entry.end.dateTime}>{entry.end.label}</time>
              </p>
            </div>

            <div className="experience-work">
              <ul className="experience-contributions" aria-label="Key contributions" role="list">
                {entry.contributions.map((contribution) => (
                  <li key={contribution}>
                    <span className="experience-arrow" aria-hidden="true">↗</span>
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
              <ul className="project-stack experience-stack" aria-label="Technology stack" role="list">
                {entry.technologies.map((technology) => <li key={technology}><span>{technology}</span></li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
