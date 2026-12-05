type ExperienceEntry = {
  id: string
  role: string
  company: string
  location: string
  start: { label: string; dateTime: string }
  end: { label: string; dateTime: string }
  contributions: string[]
  technologies: string[]
}

export const experience: ExperienceEntry[] = [
  {
    id: "gully-system",
    role: "Software Developer Intern",
    company: "Gully System Pvt. Ltd.",
    location: "Bengaluru, India",
    start: { label: "August 2025", dateTime: "2025-08" },
    end: { label: "December 2025", dateTime: "2025-12" },
    contributions: [
      "Developed and maintained REST APIs using FastAPI for web applications.",
      "Developed backend endpoints and services based on customer and seller requirements.",
      "Integrated backend services with frontend components using HTML and Jinja templates to support seamless user interactions.",
      "Worked with Supabase-hosted PostgreSQL and relational database structures.",
      "Collaborated with developers using Git-based workflows in an Agile development environment.",
    ],
    technologies: ["Python", "FastAPI", "REST APIs", "PostgreSQL", "Supabase", "Jinja2", "Git", "Agile"],
  },
]
