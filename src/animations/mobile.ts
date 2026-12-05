import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function initHeroSequence() {
  const hero = document.querySelector<HTMLElement>(".hero")
  if (!hero) return () => {}

  const media = gsap.matchMedia(hero)
  media.add({
    all: "all",
    roomToPin: "(min-height: 650px) and (orientation: portrait)",
  }, ({ conditions }) => {
    const pin = Boolean(conditions?.roomToPin)
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(".hero-identity", { opacity: 0, y: 10, duration: 0.45 }, 0)
      .fromTo(".hero-line", { clipPath: "inset(100% 0 -15% 0)" }, {
        clipPath: "inset(-15% 0 -15% 0)", clearProps: "clipPath", stagger: 0.1, duration: 0.55,
      }, 0.07)
      .fromTo(".hero-description", { clipPath: "inset(0 0 100% 0)" }, {
        clipPath: "inset(0 0 0% 0)", clearProps: "clipPath", duration: 0.45,
      }, 0.37)

    const scroll = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: () => pin ? `+=${Math.round(Math.min(hero.offsetHeight * 0.46, 360))}` : "bottom 24%",
        pin,
        scrub: 0.18,
        invalidateOnRefresh: true,
      },
    })

    scroll
      .to(".hero-scroll-line", { scaleY: 0, duration: 0.22 }, 0)
      .to(".hero-scroll", { opacity: 0, duration: 0.24 }, 0)
      .to(".hero-identity", { scale: 0.88, duration: 0.42 }, 0)
      .to(".hero-description", { y: -12, opacity: 0.45, duration: 0.5 }, 0.12)
      .to(".hero-line-1", { yPercent: -10, scale: 0.92, duration: 0.5 }, 0.22)
      .to(".hero-line-3", { yPercent: 10, scale: 0.92, duration: 0.5 }, 0.22)
      .to(".hero-line-2", { scale: 1.06, duration: 0.42 }, 0.3)
      .to(".hero-statement", { opacity: 0.35, y: -12, duration: 0.28 }, 0.76)
  })

  return () => media.revert()
}

function reveal(trigger: HTMLElement, start = "clamp(top 86%)") {
  return gsap.timeline({
    defaults: { duration: 0.44, ease: "power2.out" },
    scrollTrigger: { trigger, start, once: true },
  })
}

export function initMobileAnimation() {
  const cleanupHero = initHeroSequence()

  for (const step of document.querySelectorAll<HTMLElement>("[data-process-step]")) {
    reveal(step, "clamp(top 88%)")
      .from(step.querySelectorAll(".process-number, h2, .process-description"), {
        y: 12, opacity: 0, stagger: 0.075,
      })
      .from(step.querySelectorAll(".process-tags span"), {
        y: 6, opacity: 0, stagger: 0.035, duration: 0.28,
      }, 0.23)

    const fill = step.querySelector("[data-mobile-process-fill]")
    if (step.nextElementSibling && fill) {
      gsap.from(fill, {
        scaleY: 0, ease: "none",
        scrollTrigger: { trigger: step, start: "clamp(top 75%)", end: "bottom 75%", scrub: 0.16 },
      })
    }
  }

  for (const project of document.querySelectorAll<HTMLElement>(".project-showcase")) {
    reveal(project)
      .from(project.querySelectorAll(".project-meta, .project-title, .project-description"), {
        y: 14, opacity: 0, stagger: 0.08,
      })
      .from(project.querySelectorAll(".project-stack span"), {
        y: 6, opacity: 0, stagger: 0.035, duration: 0.28,
      }, 0.24)

    const visual = project.querySelector<HTMLElement>(".project-visual")
    if (!visual) continue

    reveal(visual, "clamp(top 89%)")
      .fromTo(visual.querySelectorAll(".project-frame"), {
        clipPath: "inset(10% 0 12% 0)", y: 10, opacity: 0.3,
      }, {
        clipPath: "inset(0% 0 0% 0)", y: 0, opacity: 1, clearProps: "clipPath", duration: 0.58,
      })
      .from(visual.querySelectorAll(".mobile-gallery-controls button, .mobile-gallery-controls [role='status']"), {
        y: 6, opacity: 0, stagger: 0.055, duration: 0.3,
      }, 0.19)
  }

  return cleanupHero
}
