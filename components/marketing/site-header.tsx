import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { MobileNav } from '@/components/marketing/mobile-nav'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const MARKETING_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {MARKETING_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {signedIn ? (
            <Link href="/dashboard" className={cn(buttonVariants({ size: 'lg' }))}>
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/auth/login"
                className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }))}
              >
                Log in
              </Link>
              <Link href="/auth/register" className={cn(buttonVariants({ size: 'lg' }))}>
                Get started
              </Link>
            </>
          )}
        </div>
        <MobileNav signedIn={signedIn} links={MARKETING_LINKS} />
      </div>
    </header>
  )
}
