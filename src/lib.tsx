import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  )
}

/** 3D-наклон карточки за курсором (только мышь, отключается при reduced motion). */
export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 22 }), sy = useSpring(y, { stiffness: 220, damping: 22 })
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { x.set(0); y.set(0) }
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div onPointerMove={move} onPointerLeave={reset} style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="h-full">
        {children}
      </motion.div>
    </div>
  )
}

export function SectionTitle({ title, sub, titleClassName = 'text-white' }: { title: string; sub?: string; titleClassName?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className={`text-3xl font-semibold leading-tight md:text-4xl ${titleClassName}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${'text-white/70'}`}>{sub}</p>}
    </div>
  )
}
