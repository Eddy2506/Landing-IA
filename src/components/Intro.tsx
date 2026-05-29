import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

const ease = [0.76, 0, 0.24, 1] as const

export default function Intro({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const dur = 1900
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setExiting(true)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!exiting && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[var(--color-espresso)]"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease }}
        >
          {/* halos cálidos */}
          <div className="pointer-events-none absolute -top-1/4 left-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(224,163,65,0.22),transparent_70%)] blur-2xl" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 h-[50vmin] w-[50vmin] rounded-full bg-[radial-gradient(circle,rgba(31,138,125,0.18),transparent_70%)] blur-2xl" />

          {/* greca andina superior */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease }}
            className="andes-strip absolute top-10 h-3 w-[60vw] max-w-md origin-center opacity-70"
            style={{ backgroundColor: 'transparent' }}
          />

          <motion.div
            initial={{ scale: 0.7, opacity: 0, rotateX: 40 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            style={{ transformPerspective: 700 }}
          >
            <Logo className="h-24 w-24 md:h-28 md:w-28" stroke="var(--color-cream)" accent="var(--color-ochre)" />
          </motion.div>

          <div className="mt-6 overflow-hidden">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.35 }}
              className="font-display text-[clamp(3rem,12vw,6rem)] font-medium leading-none tracking-tight text-[var(--color-cream)]"
            >
              Sumaq
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-3 text-xs uppercase tracking-[0.42em] text-[var(--color-ochre-soft)]"
          >
            Cerámica del Perú
          </motion.p>

          <div className="absolute bottom-10 flex w-[80vw] max-w-md flex-col gap-3">
            <div className="flex items-end justify-between font-display text-sm text-[var(--color-sand)]">
              <span>Chulucanas · Piura</span>
              <span className="tabular-nums text-2xl text-[var(--color-cream)]">{count}</span>
            </div>
            <div className="h-px w-full overflow-hidden bg-[var(--color-line-warm)]">
              <motion.div
                className="h-full bg-[var(--color-ochre)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: count / 100 }}
                style={{ originX: 0 }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
