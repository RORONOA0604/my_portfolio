import type { Project } from "../data/projects"

type ProjectShowcaseProps = {
  project: Project
}

function ProjectShowcase({
  project,
}: ProjectShowcaseProps) {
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
            {project.images.map(({ src, alt }) => (
              <img
                key={src}
                src={src}
                alt={alt}
                data-project-image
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
      </div>
    </article>
  )
}

export default ProjectShowcase
