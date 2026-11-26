import type { Metadata } from 'next'
import Link from 'next/link'
import { MailCheckIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Check your email' }

export default function SignUpSuccessPage() {
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
        <MailCheckIcon className="size-7" />
      </span>
      <h1 className="text-3xl font-bold">Check your email</h1>
      <p className="max-w-sm text-pretty text-muted-foreground">
        We sent a confirmation link to your inbox. Open it to activate your account and
        finish setting up your profile.
      </p>
      <Link href="/auth/login" className={cn(buttonVariants({ variant: 'outline' }), 'mt-2')}>
        Back to log in
      </Link>
    </div>
  )
}
