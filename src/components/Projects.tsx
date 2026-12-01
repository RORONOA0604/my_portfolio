import { projects } from "../data/projects"
import ProjectShowcase from "./ProjectShowcase"

function Projects() {
  return (
    <section className="projects-section">
      <div className="projects-header">
        <p className="section-label">SELECTED WORK</p>
        <p className="projects-count">01 / {String(projects.length).padStart(2, "0")}</p>
      </div>

      <div className="projects-stage">
        {projects.map((project) => (
          <ProjectShowcase
            project={project}
            key={project.number}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects