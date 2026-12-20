export const profile = {
  name: "Elavarasan P",
  role: "Lead Frontend Engineer",
  location: "Chennai, India",
  email: "arasan10122000@gmail.com",
  github: "https://github.com/elavarasanpv",
  linkedin: "", // add your LinkedIn URL here; the link appears once it is set
  resume: "/Elavarasan_P_Lead_Frontend.pdf",
}

export type Project = {
  id: string
  title: string
  tagline: string
  stack: string[]
  hue: string
  context: string
  problem: string
  approach: string[]
  outcome: string[]
  pipeline?: { label: string; detail: string }[]
  /** Full-width card that shows its pipeline on the front. */
  wide?: boolean
}

export const projects: Project[] = [
  {
    id: "grading",
    title: "AI Answer-Sheet Grading",
    tagline: "Handwritten exam sheets in, moderated marks out.",
    stack: ["Node.js", "Postgres queue", "Gemini vision", "React 19"],
    hue: "#1fd1a5",
    context: "Paperhint · AI school management platform",
    problem:
      "Teachers spend evenings marking papers. An LLM can read handwriting and grade, but a mark a parent can dispute has to be repeatable, explainable and never invented.",
    approach: [
      "Uploads return immediately; grading runs on a Postgres-backed job queue (FOR UPDATE SKIP LOCKED) so any number of workers can share it with no Redis.",
      "Gemini vision transcribes the sheet at temperature 0, guided by the exam's own question pattern so answers line up with questions.",
      "Multiple-choice questions are scored in plain code, never by the model.",
      "Written answers are graded against a rubric: every point must quote the student's evidence, and code (not the model) adds up the marks.",
      "A second, independent AI pass moderates each award. Big disagreements are flagged for the teacher instead of guessed.",
    ],
    outcome: [
      "Retries with exponential backoff, and every step is safe to re-run",
      "Missing answers are recorded explicitly instead of silently disappearing",
      "Teacher overrides are audited with who changed what, and when",
    ],
    pipeline: [
      { label: "Upload", detail: "Original kept for OCR, compressed copy for display, private bucket with signed URLs." },
      { label: "Queue", detail: "Job row in Postgres. Claimed atomically with SKIP LOCKED plus a claim token." },
      { label: "Read", detail: "Gemini vision returns JSON answers per question, temperature 0." },
      { label: "Grade", detail: "MCQ in code; written answers via evidence-based rubric, 5 in parallel." },
      { label: "Moderate", detail: "Independent verifier re-derives the mark; large gaps go to review." },
      { label: "Review", detail: "Teacher sees flagged marks first and overrides with an audit trail." },
    ],
  },
  {
    id: "builder",
    title: "Multi-Agent Feature Builder",
    tagline: "Describe a feature in plain words, get a reviewed pull request.",
    stack: ["Node.js", "React 19", "OpenAI", "Gemini", "pgvector"],
    hue: "#7c5cff",
    context: "Paperhint · internal tooling",
    problem:
      "Non-technical teammates had a steady stream of small feature requests that waited on engineers for days.",
    approach: [
      "A pipeline of agents: planner, architect, database, backend, frontend, preview, test and review.",
      "A resumable state machine saves the shared job context after every step, with human approval gates before building and before shipping.",
      "A RAG knowledge index on pgvector gives agents the codebase's own conventions.",
      "LLM provider fallback between OpenAI and Gemini.",
    ],
    outcome: [
      "Opens draft pull requests only and has no merge rights",
      "Holds preview credentials only, so it cannot reach production",
    ],
  },
  {
    id: "paperhint",
    title: "Paperhint School Platform",
    tagline: "One app for timetables, exams, attendance, library and parents.",
    stack: ["React 19", "TypeScript", "Tailwind v4", "shadcn/ui", "Redux Toolkit", "Supabase"],
    hue: "#ff8a3d",
    context: "Co-built as one of two main engineers",
    problem: "Schools juggle spreadsheets, paper registers and WhatsApp groups for everything.",
    approach: [
      "Timetable and substitutions, attendance, exams and exam cycles, students and guardians, library and notes, circulars, leave, calendar, reports and billing.",
      "React 19 client with role-based routing, light and dark themes, TipTap rich text, KaTeX maths and PDF export.",
      "Node.js + Express API on Supabase with JWT auth and school- and role-scoped data access.",
      "AI tools for teachers: question papers from blueprints and previous papers, and a notes knowledge base.",
    ],
    outcome: ["Admin and teacher experiences in one product", "AI features built into everyday workflows"],
  },
  {
    id: "thanjozmart",
    title: "Thanjoz Mart Delivery",
    tagline: "Fresh meat and groceries delivered in rural Tamil Nadu. Four apps, built solo.",
    stack: ["React Native (Expo)", "NestJS", "Supabase", "TypeScript monorepo", "React admin"],
    hue: "#ff6b57",
    context: "Independent project · idea to launch, solo",
    wide: true,
    problem:
      "Small-town shops had no way to take orders online, and big delivery apps don't serve their area. The product needed a customer app, a shop and rider app, an admin panel and the backend behind them, working on patchy rural networks and in Tamil.",
    approach: [
      "One TypeScript monorepo (pnpm + Turborepo): customer app and partner app in React Native with Expo, admin panel in React, API in NestJS, and a shared package for schemas and rules.",
      "An order state machine shared by every app. Only the API can move an order forward, each move is validated, and every change is written to a history table.",
      "Supabase Postgres with row-level security, so customers, shops and riders can each read only their own data. 70 database migrations.",
      "Voice search in Tamil, English or a mix: the app records a clip and the server turns it into a catalogue search, with rate limits to control cost.",
      "Built for weak networks: cached data that survives restarts, live rider location with background tracking, delivery slots, offers and push notifications.",
    ],
    outcome: [
      "Customer and partner Android apps, admin panel and API, all from one codebase",
      "Designed, built, deployed and tested end to end by one person",
      "Cash on delivery and UPI, order tracking, ratings and in-app support",
    ],
    pipeline: [
      { label: "Order", detail: "Customer picks items and a delivery slot, pays by UPI or cash on delivery." },
      { label: "Shop", detail: "The nearest shop is assigned and accepts; the customer can still cancel until then." },
      { label: "Pack", detail: "Shop cuts, weighs and packs. Groceries skip straight to ready." },
      { label: "Rider", detail: "A rider is assigned and can be re-assigned by admin if needed." },
      { label: "On the way", detail: "Live location is shared with the customer on a map." },
      { label: "Delivered", detail: "Order closes; failed deliveries, returns and refunds have their own paths." },
    ],
  },
  {
    id: "mfe",
    title: "Micro-Frontend Platform",
    tagline: "Ship product modules independently inside one host app.",
    stack: ["Vite", "Module Federation", "Vue.js", "TypeScript"],
    hue: "#3da9ff",
    context: "Facilio · enterprise facilities SaaS",
    problem: "One large frontend meant every module waited on one build and one release.",
    approach: [
      "Owned the frontend architecture for a host app that loads independently built modules at runtime.",
      "Defined how shared dependencies are loaded so modules stay small and versions don't clash.",
    ],
    outcome: ["Modules ship without rebuilding the whole product", "Faster dev server and builds on Vite"],
  },
  {
    id: "dsm",
    title: "Cross-Framework Design System",
    tagline: "One component library for Vue and React apps.",
    stack: ["Stencil", "Web Components", "Vue.js", "React", "Theming"],
    hue: "#ff5c8a",
    context: "Facilio",
    problem: "Vue and React products each rebuilt the same buttons, tables and forms, and drifted apart.",
    approach: [
      "Built Stencil web components that run natively in both frameworks.",
      "Responsive layouts and full theming through design tokens.",
      "Accessibility (WCAG) and RTL support built into the components.",
    ],
    outcome: ["One consistent UI across products", "Less repeated component work across teams"],
  },
  {
    id: "viewer",
    title: "3D Space Viewer",
    tagline: "Walk through a customer's building in the browser.",
    stack: ["Autodesk Viewer API", "Vue.js", "TypeScript"],
    hue: "#ffd84d",
    context: "Facilio",
    problem: "Facility teams needed to see assets and spaces in context, not as rows in a table.",
    approach: [
      "Built custom 3D space viewers on the Autodesk Viewer API.",
      "Added on-screen markups, annotations and layer controls.",
    ],
    outcome: ["Interactive building views for client facilities"],
  },
]

