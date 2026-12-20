import { useEffect, useRef } from "react"

/**
 * The cursor is a pencil: moving it leaves a graphite line across the page
 * that fades after a moment. Each segment is drawn twice with a slight
 * offset so it reads as a sketched stroke, not a vector line.
 *
 * Off for touch devices and prefers-reduced-motion. The loop only runs
 * while there are strokes on screen.
 */

type Seg = { x1: number; y1: number; x2: number; y2: number; ox: number; oy: number; t: number }

const LIFE_MS = 1400

export function PencilCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(pointer: fine)").matches) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let segs: Seg[] = []
    let last: { x: number; y: number } | null = null
    let raf = 0
    let running = false

    function resize() {
      canvas!.width = window.innerWidth * dpr
      canvas!.height = window.innerHeight * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function frame(now: number) {
      ctx!.clearRect(0, 0, window.innerWidth, window.innerHeight)
      segs = segs.filter((s) => now - s.t < LIFE_MS)
      const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#111"
      ctx!.strokeStyle = ink
      ctx!.lineCap = "round"

      for (const s of segs) {
        const life = 1 - (now - s.t) / LIFE_MS
        ctx!.globalAlpha = 0.34 * life
        ctx!.lineWidth = 1.5
        ctx!.beginPath()
        ctx!.moveTo(s.x1, s.y1)
        ctx!.lineTo(s.x2, s.y2)
        ctx!.stroke()
        // second, lighter pass slightly off the first
        ctx!.globalAlpha = 0.18 * life
        ctx!.lineWidth = 0.9
        ctx!.beginPath()
        ctx!.moveTo(s.x1 + s.ox, s.y1 + s.oy)
        ctx!.lineTo(s.x2 - s.oy, s.y2 + s.ox)
        ctx!.stroke()
      }
      ctx!.globalAlpha = 1

      if (segs.length > 0) raf = requestAnimationFrame(frame)
      else running = false
    }

    function onMove(e: PointerEvent) {
      const p = { x: e.clientX, y: e.clientY }
      if (last) {
        const dist = Math.hypot(p.x - last.x, p.y - last.y)
        if (dist < 4) return
        // a jump (cursor left and re-entered) should not draw a ruler line
        if (dist < 160) {
          segs.push({
            x1: last.x,
            y1: last.y,
            x2: p.x,
            y2: p.y,
            ox: (Math.random() - 0.5) * 3,
            oy: (Math.random() - 0.5) * 3,
            t: performance.now(),
          })
          if (!running) {
            running = true
            raf = requestAnimationFrame(frame)
          }
        }
      }
      last = p
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
    }
  }, [])

  return <canvas ref={ref} className="pencil-canvas" aria-hidden="true" />
}
