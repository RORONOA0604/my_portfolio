import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function initHeroSequence() {
  const hero = document.querySelector<HTMLElement>(".hero")
  const content = hero?.querySelector<HTMLElement>(".hero-content")
  const identity = hero?.querySelector<HTMLElement>(".hero-identity")
  const software = hero?.querySelector<HTMLElement>(".hero-line-2")
  if (!hero || !content || !identity || !software) return () => {}

  const media = gsap.matchMedia(hero)
  media.add({
    all: "all",
    roomToPin: "(min-height: 480px) and (orientation: portrait)",
  }, ({ conditions }) => {
    const pin = Boolean(conditions?.roomToPin) && hero.offsetHeight <= window.innerHeight + 2
    const gutter = () => parseFloat(getComputedStyle(content).paddingLeft)
    const fullWordScale = () => Math.max(1, (hero.clientWidth - 2 * gutter()) / software.offsetWidth)
    const sideTravel = () => Math.min(hero.clientWidth * 0.1, 56)

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(identity, { opacity: 0, duration: 0.45 }, 0)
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
        end: () => pin ? `+=${Math.round(gsap.utils.clamp(640, 1120, hero.offsetHeight * 1.15))}` : "bottom top",
        pin,
        scrub: 0.18,
        invalidateOnRefresh: true,
      },
    })

    scroll
      .to(identity, {
        x: () => gutter() - identity.offsetLeft,
        y: () => Math.max(18, hero.offsetHeight * 0.035) - identity.offsetTop,
        scale: 0.72,
        transformOrigin: "top left",
        textAlign: "left",
        duration: 0.7,
        ease: "power2.out",
      }, 0)
      .to(".hero-description", { y: -24, opacity: 0, duration: 0.7 }, 0)
      .to(".hero-scroll", { opacity: 0, duration: 0.25 }, 0)
      .to(".hero-scroll-line", { scaleY: 0, duration: 0.3 }, 0)
      .to(".hero-line-1", { x: () => -sideTravel(), yPercent: -30, scale: 0.8, opacity: 0.35, duration: 1 }, 0.8)
      .to(".hero-line-3", { x: sideTravel, yPercent: 30, scale: 0.8, opacity: 0.35, duration: 1 }, 0.8)
      .to(software, { scale: () => 1 + (fullWordScale() - 1) * 0.7, duration: 0.8 }, 1.15)
      .to(software, { scale: fullWordScale, opacity: 0, duration: 1.2 }, 1.95)
      .to([".hero-line-1", ".hero-line-3"], { opacity: 0, duration: 0.6 }, 2.4)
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

    const visualReveal = reveal(visual, "clamp(top 89%)")
      .fromTo(visual.querySelectorAll(".project-frame"), {
        clipPath: "inset(10% 0 12% 0)", y: 10, opacity: 0.3,
      }, {
        clipPath: "inset(0% 0 0% 0)", y: 0, opacity: 1, clearProps: "clipPath", duration: 0.58,
      })
    const controls = visual.querySelectorAll(".mobile-gallery-controls button, .mobile-gallery-controls [role='status']")
    if (controls.length) {
      visualReveal.from(controls, {
        y: 6, opacity: 0, stagger: 0.055, duration: 0.3,
      }, 0.19)
    }
  }

  return cleanupHero
}
