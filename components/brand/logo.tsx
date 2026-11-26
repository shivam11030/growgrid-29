import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn('size-8', className)}
      fill="none"
    >
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <rect x="7" y="17" width="6" height="8" rx="1.5" className="fill-primary-foreground/45" />
      <rect x="13" y="12" width="6" height="13" rx="1.5" className="fill-primary-foreground/70" />
      <rect x="19" y="7" width="6" height="18" rx="1.5" className="fill-primary-foreground" />
    </svg>
  )
}

export function Logo({
  href = '/',
  className,
}: {
  href?: string
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn('inline-flex items-center gap-2.5 rounded-lg', className)}
      aria-label="GrowGrid home"
    >
      <LogoMark />
      <span className="font-display text-xl font-bold tracking-tight">GrowGrid</span>
    </Link>
  )
}
