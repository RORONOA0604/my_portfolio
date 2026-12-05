import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { compactViewport } from "../responsive"

gsap.registerPlugin(ScrollTrigger)

export function initContactAnimation() {
  const section = document.getElementById("contact")
  if (!section) return () => {}

  const media = gsap.matchMedia(section)
  const motion = "(prefers-reduced-motion: no-preference)"

  media.add({ motion, compact: compactViewport }, ({ conditions }) => {
    if (!conditions?.motion) return
    const distance = conditions.compact ? 6 : 10
    const intro = section.querySelector(".contact-intro")
    const details = section.querySelector(".contact-details")
    const heading = section.querySelector(".contact-title")
    const pulse = section.querySelector("[data-contact-pulse]")
    const rule = document.querySelector("[data-contact-footer-rule]")

    if (heading && intro) {
      gsap.timeline({ scrollTrigger: { trigger: heading, start: "clamp(top 88%)", once: true } })
        .from(heading.querySelectorAll("[data-contact-line]"), {
          yPercent: 110, duration: 0.65, stagger: 0.1, ease: "power3.out",
        })
        .from(intro.querySelectorAll("[data-contact-reveal]"), {
          opacity: 0, y: distance, duration: 0.4, stagger: 0.08, ease: "power2.out",
        }, 0.2)
    }

    if (details) {
      gsap.from(details.querySelectorAll("[data-contact-reveal]"), {
        opacity: 0, y: distance, duration: 0.42, stagger: 0.08, ease: "power2.out",
        scrollTrigger: { trigger: details, start: "clamp(top 90%)", once: true },
      })
    }

    if (pulse) {
      const animation = gsap.fromTo(pulse, { scale: 1, opacity: 0.45 }, {
        scale: 2.5, opacity: 0, duration: 1.2, repeat: -1, repeatDelay: 0.75,
        ease: "power1.out", paused: true, immediateRender: false,
      })
      ScrollTrigger.create({
        trigger: pulse.parentElement,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) => {
          if (isActive) animation.restart()
          else animation.pause(0, true)
        },
      })
    }

    if (rule) {
      gsap.from(rule, {
        scaleX: 0, duration: 0.65, ease: "power2.out",
        scrollTrigger: { trigger: rule, start: "clamp(top 96%)", once: true },
      })
    }
  })

  media.add(`${motion} and (min-width: 1024px) and (hover: hover) and (pointer: fine)`, () => {
    const area = section.querySelector<HTMLElement>(".contact-cta-area")
    const link = area?.querySelector("[data-contact-cta]")
    if (!area || !link) return

    const moveX = gsap.quickTo(link, "x", { duration: 0.3, ease: "power2.out" })
    const moveY = gsap.quickTo(link, "y", { duration: 0.3, ease: "power2.out" })
    const listeners = new AbortController()
    const options = { signal: listeners.signal }

    area.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return
      const { left, top, width, height } = area.getBoundingClientRect()
      moveX(gsap.utils.clamp(-6, 6, (event.clientX - left - width / 2) * 0.12))
      moveY(gsap.utils.clamp(-4, 4, (event.clientY - top - height / 2) * 0.16))
    }, options)

    area.addEventListener("pointerleave", () => {
      moveX(0)
      moveY(0)
    }, options)

    return () => listeners.abort()
  })

  ScrollTrigger.refresh()
  return () => media.revert()
}
