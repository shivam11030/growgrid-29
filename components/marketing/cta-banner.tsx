import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CtaBanner({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24">
      <div className="flex flex-col items-center gap-5 rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground">
        <h2 className="max-w-xl text-balance text-3xl font-bold sm:text-4xl">
          Start growing this semester
        </h2>
        <p className="max-w-lg text-pretty opacity-85">
          Join GrowGrid, pick your interests and get a dashboard that tells you what to
          learn and what to apply for next.
        </p>
        <Link
          href={signedIn ? '/dashboard' : '/auth/register'}
          className={cn(
            buttonVariants({ variant: 'secondary', size: 'lg' }),
            'h-11 px-6 text-base',
          )}
        >
          {signedIn ? 'Open your dashboard' : 'Create your free account'}
        </Link>
      </div>
    </section>
  )
}
