import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function initMobileAnimation() {
  gsap.from(".hero-line", {
    opacity: 0, y: 12, stagger: 0.08, duration: 0.4, ease: "power2.out",
  })

  for (const step of document.querySelectorAll<HTMLElement>("[data-process-step]")) {
    const fill = step.querySelector("[data-mobile-process-fill]")
    if (step.nextElementSibling && fill) {
      gsap.from(fill, {
        scaleY: 0, ease: "none",
        scrollTrigger: { trigger: step, start: "clamp(top 75%)", end: "bottom 75%", scrub: true },
      })
    }
  }

  for (const visual of document.querySelectorAll<HTMLElement>(".project-visual")) {
    gsap.from(visual, {
      opacity: 0, y: 10, duration: 0.4, ease: "power2.out",
      scrollTrigger: { trigger: visual, start: "clamp(top 90%)", once: true },
    })
  }
}
