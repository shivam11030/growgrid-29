'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { InterestPicker } from '@/components/forms/interest-picker'
import { NativeSelect } from '@/components/forms/native-select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { saveProfile, type ProfileInput } from '@/lib/actions'
import { ACADEMIC_YEARS, DEGREES } from '@/lib/constants'
import type { Profile } from '@/lib/types'

type ProfileFormProps = {
  profile: Profile
  mode: 'onboarding' | 'profile'
}

export function ProfileForm({ profile, mode }: ProfileFormProps) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const [interests, setInterests] = useState<string[]>(profile.interests)

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const input = {
      full_name: String(data.get('full_name') ?? ''),
      college: String(data.get('college') ?? ''),
      degree: String(data.get('degree') ?? ''),
      branch: String(data.get('branch') ?? ''),
      academic_year: String(data.get('academic_year') ?? ''),
      graduation_year: String(data.get('graduation_year') ?? ''),
      interests,
      goals: String(data.get('goals') ?? ''),
    } as unknown as ProfileInput

    setMessage(null)
    startTransition(async () => {
      const result = await saveProfile(input, { completeOnboarding: mode === 'onboarding' })
      if (!result.ok) {
        setMessage({ kind: 'error', text: result.error })
        return
      }
      if (mode === 'onboarding') {
        router.push('/dashboard')
        router.refresh()
        return
      }
      setMessage({ kind: 'success', text: 'Profile saved.' })
      router.refresh()
    })
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="full_name">Full name</Label>
          <Input id="full_name" name="full_name" defaultValue={profile.full_name ?? ''} required />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="college">College or university</Label>
          <Input id="college" name="college" defaultValue={profile.college ?? ''} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="degree">Degree</Label>
          <NativeSelect
            id="degree"
            name="degree"
            options={DEGREES}
            placeholder="Select"
            defaultValue={profile.degree ?? ''}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="branch">Branch or major</Label>
          <Input id="branch" name="branch" defaultValue={profile.branch ?? ''} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="academic_year">Current year</Label>
          <NativeSelect
            id="academic_year"
            name="academic_year"
            options={ACADEMIC_YEARS}
            placeholder="Select"
            defaultValue={profile.academic_year ?? ''}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="graduation_year">Graduation year</Label>
          <Input
            id="graduation_year"
            name="graduation_year"
            type="number"
            inputMode="numeric"
            min={2020}
            max={2040}
            defaultValue={profile.graduation_year ?? new Date().getFullYear() + 2}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p id="interests-label" className="text-sm font-medium">
          Areas of interest
        </p>
        <InterestPicker value={interests} onChange={setInterests} labelledBy="interests-label" />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="goals">
          Your goals <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id="goals"
          name="goals"
          rows={3}
          maxLength={500}
          placeholder="For example: land a summer internship, win a hackathon, learn machine learning."
          defaultValue={profile.goals ?? ''}
        />
      </div>

      {message && (
        <p
          role={message.kind === 'error' ? 'alert' : 'status'}
          className={
            message.kind === 'error'
              ? 'rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive'
              : 'rounded-lg bg-secondary px-3 py-2 text-sm text-secondary-foreground'
          }
        >
          {message.text}
        </p>
      )}

      <Button type="submit" size="lg" className="h-11 self-start px-6" disabled={pending}>
        {pending ? 'Saving...' : mode === 'onboarding' ? 'Finish and go to dashboard' : 'Save changes'}
      </Button>
    </form>
  )
}
