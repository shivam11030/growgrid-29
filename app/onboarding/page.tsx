import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Logo } from '@/components/brand/logo'
import { ProfileForm } from '@/components/forms/profile-form'
import { getProfile } from '@/lib/data'

export const metadata: Metadata = { title: 'Set up your profile' }

export default async function OnboardingPage() {
  const profile = await getProfile()
  if (!profile) redirect('/auth/login')
  if (profile.onboarding_completed) redirect('/dashboard')

  const firstName = profile.full_name?.split(' ')[0]

  return (
    <div className="min-h-svh bg-muted/40">
      <header className="mx-auto flex h-16 max-w-3xl items-center px-4">
        <Logo />
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-16">
        <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-10">
          <div className="mb-8 flex flex-col gap-2">
            <h1 className="text-3xl font-bold">
              {firstName ? `Welcome, ${firstName}.` : 'Welcome to GrowGrid.'}
            </h1>
            <p className="text-pretty text-muted-foreground">
              Confirm your details so we can recommend the right courses and opportunities.
            </p>
          </div>
          <ProfileForm profile={profile} mode="onboarding" />
        </div>
      </main>
    </div>
  )
}
