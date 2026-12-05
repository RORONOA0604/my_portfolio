export type ProjectCaseStudy = {
  overview: string
  problem: string
  challenges: { challenge: string; solution: string }[]
  technologyGroups: { label: string; technologies: string[] }[]
  features: string[]
  workflow?: string[]
  outcomes?: string[]
}

export const projectCaseStudies = {
  kisan: {
    overview: "An agricultural marketplace where farmers list products and buyers discover and order them.",
    problem: "Farmers need a way to sell agricultural products online, while buyers need one place to find and purchase them.",
    challenges: [
      { challenge: "Separate farmer, buyer, and administrator permissions", solution: "Created role-specific workflows for product management, purchasing, and administrative approval." },
      { challenge: "Model relationships between users, products, carts, and orders", solution: "Used SQLAlchemy declarative models and request-scoped sessions with Supabase-hosted PostgreSQL. The connection uses a database URL or environment settings, with SSL required by default." },
      { challenge: "Protect authenticated operations", solution: "Accepted OAuth2 password-form login, verified hashed passwords, and issued JWT access and refresh tokens. Protected routes use FastAPI bearer-token dependencies." },
      { challenge: "Connect frontend pages to backend services", solution: "Built REST endpoints and integrated backend functionality into Jinja templates." },
    ],
    technologyGroups: [
      { label: "Frontend", technologies: ["HTML", "CSS", "JavaScript", "Jinja2"] },
      { label: "Backend", technologies: ["Python", "FastAPI"] },
      { label: "Database", technologies: ["PostgreSQL", "Supabase", "SQLAlchemy", "psycopg2"] },
      { label: "Authentication", technologies: ["OAuth2 password form", "JWT", "python-jose", "Passlib"] },
    ],
    features: ["Registration and sign-in", "Farmer, buyer, and administrator roles", "Product management and approval", "Cart and order management", "Order tracking"],
    workflow: ["Authentication", "Role-based access", "Manage or discover products", "Cart", "Order processing"],
  },
  contextualLearning: {
    overview: "An AI learning assistant that answers questions using the content of educational videos.",
    problem: "Learners often have to leave a lecture or search elsewhere to clarify what the instructor just covered.",
    challenges: [
      { challenge: "Keep answers specific to the lecture", solution: "Loaded the full transcript for the selected video from MongoDB and sent it with the learner's question to Gemini 2.5 Flash." },
      { challenge: "Preserve timestamps and avoid refetching captions", solution: "Grouped YouTube caption segments into timestamped chunks and reused the saved MongoDB record on subsequent requests." },
      { challenge: "Return answers in a format the learning UI can use", solution: "Requested structured JSON containing the answer, assessed learning level, and resource recommendations." },
    ],
    technologyGroups: [
      { label: "Frontend", technologies: ["React", "Vite", "Tailwind CSS"] },
      { label: "Backend", technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose"] },
      { label: "Transcript ingestion", technologies: ["youtube-transcript", "Timestamped chunks"] },
      { label: "AI generation", technologies: ["Google Gemini", "gemini-2.5-flash"] },
    ],
    features: ["Video transcript processing", "Context-aware question answering", "Learning-level assessment and resource recommendations", "Saved learning notes", "Course progress tracking"],
    workflow: ["YouTube captions", "Timestamped chunks", "MongoDB storage", "Learner question", "Load full transcript", "Gemini 2.5 Flash", "Structured response"],
  },
  asl: {
    overview: "An interactive American Sign Language learning app that uses a webcam and gesture recognition to give learners feedback.",
    problem: "Static learning material offers limited feedback on whether a learner is performing a sign correctly.",
    challenges: [
      { challenge: "Extract useful hand features from webcam frames", solution: "Used MediaPipe to track 21 landmarks and prepare 63 coordinate features per hand." },
      { challenge: "Classify gestures from live input", solution: "Passed the hand landmark features to trained Keras models and returned the predicted sign." },
      { challenge: "Support different learning levels", solution: "Separated alphabet and word recognition into beginner and intermediate exercises." },
    ],
    technologyGroups: [
      { label: "Backend", technologies: ["Python", "Flask"] },
      { label: "Computer vision", technologies: ["OpenCV", "MediaPipe"] },
      { label: "Machine learning", technologies: ["TensorFlow", "Keras"] },
    ],
    features: ["Live webcam recognition", "Alphabet practice", "Word practice", "Prediction-based feedback"],
    workflow: ["Webcam input", "Frame processing", "Hand landmarks", "Feature preparation", "Model prediction", "Recognition feedback"],
    outcomes: ["Finalist at the Srinivas University Hackathon", "GNIT National-Level Hackathon finalist, Top 5 in theme"],
  },
  dynamicPortfolio: {
    overview: "A full-stack dashboard that combines portfolio holdings and market data to calculate investment performance.",
    problem: "Investors need one place to see their holdings, current prices, financial fundamentals, and gains or losses.",
    challenges: [
      { challenge: "Source prices and fundamentals from separate providers", solution: "Integrated Yahoo Finance through yahoo-finance2 and Google Finance through browser automation." },
      { challenge: "Read dynamically rendered fundamentals", solution: "Used Playwright with headless Chromium to retrieve and parse P/E and EPS data." },
      { challenge: "Limit repeated external requests", solution: "Used in-memory caches with separate lifetimes for prices and fundamentals, plus bounded concurrency." },
      { challenge: "Keep portfolio calculations accurate", solution: "Centralized calculations in a dedicated service and checked investment totals against the original dataset." },
      { challenge: "Supply the browser runtime in production", solution: "Containerized the backend with a Playwright image that includes Chromium and its system dependencies." },
    ],
    technologyGroups: [
      { label: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { label: "Backend", technologies: ["Node.js", "TypeScript"] },
      { label: "Market data", technologies: ["Yahoo Finance", "yahoo-finance2", "Google Finance"] },
      { label: "Browser automation", technologies: ["Playwright", "Chromium"] },
      { label: "Deployment", technologies: ["Docker", "Vercel"] },
    ],
    features: ["Sector-wise grouping", "Investment and gain/loss calculations", "P/E and EPS integration", "Automatic market-data refresh", "Caching and controlled concurrency", "Responsive dashboard"],
    workflow: ["Portfolio holdings", "Market data retrieval", "Data transformation", "Financial calculations", "API response", "Next.js dashboard"],
    outcomes: ["26 holdings across six sectors", "Automatic refresh every 15 seconds", "₹15,43,060 total investment validated against the original dataset"],
  },
} satisfies Record<string, ProjectCaseStudy>
