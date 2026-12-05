type Achievement = {
  value: number
  prefix?: string
  suffix?: string
  title: string
  detail: string
}

type Certification = {
  title: string
  institution?: string
  year: number
  weeks: number
  certificateUrl?: string
}

export const achievements: Achievement[] = [
  { value: 5, suffix: "+", title: "Hackathon Finalist", detail: "Consistently securing Top 5–6 positions." },
  { value: 5, prefix: "Top ", title: "GNIT National-Level Hackathon", detail: "Finalist in my theme." },
  { value: 30, suffix: "+", title: "Students Mentored", detail: "Taught C++ fundamentals to first-year students." },
]

export const certifications: Certification[] = [
  { title: "Deep Learning", institution: "IIT Ropar", year: 2025, weeks: 12 },
  { title: "Big Data Computing", year: 2025, weeks: 8 },
  { title: "Data Science", year: 2022, weeks: 8 },
]

export const education = {
  degree: "Bachelor of Engineering (B.E.) in Computer Science",
  institution: "Sri Krishna Institute of Technology, VTU",
  startYear: 2022,
  endYear: 2026,
  cgpa: 8.5,
  maximumCgpa: 10,
}
