import { motion } from 'motion/react'
import type { HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { motionTransition } from '@/config/animation.config'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils'

type ScaleInProps = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children?: ReactNode
}

export function ScaleIn({ className, children, ...props }: ScaleInProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={motionTransition}
      className={cn('will-change-transform', className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
