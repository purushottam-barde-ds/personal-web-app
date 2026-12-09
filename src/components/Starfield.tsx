import { useEffect, useRef } from 'react'
import { runCanvas } from './canvas.ts'

interface Star {
  x: number
  y: number
  radius: number
  phase: number
  speed: number
}

export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let stars: Star[] = []

    return runCanvas(
      canvas,
      (width, height) => {
        const count = width < 768 ? 60 : 120
        stars = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.2 + 0.3,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.0015 + 0.0005,
        }))
      },
      (ctx, _width, _height, time) => {
        for (const star of stars) {
          const alpha = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase))
          ctx.globalAlpha = alpha
          ctx.fillStyle = '#ccd6f6'
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      },
    )
  }, [])

  return (
    <canvas
      ref={ref}
      data-testid="starfield"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
