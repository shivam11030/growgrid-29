import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ProfileForm } from '@/components/forms/profile-form'
import { Progress } from '@/components/ui/progress'
import { getProfile, profileCompletion } from '@/lib/data'

export const metadata: Metadata = { title: 'Profile' }

export default async function ProfilePage() {
  const profile = await getProfile()
  if (!profile) redirect('/auth/login')
  const completion = profileCompletion(profile)

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Your profile</h1>
        <p className="text-muted-foreground">
          Your interests shape the courses we recommend and the opportunities we show first.
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Profile completion</span>
          <span className="font-semibold tabular-nums">{completion.percent}%</span>
        </div>
        <Progress value={completion.percent} aria-label="Profile completion" />
        {completion.missing.length > 0 && (
          <p className="text-sm text-muted-foreground">Still missing: {completion.missing.join(', ')}.</p>
        )}
      </div>

      <div className="rounded-xl border bg-card p-6">
        <ProfileForm profile={profile} mode="profile" />
      </div>
    </div>
  )
}
