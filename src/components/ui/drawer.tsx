import { Drawer as DrawerPrimitive } from 'vaul'
import type { ComponentPropsWithoutRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Drawer = DrawerPrimitive.Root
export const DrawerTrigger = DrawerPrimitive.Trigger
export const DrawerClose = DrawerPrimitive.Close

export function DrawerContent({
  className,
  children,
  side = 'right',
  ...props
}: ComponentPropsWithoutRef<typeof DrawerPrimitive.Content> & {
  side?: 'left' | 'right' | 'bottom'
}) {
  return (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in" />
      <DrawerPrimitive.Content
        className={cn(
          'fixed z-50 border bg-[hsl(var(--popover))] text-[hsl(var(--popover-foreground))] shadow-lg outline-none',
          'data-[state=closed]:animate-out data-[state=open]:animate-in',
          side === 'left' &&
            'inset-y-0 left-0 h-svh w-80 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left',
          side === 'right' &&
            'inset-y-0 right-0 h-svh w-80 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right',
          side === 'bottom' &&
            'inset-x-0 bottom-0 max-h-[92svh] rounded-t-2xl border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
          className,
        )}
        {...props}
      >
        {side === 'bottom' ? <DrawerPrimitive.Handle className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-[hsl(var(--muted-foreground)/0.35)]" /> : null}
        {children}
        <DrawerPrimitive.Close className="absolute right-4 top-4 rounded-lg p-1 text-[hsl(var(--muted-foreground))] transition-all duration-200 ease-out hover:bg-[hsl(var(--muted))]">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DrawerPrimitive.Close>
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  )
}

export function DrawerHeader({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('flex flex-col gap-2 text-left', className)} {...props} />
}

export function DrawerTitle({ className, ...props }: ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>) {
  return <DrawerPrimitive.Title className={cn('text-lg font-semibold tracking-normal', className)} {...props} />
}

export function DrawerDescription({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      className={cn('text-sm text-[hsl(var(--muted-foreground))]', className)}
      {...props}
    />
  )
}
