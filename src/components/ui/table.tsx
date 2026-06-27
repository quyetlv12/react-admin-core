import { motion } from 'motion/react'
import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react'
import { ANIMATION } from '@/config/animation.config'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils'

export function Table({ className, ...props }: HTMLAttributes<HTMLTableElement>) {
  return <table className={cn('w-full caption-bottom text-sm', className)} {...props} />
}

export function TableHeader({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn('[&_tr]:border-b', className)} {...props} />
}

export function TableBody({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn('[&_tr:last-child]:border-0', className)} {...props} />
}

export function TableRow({
  className,
  animate,
  index = 0,
  ...props
}: HTMLAttributes<HTMLTableRowElement> & {
  animate?: boolean
  index?: number
}) {
  const reducedMotion = useReducedMotion()
  const rowClassName = cn('border-b transition-all duration-200 ease-out hover:bg-[hsl(var(--accent)/0.55)] data-[state=selected]:bg-[hsl(var(--accent)/0.7)]', className)

  if (!animate || reducedMotion) {
    return <tr className={rowClassName} {...props} />
  }

  return (
    <motion.tr
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: ANIMATION.duration.fast,
        ease: ANIMATION.easing.default,
        delay: Math.min(index * 0.012, 0.12),
      }}
      className={rowClassName}
    >
      {props.children}
    </motion.tr>
  )
}

export function TableHead({ className, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={cn('h-11 px-4 text-left align-middle text-xs font-medium uppercase text-[hsl(var(--muted-foreground))]', className)} {...props} />
}

export function TableCell({ className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn('px-4 py-3 align-middle', className)} {...props} />
}
