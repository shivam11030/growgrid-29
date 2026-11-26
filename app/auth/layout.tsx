import Link from 'next/link'
import { BookOpenIcon, CalendarCheckIcon, FlameIcon } from 'lucide-react'
import { Logo } from '@/components/brand/logo'

const POINTS = [
  { icon: BookOpenIcon, text: 'Curated courses with progress you can track' },
  { icon: CalendarCheckIcon, text: 'Scholarships, hackathons and internships with deadlines' },
  { icon: FlameIcon, text: 'A daily streak that keeps you consistent' },
]

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div
          className="absolute inset-0 opacity-[0.12]"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <Link href="/" className="relative font-display text-2xl font-bold">
          GrowGrid
        </Link>
        <div className="relative flex flex-col gap-8">
          <h2 className="max-w-md text-balance text-4xl font-bold leading-tight">
            Your college years, organised for growth.
          </h2>
          <ul className="flex flex-col gap-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/15">
                  <Icon className="size-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs opacity-70">Learn. Track. Apply.</p>
      </aside>
      <div className="flex flex-col">
        <div className="p-6 lg:hidden">
          <Logo />
        </div>
        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  )
}
