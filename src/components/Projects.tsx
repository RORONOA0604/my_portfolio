import { useCallback, useState } from "react"
import { projects } from "../data/projects"
import type { Project } from "../data/projects"
import ProjectShowcase from "./ProjectShowcase"
import ProjectDetailsModal from "./ProjectDetailsModal"
import { useCompactViewport } from "../responsive"

function Projects() {
  const compact = useCompactViewport()
  const [selection, setSelection] = useState<{ project: Project; opener: HTMLButtonElement } | null>(null)
  const closeDetails = useCallback(() => setSelection(null), [])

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
            onKnowMore={(opener) => setSelection({ project, opener })}
          />
        ))}
      </div>
      {selection && <ProjectDetailsModal {...selection} onClose={closeDetails} />}
    </section>
  )
}

export default Projects
