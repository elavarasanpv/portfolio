import { motion } from "motion/react"
import type { CSSProperties, ReactNode } from "react"

/**
 * Hand-drawn building blocks. Strokes "draw themselves" by animating
 * pathLength when they scroll into view.
 */

const draw = (delay = 0, duration = 0.9) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration, delay, ease: [0.65, 0, 0.35, 1] as const },
})

/**
 * SVG filters used from CSS:
 *  #rough  wobbles straight borders so they look inked by hand
 *  #pencil breaks strokes up like graphite on paper
 */
export function SketchDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" />
        </filter>
        <filter id="pencil" x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.2" />
        </filter>
      </defs>
    </svg>
  )
}

/** Two-pass scribbled underline that sits under its children. */
export function Underline({ children, delay = 0.2 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="sk-underline">
      {children}
      <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M3 11 C 50 3, 92 17, 142 8 S 242 4, 297 10" {...draw(delay)} />
        <motion.path d="M12 16 C 82 10, 182 18, 288 13" {...draw(delay + 0.35, 0.6)} />
      </svg>
    </span>
  )
}

/** A loose pencil loop around a word. */
export function Circled({ children, delay = 0.3 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="sk-circled">
      {children}
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M24 44 C 20 14, 82 5, 132 8 C 184 11, 198 31, 187 51 C 174 75, 82 79, 40 68 C 6 59, 9 28, 50 14"
          {...draw(delay, 1.1)}
        />
      </svg>
    </span>
  )
}

export function Arrow({ className, style, delay = 0.5 }: { className?: string; style?: CSSProperties; delay?: number }) {
  return (
    <svg className={`sk-doodle ${className ?? ""}`} style={style} viewBox="0 0 120 80" aria-hidden="true">
      <motion.path d="M8 10 C 42 5, 86 22, 100 62" {...draw(delay, 0.7)} />
      <motion.path d="M83 52 L101 65 L107 43" {...draw(delay + 0.6, 0.3)} />
    </svg>
  )
}

export function Star({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={`sk-doodle ${className ?? ""}`} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <motion.path d="M12 2 L14.5 9 L22 9.5 L16 14 L18 21.5 L12 17 L6 21.5 L8 14 L2 9.5 L9.5 9 Z" {...draw(0.4, 1)} />
    </svg>
  )
}

export function Squiggle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={`sk-doodle ${className ?? ""}`} style={style} viewBox="0 0 100 20" aria-hidden="true">
      <motion.path d="M2 10 Q 10 0 18 10 T 34 10 T 50 10 T 66 10 T 82 10 T 98 10" {...draw(0.3, 1)} />
    </svg>
  )
}

/** Scratchy hatching, used as a hand-shaded block. */
export function Hatch({ className, style }: { className?: string; style?: CSSProperties }) {
  const lines = Array.from({ length: 9 }, (_, i) => i)
  return (
    <svg className={`sk-doodle ${className ?? ""}`} style={style} viewBox="0 0 100 60" aria-hidden="true">
      {lines.map((i) => (
        <motion.path
          key={i}
          d={`M${4 + i * 11} ${54 - (i % 2) * 3} L${22 + i * 11} ${6 + (i % 3) * 2}`}
          {...draw(0.2 + i * 0.06, 0.25)}
        />
      ))}
    </svg>
  )
}
