import { useEffect, useState, type PointerEvent } from "react"
import { AnimatePresence, motion } from "motion/react"
import { FluidCanvas } from "./components/FluidCanvas"
import { CaseStudy } from "./components/CaseStudy"
import { experience, profile, projects, skills, type Project } from "./data"

type Theme = "dark" | "light"

const WORDS = ["interfaces", "design systems", "micro-frontends", "AI products"]

function initialTheme(): Theme {
  const saved = localStorage.getItem("theme")
  if (saved === "dark" || saved === "light") return saved
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"
}

/** Cards light up where the cursor is: the glow position is two CSS variables. */
function trackGlow(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
}

const YEAR = new Date().getFullYear()
const ease = [0.22, 1, 0.36, 1] as const
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease },
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [word, setWord] = useState(0)
  const [open, setOpen] = useState<Project | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem("theme", theme)
  }, [theme])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <>
      <FluidCanvas theme={theme} />

      <a className="skip" href="#work">
        Skip to work
      </a>

      <header className="nav">
        <a href="#top" className="brand" aria-label="Home">
          EP<span>.</span>
        </a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          <span className={`orb ${theme}`} />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <motion.p className="eyebrow" {...reveal}>
            {profile.role} · {profile.location}
          </motion.p>
          <motion.h1 {...reveal} transition={{ duration: 0.6, ease, delay: 0.1 }}>
            I build fluid{" "}
            <span className="rotator">
              <em key={WORDS[word]}>{WORDS[word]}</em>
            </span>
            that scale.
          </motion.h1>
          <motion.p className="intro" {...reveal} transition={{ duration: 0.6, ease, delay: 0.2 }}>
            I'm {profile.name}, a frontend engineer with 4+ years on enterprise SaaS at Facilio. I own
            frontend architecture, design systems and micro-frontends, lead feature delivery and code
            review, and build AI products end to end.
          </motion.p>
          <motion.div className="cta" {...reveal} transition={{ duration: 0.6, ease, delay: 0.3 }}>
            <a className="btn primary" href="#work">
              See the work
            </a>
            <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé (PDF)
            </a>
          </motion.div>
          <p className="hint" aria-hidden="true">
            Move your cursor — the background is a live WebGL fluid.
          </p>
        </section>

        <section id="work" className="block">
          <motion.h2 {...reveal}>Selected work</motion.h2>
          <div className="grid">
            {projects.map((p, i) => (
              <motion.button
                key={p.id}
                layoutId={`card-${p.id}`}
                className={`card ${i < 2 ? "wide" : ""}`}
                style={{ ["--hue" as string]: p.hue }}
                onPointerMove={trackGlow}
                onClick={() => setOpen(p)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease, delay: (i % 3) * 0.08 }}
              >
                <span className="blob" aria-hidden="true" />
                <span className="card-context">{p.context}</span>
                <span className="card-title">{p.title}</span>
                <span className="card-tagline">{p.tagline}</span>
                {p.pipeline && i === 0 && (
                  <span className="card-flow" aria-hidden="true">
                    {p.pipeline.map((step, n) => (
                      <span key={step.label} style={{ ["--n" as string]: n }}>
                        {step.label}
                      </span>
                    ))}
                  </span>
                )}
                <span className="card-stack">{p.stack.slice(0, 4).join(" · ")}</span>
                <span className="card-open">Read case study →</span>
              </motion.button>
            ))}
          </div>
        </section>

        <section id="experience" className="block">
          <motion.h2 {...reveal}>Experience</motion.h2>
          <ol className="timeline">
            {experience.map((job) => (
              <motion.li key={job.company} {...reveal}>
                <div className="when">{job.period}</div>
                <div>
                  <h3>
                    {job.role} <span>· {job.company}</span>
                  </h3>
                  <ul className="list">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>

        <section id="skills" className="block">
          <motion.h2 {...reveal}>Toolkit</motion.h2>
          <div className="skills">
            {skills.map((s) => (
              <motion.div key={s.group} className="skill-group" {...reveal}>
                <h3>{s.group}</h3>
                <ul className="chips">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="block contact">
          <motion.h2 {...reveal}>
            Let's build something <em>fluid</em>.
          </motion.h2>
          <motion.p {...reveal}>Open to Lead Frontend and Senior Frontend roles.</motion.p>
          <motion.div className="cta" {...reveal}>
            <a className="btn primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            {profile.linkedin && (
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
          </motion.div>
        </section>
      </main>

      <footer className="footer">
        <span>
          © {YEAR} {profile.name}
        </span>
        <span>React 19 · TypeScript · Vite · WebGL</span>
      </footer>

      <AnimatePresence>{open && <CaseStudy project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  )
}
