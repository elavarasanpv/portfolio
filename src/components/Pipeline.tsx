import { useEffect, useState } from "react"
import { motion } from "motion/react"

type Step = { label: string; detail: string }

/** Steps through a pipeline; auto-advances until the user picks a step. */
export function Pipeline({ steps, hue }: { steps: Step[]; hue: string }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 2200)
    return () => clearInterval(id)
  }, [auto, steps.length])

  return (
    <div className="pipeline" style={{ ["--hue" as string]: hue }}>
      <ol className="pipeline-track">
        {steps.map((s, i) => (
          <li key={s.label}>
            <button
              type="button"
              className={i === active ? "on" : i < active ? "done" : ""}
              aria-current={i === active ? "step" : undefined}
              onClick={() => {
                setAuto(false)
                setActive(i)
              }}
            >
              <span className="dot">{i + 1}</span>
              <span className="lbl">{s.label}</span>
            </button>
          </li>
        ))}
        <motion.span
          className="pipeline-fill"
          aria-hidden="true"
          animate={{ scaleX: steps.length > 1 ? active / (steps.length - 1) : 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </ol>
      <motion.p
        key={active}
        className="pipeline-detail"
        aria-live="polite"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {steps[active].detail}
      </motion.p>
    </div>
  )
}
