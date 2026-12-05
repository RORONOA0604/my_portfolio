import { useEffect } from "react"
import gsap from "gsap"
import { initHeroAnimation } from "./animations/hero"
import { initProjectsAnimation } from "./animations/projects"
import Process from "./components/Process"
import { initProcessAnimation } from "./animations/process"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import { initExperienceAnimation } from "./animations/experience"
import BeyondProjects from "./components/BeyondProjects"
import { initBeyondProjectsAnimation } from "./animations/beyondProjects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import { initContactAnimation } from "./animations/contact"
import { initMobileAnimation } from "./animations/mobile"
import MobileNavigation from "./components/MobileNavigation"
import ResumeDownload from "./components/ResumeDownload"
import { compactViewport } from "./responsive"
import "./responsive.css"
function App() {
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add("(min-width: 1024px)", () => {
      const cleanupHero = initHeroAnimation()
      const cleanupProcess = initProcessAnimation()
      const cleanupProjects = initProjectsAnimation()

      return () => {
        cleanupHero()
        cleanupProcess()
        cleanupProjects()
      }
    })
    media.add(`${compactViewport} and (prefers-reduced-motion: no-preference)`, initMobileAnimation)

    const cleanupExperience = initExperienceAnimation()
    const cleanupBeyondProjects = initBeyondProjectsAnimation()
    const cleanupContact = initContactAnimation()

    return () => {
      cleanupContact()
      cleanupBeyondProjects()
      cleanupExperience()
      media.revert()
    }
  }, [])

  return (
    <>
    <MobileNavigation />
    <main id="page-start" tabIndex={-1}>
      <section className="hero">
        <div className="hero-background" />

        <div className="hero-content">
          <div className="hero-identity">
            <p className="hero-name">RAJATH K R</p>
            <p className="hero-role">SOFTWARE DEVELOPER</p>
          </div>

          <div className="hero-statement">
            <h1 className="hero-title">
              <span className="hero-line hero-line-1">I BUILD</span>
              <span className="hero-line hero-line-2">SOFTWARE</span>
              <span className="hero-line hero-line-3">THAT SHIPS.</span>
            </h1>
          </div>

          <div className="hero-description">
            <p>
              I build thoughtful software, from interfaces to intelligent
              systems
            </p>
          </div>

          <ResumeDownload className="hero-resume" />

          <div className="hero-scroll">
            <span>SCROLL TO EXPLORE</span>
            <span className="hero-scroll-line" />
          </div>
        </div>
      </section>

      <Process />
      <Projects />
      <Experience />
      <BeyondProjects />
      <Contact />
    </main>
    <Footer />
    </>
  )
}

export default App
