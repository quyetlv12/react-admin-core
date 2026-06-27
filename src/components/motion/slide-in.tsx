import { motion } from 'motion/react'
import type { HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { motionTransition } from '@/config/animation.config'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils'

type SlideInProps = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children?: ReactNode
  y?: number
  x?: number
}

export function SlideIn({ className, children, x = 0, y = 8, ...props }: SlideInProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={motionTransition}
      className={cn('will-change-transform', className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
