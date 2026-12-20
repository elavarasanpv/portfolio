/**
 * The mark: "ep" in one continuous line. It starts at a green dot
 * (available now) and ends in an orange arrow (delivered) — a project
 * taken end to end in a single stroke. Draws itself on load and on hover.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={`logo ${className ?? ""}`} viewBox="0 0 124 84" aria-hidden="true">
      <circle className="logo-start" cx="12" cy="42" r="5" />
      <path
        className="logo-ink"
        pathLength={1}
        d="M12 42 C 24 42, 42 41, 43 30 C 44 17, 22 16, 22 34 C 22 51, 46 50, 56 38 C 59 34, 60 28, 60 24 L 60 74 L 60 38 C 63 21, 90 20, 89 37 C 88 51, 68 53, 61 44"
      />
      <path className="logo-ship" pathLength={1} d="M61 44 C 76 56, 98 50, 112 36" />
      <path className="logo-ship logo-head" pathLength={1} d="M102 30 L113 36 L106 47" />
    </svg>
  )
}
