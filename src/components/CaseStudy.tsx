import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import type { Project } from "../data"
import { Pipeline } from "./Pipeline"

export function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
      prev?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      className="sheet-backdrop"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.article
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`cs-${project.id}`}
        layoutId={`card-${project.id}`}
        style={{ ["--hue" as string]: project.hue }}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="sheet-close" onClick={onClose} aria-label="Close case study">
          ×
        </button>
        <p className="eyebrow">{project.context}</p>
        <h2 id={`cs-${project.id}`}>{project.title}</h2>
        <p className="lead">{project.tagline}</p>
        <ul className="chips">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        {project.pipeline && (
          <section>
            <h3>How it flows</h3>
            <Pipeline steps={project.pipeline} hue={project.hue} />
          </section>
        )}

        <section>
          <h3>The problem</h3>
          <p>{project.problem}</p>
        </section>
        <section>
          <h3>What I built</h3>
          <ul className="list">
            {project.approach.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Outcome</h3>
          <ul className="list">
            {project.outcome.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      </motion.article>
    </motion.div>
  )
}
