export type Project = {
  number: string
  title: string
  category: string
  description: string
  stack: string[]
  github: string
  images: string[]
}

import kisanLanding from "../assets/projects/kisan/landing.png"
import kisanMarketplace from "../assets/projects/kisan/marketplace.png"
import kisanAdmin from "../assets/projects/kisan/admin.png"

export const projects: Project[] = [
  {
    number: "01",
    title: "KISAN VAAHAN",
    category: "AGRICULTURAL MARKETPLACE",
    description:
      "A role-aware agricultural marketplace connecting farmers, buyers, and administrators through a FastAPI backend and PostgreSQL data layer.",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "JWT"],
    github: "https://github.com/RORONOA0604/Kisan-Vaahan",
    images: [
      kisanLanding,
      kisanMarketplace,
      kisanAdmin,
    ],
  },
]