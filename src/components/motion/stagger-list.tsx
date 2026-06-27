import { motion } from 'motion/react'
import type { HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { ANIMATION, motionTransition } from '@/config/animation.config'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils'

type StaggerListProps = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children?: ReactNode
  itemCount?: number
  disableAbove?: number
}

export function StaggerList({ className, children, itemCount = 0, disableAbove = 50, ...props }: StaggerListProps) {
  const reducedMotion = useReducedMotion()
  const disabled = reducedMotion || itemCount > disableAbove

  if (disabled) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.025,
            delayChildren: 0.02,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

type StaggerItemProps = Omit<HTMLMotionProps<'div'>, 'children'> & {
  children?: ReactNode
}

export function StaggerItem({ className, children, ...props }: StaggerItemProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 6 },
        show: { opacity: 1, y: 0, transition: motionTransition },
      }}
      whileHover={{
        y: -2,
        transition: {
          duration: ANIMATION.duration.fast,
          ease: ANIMATION.easing.default,
        },
      }}
      className={cn('will-change-transform', className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
