import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { Sidebar } from './sidebar'

export function MobileMenuSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange} direction="left">
      <DrawerContent side="left">
        <DrawerHeader className="sr-only">
          <DrawerTitle>Navigation</DrawerTitle>
          <DrawerDescription>Main admin navigation</DrawerDescription>
        </DrawerHeader>
        <Sidebar mode="expanded" onNavigate={() => onOpenChange(false)} />
      </DrawerContent>
    </Drawer>
  )
}
