'use client'

import { useState } from 'react'
import { MenuIcon } from 'lucide-react'
import { AppNav } from '@/components/app/app-nav'
import { buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

export function MobileAppNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open navigation"
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon-lg' }), 'lg:hidden')}
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>GrowGrid</SheetTitle>
        </SheetHeader>
        <div className="px-4">
          <AppNav onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
