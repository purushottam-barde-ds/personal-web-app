type Frame = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => void
type Setup = (width: number, height: number) => void

/** Sizes the canvas for the device pixel ratio, runs `frame` every animation frame, and pauses while the tab is hidden. */
export function runCanvas(canvas: HTMLCanvasElement, setup: Setup, frame: Frame): () => void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  let width = 0
  let height = 0
  let raf = 0

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = canvas.getBoundingClientRect()
    width = rect.width
    height = rect.height
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    setup(width, height)
  }

  const loop = (time: number) => {
    ctx.clearRect(0, 0, width, height)
    frame(ctx, width, height, time)
    raf = requestAnimationFrame(loop)
  }
  const start = () => {
    if (raf) return
    raf = requestAnimationFrame(loop)
    canvas.dataset.running = 'true'
  }
  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
    canvas.dataset.running = 'false'
  }
  const onVisibilityChange = () => (document.hidden ? stop() : start())

  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  document.addEventListener('visibilitychange', onVisibilityChange)
  if (!document.hidden) start()

  return () => {
    stop()
    observer.disconnect()
    document.removeEventListener('visibilitychange', onVisibilityChange)
  }
}
