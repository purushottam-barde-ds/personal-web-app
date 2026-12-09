import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

// Hide after at most 700ms so the 300ms fade completes within 1 second.
const MAX_VISIBLE_MS = 700

export function Loader() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reduce) return
    const hide = () => setVisible(false)
    const timer = window.setTimeout(hide, MAX_VISIBLE_MS)
    if (document.readyState === 'complete') hide()
    else window.addEventListener('load', hide, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', hide)
    }
  }, [reduce])

  if (reduce) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          data-testid="loader"
          aria-hidden="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-night"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative grid size-24 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full border-2 border-mint/40" />
            <span className="grid size-20 place-items-center rounded-full border-2 border-mint font-mono text-2xl font-bold text-mint">
              PB
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
