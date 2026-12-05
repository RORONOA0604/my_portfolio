import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function addCountUp(timeline: gsap.core.Timeline, element: HTMLElement, at: number) {
  timeline.fromTo(element, { textContent: 0 }, {
    textContent: Number(element.dataset.beyondCount),
    snap: { textContent: Number(element.dataset.beyondStep) },
    duration: 0.75,
    ease: "power2.out",
    immediateRender: false,
  }, at)
}

function createReveal(trigger: HTMLElement) {
  return gsap.timeline({
    defaults: { duration: 0.42, ease: "power2.out" },
    scrollTrigger: { trigger, start: "clamp(top 88%)", once: true },
  })
}

function revealCards(trigger: HTMLElement, cards: HTMLElement[]) {
  const timeline = createReveal(trigger)
  const stagger = 0.12

  timeline.from(cards, { opacity: 0, y: 14, stagger }, 0)
  cards.forEach((card, index) => {
    const number = card.querySelector<HTMLElement>("[data-beyond-count]")
    if (number) addCountUp(timeline, number, index * stagger + 0.1)
  })
}

function revealStackedCards(cards: HTMLElement[], context: gsap.Context) {
  gsap.set(cards, { opacity: 0, y: 12 })

  ScrollTrigger.batch(cards, {
    start: "clamp(top 88%)",
    interval: 0.08,
    once: true,
    onEnter: (visibleCards) => context.add(() => {
      const timeline = gsap.timeline({ defaults: { duration: 0.42, ease: "power2.out" } })
      const stagger = 0.1

      timeline.to(visibleCards, { opacity: 1, y: 0, stagger }, 0)
      visibleCards.forEach((card, index) => {
        const number = card.querySelector<HTMLElement>("[data-beyond-count]")
        if (number) addCountUp(timeline, number, index * stagger + 0.1)
      })
    }),
  })
}

export function initBeyondProjectsAnimation() {
  const section = document.getElementById("beyond-projects")
  if (!section) return () => {}

  const media = gsap.matchMedia(section)
  media.add({
    motion: "(prefers-reduced-motion: no-preference)",
    desktop: "(min-width: 768px)",
  }, (context) => {
    if (!context.conditions?.motion) return

    for (const grid of section.querySelectorAll<HTMLElement>("[data-beyond-grid]")) {
      const cards = [...grid.querySelectorAll<HTMLElement>("[data-beyond-card]")]
      if (context.conditions.desktop) {
        revealCards(grid, cards)
      } else {
        revealStackedCards(cards, context)
      }
    }

    const academic = section.querySelector<HTMLElement>("[data-beyond-education]")
    if (!academic) return

    const timeline = createReveal(academic)
    timeline
      .from(academic.querySelectorAll("[data-beyond-connector]"), { scaleY: 0 }, 0)
      .from(academic.querySelectorAll("[data-beyond-text]"), { opacity: 0, y: 10, stagger: 0.09 }, 0.12)
      .from(academic.querySelectorAll("[data-beyond-meter]"), { scaleX: 0, duration: 0.75 }, 0.4)

    const grade = academic.querySelector<HTMLElement>("[data-beyond-count]")
    if (grade) addCountUp(timeline, grade, 0.4)
  })

  ScrollTrigger.refresh()
  return () => media.revert()
}
