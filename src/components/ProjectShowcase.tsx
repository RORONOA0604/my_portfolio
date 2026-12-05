import { useState } from "react"
import type { Project } from "../data/projects"

type ProjectShowcaseProps = {
  project: Project
  compact: boolean
}

function ProjectShowcase({
  project,
  compact,
}: ProjectShowcaseProps) {
  const [activeImage, setActiveImage] = useState(0)
  const imageCount = project.images.length

  return (
    <article className="project-showcase">
      <div className="project-info">
        <div className="project-meta">
          <span>{project.number}</span>
          <span>{project.category}</span>
        </div>

        <h2 className="project-title">
          {project.title}
        </h2>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-stack">
          {project.stack.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <a
          className="project-github"
          href={project.github}
          target="_blank"
          rel="noreferrer"
        >
          VIEW ON GITHUB ↗
        </a>
      </div>

      <div className="project-visual">
        <div className="project-frame">
          <div className="project-frame-bar">
            <span />
            <span />
            <span />

            <small>{project.title}</small>
          </div>

          <div className="project-images">
            {project.images.map(({ src, alt, mobileSrc }, index) => (
              <img
                key={src}
                src={compact && mobileSrc ? mobileSrc : src}
                alt={alt}
                data-project-image
                data-mobile-active={index === activeImage}
                loading={compact ? "lazy" : undefined}
                decoding={compact ? "async" : undefined}
              />
            ))}
          </div>
        </div>

        {project.images.length > 1 && (
          <div className="project-screen-index">
            <span data-project-screen>01</span>
            <span>/</span>
            <span>{String(project.images.length).padStart(2, "0")}</span>
          </div>
        )}
        {compact && imageCount > 1 && (
          <div className="mobile-gallery-controls" role="group" aria-label={`${project.title} screenshots`}>
            <button type="button" aria-label="Previous screenshot"
              onClick={() => setActiveImage((index) => (index + imageCount - 1) % imageCount)}>←</button>
            <span role="status">{activeImage + 1} / {imageCount}</span>
            <button type="button" aria-label="Next screenshot"
              onClick={() => setActiveImage((index) => (index + 1) % imageCount)}>→</button>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectShowcase
