import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"

type Particle = {
  x: number
  y: number
  radius: number
  speed: number
  phase: number
  alpha: number
  gold: boolean
  driftX: number
  driftY: number
}

export function ParticleField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0
    let running = true
    const mouse = { x: -9999, y: -9999 }
    const dpr = Math.min(2, window.devicePixelRatio || 1)

    const makeParticle = (fromBottom = false): Particle => {
      const radius = Math.random() ** 2.4 * 7 + 0.7
      return {
        x: Math.random() * width,
        y: fromBottom ? Math.random() * height : height + radius * 2,
        radius,
        speed: 0.12 + Math.random() * 0.36 + radius * 0.008,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.12 + Math.random() * 0.32,
        gold: Math.random() < 0.4,
        driftX: 0,
        driftY: 0,
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = width < 720 ? 16 : 32
      particles = Array.from({ length: count }, () => makeParticle(true))
    }

    const draw = (time: number) => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = "lighter"

      for (const p of particles) {
        p.y -= p.speed
        const swayX = p.x + Math.sin(time * 0.00042 + p.phase) * (8 + p.radius)
        const dx = swayX - mouse.x
        const dy = p.y - mouse.y
        const distance = Math.hypot(dx, dy)

        if (distance < 150 && distance > 0.01) {
          const force = (150 - distance) * 0.014
          p.driftX += (dx / distance) * force
          p.driftY += (dy / distance) * force
        }

        p.driftX *= 0.93
        p.driftY *= 0.93

        const x = swayX + p.driftX
        const y = p.y + p.driftY

        if (p.y < -30) Object.assign(p, makeParticle(false))

        const rgb = p.gold ? "212, 188, 138" : "124, 196, 186"
        const glow = ctx.createRadialGradient(x, y, 0, x, y, p.radius * 3)
        glow.addColorStop(0, `rgba(${rgb}, ${p.alpha})`)
        glow.addColorStop(0.4, `rgba(${rgb}, ${p.alpha * 0.32})`)
        glow.addColorStop(1, `rgba(${rgb}, 0)`)
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(x, y, p.radius * 3, 0, Math.PI * 2)
        ctx.fill()

        if (p.radius > 4.4) {
          ctx.strokeStyle = `rgba(${rgb}, ${p.alpha * 0.45})`
          ctx.lineWidth = 0.7
          ctx.beginPath()
          ctx.arc(x, y, p.radius, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      // Fine links between nearby particles, for a constellation effect.
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]
          const b = particles[j]
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance < 105) {
            ctx.strokeStyle = `rgba(186, 157, 99, ${0.08 * (1 - distance / 105)})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      frame = requestAnimationFrame(draw)
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
    }

    const onPointerLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    const observer = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (running) frame = requestAnimationFrame(draw)
    })

    resize()
    observer.observe(canvas)
    frame = requestAnimationFrame(draw)
    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.addEventListener("pointerleave", onPointerLeave)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [reduce])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
