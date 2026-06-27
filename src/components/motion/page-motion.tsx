import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { motionTransition } from '@/config/animation.config'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils'

type PageMotionProps = {
  children: ReactNode
  motionKey?: string
  className?: string
}

export function PageMotion({ children, motionKey, className }: PageMotionProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={motionKey}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={motionTransition}
        className={cn('will-change-transform', className)}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
