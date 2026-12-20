import { useEffect, useRef } from "react"

/**
 * Full-screen WebGL "fluid" backdrop: domain-warped noise that the cursor
 * stirs. Each pointer move drops a swirl point that decays over ~2s.
 * Falls back to a CSS gradient (see .fluid-fallback) when WebGL is missing,
 * and renders a single still frame under prefers-reduced-motion.
 */

const MAX_POINTS = 16

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uPts[${MAX_POINTS}];
uniform vec3 uBg;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform vec3 uC4;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = r * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  // cursor swirls
  for (int i = 0; i < ${MAX_POINTS}; i++) {
    vec3 pt = uPts[i];
    if (pt.z <= 0.001) continue;
    vec2 d = p - vec2(pt.x * aspect, pt.y);
    float fall = exp(-dot(d, d) * 18.0) * pt.z;
    p += vec2(-d.y, d.x) * fall * 1.6 + d * fall * 0.35;
  }

  float t = uTime * 0.045;
  vec2 q = vec2(fbm(p * 1.4 + vec2(0.0, t)), fbm(p * 1.4 + vec2(5.2, -t)));
  vec2 r = vec2(fbm(p * 1.4 + 3.5 * q + vec2(1.7, 9.2) + t * 1.3),
                fbm(p * 1.4 + 3.5 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.4 + 3.0 * r);

  vec3 col = mix(uC1, uC2, smoothstep(0.15, 0.85, f));
  col = mix(col, uC3, smoothstep(0.45, 1.0, length(q)) * 0.75);
  col = mix(col, uC4, smoothstep(0.55, 1.05, r.x) * 0.6);

  // keep it a backdrop: blend toward the page colour, stronger at the bottom
  float veil = 0.22 + 0.4 * (1.0 - uv.y);
  col = mix(col, uBg, clamp(veil, 0.0, 0.9));

  // film grain
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}
`

type Palette = { bg: string; c1: string; c2: string; c3: string; c4: string }

const PALETTES: Record<"dark" | "light", Palette> = {
  dark: { bg: "#07090d", c1: "#0b3d36", c2: "#1fd1a5", c3: "#7c5cff", c4: "#ff8a3d" },
  light: { bg: "#f6f3ec", c1: "#bfe9da", c2: "#0b8a5c", c3: "#9b86ff", c4: "#ffb27a" },
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)
  if (!s) return null
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s))
    gl.deleteShader(s)
    return null
  }
  return s
}

export function FluidCanvas({ theme }: { theme: "dark" | "light" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const themeRef = useRef(theme)
  const redrawRef = useRef<() => void>(() => {})

  // Animated mode reads themeRef every frame; reduced-motion mode needs a nudge.
  useEffect(() => {
    themeRef.current = theme
    redrawRef.current()
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false })
    if (!gl) {
      canvas.dataset.failed = "true"
      return
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    const prog = gl.createProgram()
    if (!vs || !fs || !prog) {
      canvas.dataset.failed = "true"
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, "aPos")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = (name: string) => gl.getUniformLocation(prog, name)
    const uRes = u("uRes")
    const uTime = u("uTime")
    const uPts = u("uPts")
    const uColors = { bg: u("uBg"), c1: u("uC1"), c2: u("uC2"), c3: u("uC3"), c4: u("uC4") }

    const points = new Float32Array(MAX_POINTS * 3)
    let head = 0
    let lastDrop = 0

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // Render at reduced resolution: the field is soft, so it costs nothing visually.
    const scale = Math.min(window.devicePixelRatio || 1, 2) * 0.5

    function resize() {
      if (!canvas || !gl) return
      const w = Math.floor(canvas.clientWidth * scale)
      const h = Math.floor(canvas.clientHeight * scale)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    function onMove(e: PointerEvent) {
      const now = performance.now()
      if (now - lastDrop < 35) return
      lastDrop = now
      const x = e.clientX / window.innerWidth
      const y = 1 - e.clientY / window.innerHeight
      points[head * 3] = x
      points[head * 3 + 1] = y
      points[head * 3 + 2] = 0.55
      head = (head + 1) % MAX_POINTS
    }

    let raf = 0
    let visible = true
    const start = performance.now()

    function frame(now: number) {
      if (!gl) return
      resize()
      for (let i = 0; i < MAX_POINTS; i++) points[i * 3 + 2] *= 0.965

      const pal = PALETTES[themeRef.current]
      for (const key of Object.keys(uColors) as (keyof Palette)[]) {
        gl.uniform3fv(uColors[key], hexToRgb(pal[key]))
      }
      gl.uniform2f(uRes, canvas!.width, canvas!.height)
      gl.uniform1f(uTime, reduced ? 12 : (now - start) / 1000)
      gl.uniform3fv(uPts, points)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      if (!reduced && visible) raf = requestAnimationFrame(frame)
    }

    function onVisibility() {
      visible = document.visibilityState === "visible"
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(frame)
    }

    if (!reduced) window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)
    const ro = new ResizeObserver(() => reduced && requestAnimationFrame(frame))
    ro.observe(canvas)
    raf = requestAnimationFrame(frame)
    redrawRef.current = () => {
      if (reduced) requestAnimationFrame(frame)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("visibilitychange", onVisibility)
      ro.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="fluid" aria-hidden="true" />
}
