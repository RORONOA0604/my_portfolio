import { useLayoutEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { createProjectDetailsAnimation } from "../animations/projectDetails"
import type { Project } from "../data/projects"
import "./ProjectDetailsModal.css"

type ProjectDetailsModalProps = {
  project: Project
  opener: HTMLButtonElement
  onClose: () => void
}

export default function ProjectDetailsModal({ project, opener, onClose }: ProjectDetailsModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const requestClose = useRef(onClose)
  const { overview, problem, challenges, technologyGroups, features, workflow, outcomes } = project.caseStudy

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const scrollY = window.scrollY
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    dialog.showModal()
    closeRef.current?.focus({ preventScroll: true })

    let closing = false
    let animation = motion.matches ? undefined : createProjectDetailsAnimation(dialog, onClose)
    animation?.open()
    requestClose.current = () => {
      if (closing) return
      closing = true
      if (animation && !motion.matches) animation.close()
      else onClose()
    }

    const handleMotionChange = () => {
      if (motion.matches) {
        animation?.dispose()
        animation = undefined
        if (closing) onClose()
      }
    }
    motion.addEventListener("change", handleMotionChange)

    return () => {
      motion.removeEventListener("change", handleMotionChange)
      animation?.dispose()
      dialog.close()
      if (window.scrollY !== scrollY) window.scrollTo({ top: scrollY, behavior: "instant" })
      opener.focus({ preventScroll: true })
    }
  }, [onClose, opener])

  return createPortal(
    <dialog ref={dialogRef} className="project-details-dialog" aria-labelledby="project-details-title"
      onCancel={(event) => {
        event.preventDefault()
        requestClose.current()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose.current()
      }}>
      <div className="project-details-shade" aria-hidden="true" />
      <div className="project-details-panel">
        <header className="case-study-header">
          <div data-case-intro>
            <p className="case-study-label">{project.category}</p>
            <h2 id="project-details-title">{project.title}</h2>
          </div>
          <button ref={closeRef} type="button" className="case-study-close"
            aria-label="Close project details" onClick={() => requestClose.current()}>
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <div className="case-study-body">
          <div className="case-study-summary" data-case-intro>
            <section><h3>Overview</h3><p>{overview}</p></section>
            <section><h3>Problem</h3><p>{problem}</p></section>
          </div>
          <section>
            <h3>Technical challenges and solutions</h3>
            <ol className="case-study-pairs">
              {challenges.map(({ challenge, solution }) => (
                <li key={challenge}>
                  <div><h4>Challenge</h4><p>{challenge}</p></div>
                  <span className="case-study-pair-arrow" aria-hidden="true">→</span>
                  <div><h4>Solution</h4><p>{solution}</p></div>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h3>Key features</h3>
            <ul className="case-study-features">{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </section>
          <section>
            <h3>Technology stack</h3>
            <dl className="case-study-stack">
              {technologyGroups.map(({ label, technologies }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd><ul>{technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </section>
          {workflow && (
            <section>
              <h3>Workflow</h3>
              <ol className="case-study-flow">{workflow.map((step) => <li key={step}>{step}</li>)}</ol>
            </section>
          )}
          {outcomes && (
            <section>
              <h3>Outcomes</h3>
              <ul className="case-study-features">{outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
            </section>
          )}
          <a className="case-study-repository" href={project.github} target="_blank" rel="noopener noreferrer">
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </dialog>,
    document.body,
  )
}
