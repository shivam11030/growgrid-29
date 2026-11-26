import { redirect } from 'next/navigation'
import { AppNav } from '@/components/app/app-nav'
import { MobileAppNav } from '@/components/app/mobile-app-nav'
import { UserMenu } from '@/components/app/user-menu'
import { Logo } from '@/components/brand/logo'
import { getProfile } from '@/lib/data'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile()
  if (!profile) redirect('/auth/login')
  if (!profile.onboarding_completed) redirect('/onboarding')

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-svh flex-col gap-8 border-r bg-card p-4 lg:flex">
        <div className="px-2 pt-2">
          <Logo href="/dashboard" />
        </div>
        <AppNav />
      </aside>
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <MobileAppNav />
            <div className="lg:hidden">
              <Logo href="/dashboard" />
            </div>
          </div>
          <UserMenu name={profile.full_name} email={profile.email} />
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>
      </div>
    </div>
  )
}
