import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { PencilCanvas } from "./components/PencilCanvas"
import { Logo } from "./components/Logo"
import { CaseStudy } from "./components/CaseStudy"
import { Arrow, Circled, Hatch, SketchDefs, Squiggle, Star, Underline } from "./components/Sketch"
import { experience, profile, projects, skills, type Project } from "./data"

type Theme = "light" | "dark"

const WORDS = ["design systems", "micro-frontends", "AI products", "fast interfaces"]
const TILTS = [-0.6, 0.5, -0.3, 0.4, -0.5, 0.3]
const YEAR = new Date().getFullYear()

function initialTheme(): Theme {
  const saved = localStorage.getItem("theme")
  return saved === "dark" || saved === "light" ? saved : "light"
}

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
      <SketchDefs />
      <PencilCanvas />

      <a className="skip" href="#work">
        Skip to work
      </a>

      <header className="top">
        <a href="#top" className="brand" aria-label="Home">
          <Logo />
        </a>
        <a className="mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Toolkit</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="theme-toggle rough"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "paper" : "blackboard"} theme`}
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <Star className="d-star-1" />
          <Squiggle className="d-squiggle-1" />
          <Hatch className="d-hatch-1" />

          <motion.h1 {...reveal}>
            <span className="line">
              Hi, I'm{" "}
              <span className="avatar rough">
                <img src="/avatar.jpg" alt="Portrait of Elavarasan" width="400" height="400" />
                <span className="avatar-note" aria-hidden="true">
                  that's me!
                  <Arrow className="avatar-arrow" delay={0.9} />
                </span>
              </span>{" "}
              Elavarasan!
            </span>
            <span className="line">
              <span className="soft">I'm a</span> Frontend Engineer <span className="soft">at</span>
            </span>
            <span className="line">
              <span className="accent">
                <Underline delay={0.7}>Facilio.</Underline>
              </span>
              <span className="pill rough">
                <span className="pulse" aria-hidden="true" />
                Open to work
              </span>
            </span>
          </motion.h1>

          <motion.p className="scribble-note" {...reveal} transition={{ duration: 0.6, ease, delay: 0.25 }}>
            I sketch, then ship{" "}
            <span className="rotator">
              <em key={WORDS[word]}>{WORDS[word]}</em>
            </span>
          </motion.p>

          <motion.p className="intro" {...reveal} transition={{ duration: 0.6, ease, delay: 0.3 }}>
            4+ years on enterprise SaaS. I own frontend architecture, design systems and micro-frontends, lead
            feature delivery and code review, and build AI products end to end. Also available for independent
            projects: idea, design, build and launch.
          </motion.p>

          <motion.div className="cta" {...reveal} transition={{ duration: 0.6, ease, delay: 0.4 }}>
            <a className="btn primary rough" href="#work">
              See the work
            </a>
            <a className="btn rough" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé (PDF)
            </a>
          </motion.div>
        </section>

        <section id="work" className="block">
          <div className="heading">
            <motion.h2 {...reveal}>
              <Underline>Selected work</Underline>
            </motion.h2>
            <p className="hand" aria-hidden="true">
              tap a card for the full story
              <Arrow className="heading-arrow" />
            </p>
          </div>
          <div className="grid">
            {projects.map((p, i) => (
              <motion.button
                key={p.id}
                layoutId={`card-${p.id}`}
                className={`card rough ${i === 0 ? "feature" : ""} ${p.wide ? "wide" : ""}`}
                style={{ ["--hue" as string]: p.hue }}
                onClick={() => setOpen(p)}
                initial={{ opacity: 0, y: 30, rotate: TILTS[i % TILTS.length] }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ rotate: 0, x: -4, y: -4, transition: { duration: 0.25, ease } }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease, delay: (i % 3) * 0.08 }}
              >
                <span className="tape" aria-hidden="true" />
                <span className="card-context">
                  <mark>{p.context}</mark>
                </span>
                <span className="card-title">{p.title}</span>
                <span className="card-tagline">{p.tagline}</span>
                {p.pipeline && (i === 0 || p.wide) && (
                  <span className="card-flow" aria-hidden="true">
                    {p.pipeline.map((step, n) => (
                      <span key={step.label} className="rough" style={{ ["--n" as string]: n }}>
                        {step.label}
                      </span>
                    ))}
                  </span>
                )}
                <span className="card-stack">{p.stack.slice(0, 4).join("  /  ")}</span>
                <span className="card-open">Read case study →</span>
              </motion.button>
            ))}
          </div>
        </section>

        <section id="experience" className="block">
          <div className="heading">
            <motion.h2 {...reveal}>
              <Underline>Experience</Underline>
            </motion.h2>
          </div>
          <ol className="timeline">
            {experience.map((job) => (
              <motion.li key={job.company} {...reveal}>
                <div className="when hand">{job.period}</div>
                <div className="job rough">
                  <h3>
                    {job.role} <span>@ {job.company}</span>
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
          <div className="heading">
            <motion.h2 {...reveal}>
              <Underline>Toolkit</Underline>
            </motion.h2>
            <Star className="d-star-2" />
          </div>
          <div className="skills">
            {skills.map((s) => (
              <motion.div key={s.group} className="skill-group" {...reveal}>
                <h3 className="hand">{s.group}</h3>
                <ul className="chips">
                  {s.items.map((it) => (
                    <li key={it} className="rough">
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="block contact">
          <Squiggle className="d-squiggle-2" />
          <motion.h2 {...reveal}>
            Let's draw up something <Circled>great</Circled>.
          </motion.h2>
          <motion.p className="hand" {...reveal}>
            Open to Lead Frontend roles, and to independent projects I can deliver end to end
          </motion.p>
          <motion.div className="cta" {...reveal}>
            <a className="btn primary rough" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn rough" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            {profile.linkedin && (
              <a className="btn rough" href={profile.linkedin} target="_blank" rel="noreferrer">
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
        <span className="hand">drawn in React 19, TypeScript &amp; SVG</span>
      </footer>

      <AnimatePresence>{open && <CaseStudy project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  )
}
