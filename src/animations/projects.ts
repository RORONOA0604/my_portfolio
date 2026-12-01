import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function initProjectsAnimation() {
  const section = document.querySelector<HTMLElement>(
    ".projects-section",
  )

  const showcase = document.querySelector<HTMLElement>(
    ".project-showcase",
  )

  const images = gsap.utils.toArray<HTMLElement>(
    "[data-project-image]",
  )

  if (!section || !showcase || images.length === 0) {
    return () => {}
  }

  const context = gsap.context(() => {
    gsap.set(images, {
      opacity: 0,
      scale: 1.04,
    })

    gsap.set(images[0], {
      opacity: 1,
      scale: 1,
    })

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=2600",
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    // -----------------------------------------
    // Screenshot 01
    // -----------------------------------------

    timeline.to(images[0], {
      scale: 1.02,
      duration: 0.8,
      ease: "none",
    })

    timeline.to(images[0], {
      opacity: 0,
      scale: 1.08,
      duration: 0.35,
      ease: "none",
    })

    // -----------------------------------------
    // Screenshot 02
    // -----------------------------------------

    timeline.fromTo(
      images[1],
      {
        opacity: 0,
        scale: 1.08,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.35,
        ease: "none",
      },
    )

    timeline.to(images[1], {
      scale: 1.02,
      duration: 0.8,
      ease: "none",
    })

    timeline.to(images[1], {
      opacity: 0,
      scale: 1.08,
      duration: 0.35,
      ease: "none",
    })

    // -----------------------------------------
    // Screenshot 03
    // -----------------------------------------

    timeline.fromTo(
      images[2],
      {
        opacity: 0,
        scale: 1.08,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.35,
        ease: "none",
      },
    )

    timeline.to(images[2], {
      scale: 1.02,
      duration: 0.8,
      ease: "none",
    })

    // -----------------------------------------
    // Pull project back at the end
    // -----------------------------------------

    timeline.to(showcase, {
      y: -60,
      opacity: 0.35,
      scale: 0.96,
      duration: 0.45,
      ease: "none",
    })
  }, section)

  return () => {
    context.revert()
  }
}