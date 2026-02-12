import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface FadeInWhenVisibleProps {
  children: ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
  className?: string
}

const directionOffsets = {
  up: { y: 30, x: 0 },
  down: { y: -30, x: 0 },
  left: { x: -40, y: 0 },
  right: { x: 40, y: 0 },
}

export default function FadeInWhenVisible({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  className,
}: FadeInWhenVisibleProps) {
  const shouldReduceMotion = useReducedMotion()
  const offset = directionOffsets[direction]

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, ...offset }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: shouldReduceMotion ? 0 : duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
