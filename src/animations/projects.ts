import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function initProjectsAnimation() {
  const context = gsap.context(() => {
    const showcases = document.querySelectorAll<HTMLElement>(".project-showcase")

    showcases.forEach((showcase) => {
      const images = showcase.querySelectorAll<HTMLElement>("[data-project-image]")
      const screen = showcase.querySelector<HTMLElement>("[data-project-screen]")

      if (images.length < 2 || !screen) return

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: showcase,
          start: () => showcase.offsetHeight > window.innerHeight ? "bottom bottom" : "top top",
          end: `+=${Math.round(images.length * (2600 / 3))}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      images.forEach((image, index) => {
        if (index > 0) {
          timeline.set(screen, { textContent: String(index + 1).padStart(2, "0") })
          timeline.fromTo(image, { opacity: 0, scale: 1.08 }, {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            immediateRender: false,
          })
        }

        timeline.to(image, { scale: 1.02, duration: 0.8 })

        if (index < images.length - 1) {
          timeline.to(image, { opacity: 0, scale: 1.08, duration: 0.35 })
        }
      })
    })
  })

  return () => context.revert()
}
