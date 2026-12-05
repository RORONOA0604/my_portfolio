import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function initExperienceAnimation() {
  const section = document.getElementById("experience")
  if (!section) return () => {}

  const media = gsap.matchMedia(section)
  media.add("(prefers-reduced-motion: no-preference)", (context) => {
    const heading = section.querySelector("#experience-title")
    if (!heading) return

    gsap.timeline({ scrollTrigger: { trigger: heading, start: "clamp(top 88%)", once: true } })
      .from("#experience-title span", { yPercent: 110, duration: 0.62, ease: "power3.out" })
      .from(".experience-subtitle", { y: 8, opacity: 0, duration: 0.42, ease: "power2.out" }, 0.24)

    for (const entry of section.querySelectorAll(".experience-entry")) {
      const track = entry.querySelector(".experience-track")
      const fill = track?.firstElementChild
      const stack = entry.querySelector(".experience-stack")

      if (track && fill) {
        gsap.from(fill, {
          scaleY: 0, ease: "none",
          scrollTrigger: { trigger: track, start: "clamp(top 84%)", end: "bottom 74%", scrub: 0.2 },
        })
      }

      gsap.from(entry.querySelectorAll("[data-experience-detail]"), {
        y: 10, opacity: 0, duration: 0.42, stagger: 0.075, ease: "power2.out",
        scrollTrigger: { trigger: entry, start: "clamp(top 86%)", once: true },
      })

      const contributions = entry.querySelectorAll(".experience-contributions li")
      gsap.set(contributions, { y: 9, opacity: 0 })
      ScrollTrigger.batch(contributions, {
        start: "clamp(top 89%)", interval: 0.08, once: true,
        onEnter: (visible) => context.add(() => {
          gsap.to(visible, { y: 0, opacity: 1, duration: 0.39, stagger: 0.07, ease: "power2.out" })
        }),
      })

      if (stack) {
        gsap.from(stack.querySelectorAll("li"), {
          y: 6, opacity: 0, duration: 0.32, stagger: 0.045, ease: "power2.out",
          scrollTrigger: { trigger: stack, start: "clamp(top 90%)", once: true },
        })
      }
    }
  })

  return () => media.revert()
}
