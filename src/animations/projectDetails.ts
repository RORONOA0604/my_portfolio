import gsap from "gsap"
import { compactViewport } from "../responsive"

export function createProjectDetailsAnimation(dialog: HTMLDialogElement, onExit: () => void) {
  const compact = window.matchMedia(compactViewport).matches
  const timeline = gsap.timeline({ paused: true, onReverseComplete: onExit })
  const context = gsap.context(() => {
    timeline
      .from(".project-details-shade", { opacity: 0, duration: 0.28 }, 0)
      .from(".project-details-panel", {
        opacity: 0, y: compact ? 12 : 18, scale: compact ? 0.99 : 0.98,
        duration: 0.32, ease: "power2.out",
      }, 0)
      .from("[data-case-intro]", {
        opacity: 0, y: compact ? 5 : 8, stagger: 0.055, duration: 0.22, ease: "power2.out",
      }, 0.09)
  }, dialog)

  return {
    open: () => timeline.play(),
    close: () => {
      if (timeline.progress() === 0) onExit()
      else timeline.timeScale(1.4).reverse()
    },
    dispose: () => {
      context.revert()
      timeline.kill()
    },
  }
}
