import { achievements, certifications, education } from "../data/beyondProjects"
import "./BeyondProjects.css"

function AnimatedNumber({ value, step = 1 }: { value: number; step?: number }) {
  return (
    <>
      <span className="beyond-sr-only">{value}</span>
      <span aria-hidden="true" data-beyond-count={value} data-beyond-step={step}>{value}</span>
    </>
  )
}

function Achievements() {
  return (
    <section className="beyond-group" aria-labelledby="beyond-achievements">
      <h3 className="beyond-subtitle" id="beyond-achievements">Achievements</h3>
      <ul className="beyond-grid" data-beyond-grid>
        {achievements.map(({ value, prefix, suffix, title, detail }) => (
          <li key={title} className="beyond-card" data-beyond-card>
            <p className="beyond-stat">{prefix}<AnimatedNumber value={value} />{suffix}</p>
            <h4>{title}</h4>
            <p className="beyond-detail">{detail}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Certifications() {
  return (
    <section className="beyond-group" aria-labelledby="beyond-certifications">
      <h3 className="beyond-subtitle" id="beyond-certifications">Certifications</h3>
      <ul className="beyond-grid" data-beyond-grid>
        {certifications.map(({ title, institution, year, weeks, certificateUrl }) => (
          <li key={title} className="beyond-card beyond-credential" data-beyond-card>
            <p className="beyond-meta">NPTEL <time>{year}</time></p>
            <h4>{certificateUrl ? <a href={certificateUrl}>{title}</a> : title}</h4>
            <p className="beyond-detail">{institution && <>{institution} · </>}{weeks} weeks</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Education() {
  const { degree, institution, startYear, endYear, cgpa, maximumCgpa } = education

  return (
    <section className="beyond-group" aria-labelledby="beyond-education">
      <h3 className="beyond-subtitle" id="beyond-education">Education</h3>
      <div className="beyond-academic" data-beyond-education>
        <div className="beyond-connector" aria-hidden="true"><span data-beyond-connector /></div>
        <p className="beyond-meta beyond-dates" data-beyond-text>
          <time>{startYear}</time>–<time>{endYear}</time>
        </p>
        <div className="beyond-degree">
          <h4 data-beyond-text>{degree}</h4>
          <p className="beyond-detail" data-beyond-text>{institution}</p>
        </div>
        <div className="beyond-grade" data-beyond-text>
          <p className="beyond-meta">CGPA</p>
          <p className="beyond-grade-value">
            <AnimatedNumber value={cgpa} step={0.1} /><span> / {maximumCgpa}</span>
          </p>
          <div className="beyond-meter" aria-hidden="true">
            <span data-beyond-meter style={{ width: `${cgpa / maximumCgpa * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function BeyondProjects() {
  return (
    <section id="beyond-projects" className="beyond-projects" aria-labelledby="beyond-projects-title">
      <h2 id="beyond-projects-title">Beyond Projects</h2>
      <Achievements />
      <Certifications />
      <Education />
    </section>
  )
}
