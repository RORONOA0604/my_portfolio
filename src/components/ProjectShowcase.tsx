import { useEffect, useRef, useState } from "react"
import type { Project } from "../data/projects"

type ProjectShowcaseProps = {
  project: Project
  compact: boolean
  onKnowMore: (opener: HTMLButtonElement) => void
}

function ProjectShowcase({
  project,
  compact,
  onKnowMore,
}: ProjectShowcaseProps) {
  const [activeImage, setActiveImage] = useState(0)
  const imageCount = project.images.length
  const requestedImage = useRef(0)
  const imageRequest = useRef(0)

  useEffect(() => () => {
    imageRequest.current += 1
  }, [compact])

  async function changeScreenshot(direction: number) {
    const index = (requestedImage.current + direction + imageCount) % imageCount
    requestedImage.current = index
    const request = ++imageRequest.current
    const screenshot = project.images[index]
    const preview = new Image()
    preview.src = screenshot.mobileSrc ?? screenshot.src

    try {
      await preview.decode()
    } catch {
      if (request === imageRequest.current) requestedImage.current = activeImage
      return
    }

    if (request === imageRequest.current) setActiveImage(index)
  }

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

        <div className="project-actions">
          <a className="project-github" href={project.github} target="_blank" rel="noreferrer">
            VIEW ON GITHUB ↗
          </a>
          <button className="project-know-more" type="button" aria-haspopup="dialog"
            aria-label={`Know More about ${project.title}`}
            onClick={(event) => onKnowMore(event.currentTarget)}>
            Know More <span aria-hidden="true">→</span>
          </button>
        </div>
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
                aria-hidden={compact && index !== activeImage ? true : undefined}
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
              onClick={() => void changeScreenshot(-1)}>←</button>
            <span role="status">{activeImage + 1} / {imageCount}</span>
            <button type="button" aria-label="Next screenshot"
              onClick={() => void changeScreenshot(1)}>→</button>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectShowcase
