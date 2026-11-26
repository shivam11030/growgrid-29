import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { DashboardPreview } from '@/components/marketing/dashboard-preview'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-16 pb-12 text-center sm:px-6 md:pt-24">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Built for college students
        </p>
        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
          Learn what matters. Never miss an opportunity.
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          GrowGrid combines structured learning paths with a live feed of
          scholarships, hackathons, events and internships, all in one dashboard
          personalised to your degree, year and interests.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={signedIn ? '/dashboard' : '/auth/register'}
            className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-6 text-base')}
          >
            {signedIn ? 'Open your dashboard' : 'Create your free account'}
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <Link
            href="/features"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'h-11 px-6 text-base',
            )}
          >
            Explore features
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 md:pb-24">
        <DashboardPreview />
      </div>
    </section>
  )
}
