import { projectCaseStudies, type ProjectCaseStudy } from "./projectCaseStudies"

export type Project = {
  number: string
  title: string
  category: string
  description: string
  stack: string[]
  github: string
  images: { src: string; alt: string; mobileSrc?: string }[]
  caseStudy: ProjectCaseStudy
}

import kisanLanding from "../assets/projects/kisan/landing.png"
import kisanMarketplace from "../assets/projects/kisan/marketplace.png"
import kisanLandingMobile from "../assets/projects/kisan/landing-mobile.jpg"
import kisanMarketplaceMobile from "../assets/projects/kisan/marketplace-mobile.jpg"
import kisanAdmin from "../assets/projects/kisan/admin.png"
import learningDashboard from "../assets/projects/contextual-learning/dashboard.jpg"
import learningCourses from "../assets/projects/contextual-learning/courses.jpg"
import learningNotes from "../assets/projects/contextual-learning/notes.jpg"
import learningDiscover from "../assets/projects/contextual-learning/discover.jpg"
import aslAlphabetCover from "../assets/projects/asl-learner/alphabet-cover.jpg"
import aslWebcamPractice from "../assets/projects/asl-learner/webcam-practice.jpg"
import aslFingerspelling from "../assets/projects/asl-learner/fingerspelling.jpg"
import dynamicPortfolioCover from "../assets/projects/dynamic-portfolio/dashboard-cover.png"
import dynamicPortfolioHoldings from "../assets/projects/dynamic-portfolio/sector-holdings.png"
import dynamicPortfolioValuation from "../assets/projects/dynamic-portfolio/valuation.png"

export const projects: Project[] = [
  {
    number: "01",
    title: "KISAN VAAHAN",
    category: "AGRICULTURAL MARKETPLACE",
    description:
      "A role-aware agricultural marketplace connecting farmers, buyers, and administrators through a FastAPI backend and PostgreSQL data layer.",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "JWT"],
    github: "https://github.com/RORONOA0604/Kisan-Vaahan",
    caseStudy: projectCaseStudies.kisan,
    images: [
      { src: kisanLanding, mobileSrc: kisanLandingMobile, alt: "Kisan Vaahan landing page" },
      { src: kisanMarketplace, mobileSrc: kisanMarketplaceMobile, alt: "Kisan Vaahan marketplace" },
      { src: kisanAdmin, alt: "Kisan Vaahan admin dashboard" },
    ],
  },
  {
    number: "02",
    title: "AI-Powered Contextual Learning Assistant",
    category: "AI LEARNING PLATFORM",
    description:
      "Ask questions while watching YouTube and NPTEL lectures and get answers grounded in the video transcript through retrieval-augmented generation. Save explanations as study notes, track course progress, and discover recommended resources.",
    stack: ["React", "Express", "MongoDB", "Python", "Gemini", "RAG"],
    github: "https://github.com/aBhishek-jAm/context-api-learning",
    caseStudy: projectCaseStudies.contextualLearning,
    images: [
      { src: learningDashboard, alt: "Lecture player beside the contextual AI assistant" },
      { src: learningCourses, alt: "Course dashboard with progress tracking" },
      { src: learningNotes, alt: "Saved explanations organized as study notes" },
      { src: learningDiscover, alt: "Recommended learning resources" },
    ],
  },
  {
    number: "03",
    title: "ASL Learner App",
    category: "SIGN LANGUAGE LEARNING",
    description:
      "Practice American Sign Language letters and words with webcam-based recognition. An advanced exercise turns typed text into a sequence of fingerspelling images.",
    stack: ["Python", "Flask", "OpenCV", "MediaPipe", "Keras"],
    github: "https://github.com/RORONOA0604/ASL_App",
    caseStudy: projectCaseStudies.asl,
    images: [
      { src: aslAlphabetCover, alt: "ASL reference photos for the letters A, S, and L" },
      { src: aslWebcamPractice, alt: "Illustrated webcam practice exercise matching a hand sign to the letter A" },
      { src: aslFingerspelling, alt: "Illustrated conversion of typed text into a sequence of fingerspelling photos" },
    ],
  },
  {
    number: "04",
    title: "Dynamic Portfolio",
    category: "INVESTMENT DASHBOARD",
    description:
      "Track stock holdings by sector and see portfolio weights, present value, and gains or losses. The dashboard combines Yahoo Finance prices with Google Finance earnings and P/E data.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    github: "https://github.com/RORONOA0604/Dynamic_portfolio",
    caseStudy: projectCaseStudies.dynamicPortfolio,
    images: [
      { src: dynamicPortfolioCover, alt: "Illustration of portfolio metrics and holdings grouped by sector" },
      { src: dynamicPortfolioHoldings, alt: "Example sector holdings with quantity, investment, value, and portfolio weight" },
      { src: dynamicPortfolioValuation, alt: "Example valuation and gains alongside the sources of price and earnings data" },
    ],
  },
]
