import type { Metadata } from 'next'
import Link from 'next/link'
import { TriangleAlertIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Authentication error' }

export default function AuthErrorPage() {
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <TriangleAlertIcon className="size-7" />
      </span>
      <h1 className="text-3xl font-bold">That link did not work</h1>
      <p className="max-w-sm text-pretty text-muted-foreground">
        The link may have expired or already been used. Log in, or request a new link.
      </p>
      <Link href="/auth/login" className={cn(buttonVariants(), 'mt-2')}>
        Go to log in
      </Link>
    </div>
  )
}
