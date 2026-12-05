import { useEffect, useRef } from "react"
import { useCompactViewport } from "../responsive"

const destinations = [
  { id: "page-start", label: "Home" },
  { id: "process", label: "Development Process" },
  { id: "projects", label: "Projects" },
  { id: "beyond-projects", label: "Beyond Projects" },
  { id: "contact", label: "Contact" },
]

export default function MobileNavigation() {
  const compact = useCompactViewport()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const menu = dialog.current
    if (!compact) menu?.close()
  }, [compact])

  return (
    <div className="mobile-navigation">
      <button className="mobile-menu-toggle" type="button" aria-label="Open navigation"
        aria-haspopup="dialog" aria-controls="mobile-menu" onClick={() => dialog.current?.showModal()}>
        <span aria-hidden="true" />
      </button>
      <dialog className="mobile-menu" id="mobile-menu" aria-labelledby="mobile-menu-title" ref={dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}>
        <div className="mobile-menu-panel">
          <div className="mobile-menu-header">
            <p id="mobile-menu-title">Navigation</p>
            <button type="button" autoFocus aria-label="Close navigation" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <nav aria-label="Main navigation">
            {destinations.map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={() => dialog.current?.close()}>{label}</a>
            ))}
          </nav>
        </div>
      </dialog>
    </div>
  )
}
