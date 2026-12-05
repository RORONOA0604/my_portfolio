import { projects } from "../data/projects"
import ProjectShowcase from "./ProjectShowcase"
import { useCompactViewport } from "../responsive"

function Projects() {
  const compact = useCompactViewport()

  return (
    <section className="projects-section" id="projects">
      <div className="projects-header">
        <p className="section-label">SELECTED WORK</p>
        <p className="projects-count">{String(projects.length).padStart(2, "0")} PROJECTS</p>
      </div>

      <div className="projects-stage">
        {projects.map((project) => (
          <ProjectShowcase
            project={project}
            compact={compact}
            key={project.number}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