export const experience = [
  {
    company: "Facilio",
    role: "Software Developer, Frontend (L3)",
    period: "June 2022 – Present",
    points: [
      "Owned frontend architecture for a micro-frontend platform built on Vite and Module Federation.",
      "Built and maintain a Stencil design system used by Vue and React apps.",
      "Lead feature delivery and review code for the frontend team.",
      "Led accessibility (WCAG), i18n with Tolgee, and full RTL support.",
      "Cut client-reported issues by 30% by fixing complex production bugs.",
    ],
  },
  {
    company: "Thanjoz Mart",
    role: "Independent Developer, Mobile and Full-Stack",
    period: "2026",
    points: [
      "Built a delivery platform solo: two React Native apps, a React admin panel and a NestJS API.",
      "Owned everything from product design and database schema to deployment and field testing.",
    ],
  },
  {
    company: "Paperhint",
    role: "Co-builder, Full-Stack and AI",
    period: "2026",
    points: [
      "Built the React 19 web client and Node.js API for a school management platform.",
      "Designed the AI grading pipeline and the multi-agent feature builder.",
    ],
  },
]

export const skills = [
  { group: "Frontend", items: ["React 19", "Vue.js", "TypeScript", "Stencil", "Redux Toolkit", "Tailwind v4", "shadcn/ui"] },
  { group: "Architecture", items: ["Micro-frontends", "Module Federation", "Design systems", "Vite", "State management"] },
  { group: "Quality", items: ["WCAG 2.2", "i18n and RTL", "Core Web Vitals", "Code review", "CI/CD"] },
  { group: "AI", items: ["LLM integration", "Multi-agent pipelines", "RAG / pgvector", "Gemini", "OpenAI", "Claude Code"] },
  { group: "Mobile", items: ["React Native", "Expo", "Expo Router", "Push notifications", "Maps and live location"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Express", "Supabase", "PostgreSQL", "WebSockets"] },
]
