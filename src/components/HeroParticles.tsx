import { useEffect, useRef } from 'react'
import { runCanvas } from './canvas.ts'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
}

const REPEL_RADIUS = 110
const LINK_DISTANCE = 100

export function HeroParticles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let particles: Particle[] = []
    let pointer: { x: number; y: number } | null = null

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }
    const onPointerLeave = () => {
      pointer = null
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)

    const stop = runCanvas(
      canvas,
      (width, height) => {
        const count = width < 768 ? 30 : 60
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
        }))
      },
      (ctx, width, height) => {
        for (const p of particles) {
          if (pointer) {
            const dx = p.x - pointer.x
            const dy = p.y - pointer.y
            const distance = Math.hypot(dx, dy)
            if (distance > 0 && distance < REPEL_RADIUS) {
              const push = (REPEL_RADIUS - distance) * 0.04
              p.x += (dx / distance) * push
              p.y += (dy / distance) * push
            }
          }
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
          p.x = Math.min(Math.max(p.x, 0), width)
          p.y = Math.min(Math.max(p.y, 0), height)
        }

        ctx.strokeStyle = '#64ffda'
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const a = particles[i]
            const b = particles[j]
            const distance = Math.hypot(a.x - b.x, a.y - b.y)
            if (distance < LINK_DISTANCE) {
              ctx.globalAlpha = (1 - distance / LINK_DISTANCE) * 0.25
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }

        ctx.globalAlpha = 0.7
        ctx.fillStyle = '#64ffda'
        for (const p of particles) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      },
    )

    return () => {
      stop()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      data-testid="hero-particles"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
