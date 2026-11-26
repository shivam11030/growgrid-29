'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { z } from 'zod'
import { PasswordInput } from '@/components/auth/password-input'
import { InterestPicker } from '@/components/forms/interest-picker'
import { NativeSelect } from '@/components/forms/native-select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getCallbackUrl } from '@/lib/auth-client'
import { ACADEMIC_YEARS, DEGREES } from '@/lib/constants'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

const accountSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name'),
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

const academicSchema = z.object({
  college: z.string().trim().min(2, 'Enter your college'),
  degree: z.string().min(1, 'Select your degree'),
  branch: z.string().trim().min(2, 'Enter your branch or major'),
  academic_year: z.string().min(1, 'Select your year'),
  graduation_year: z.coerce.number().int().min(2020, 'Enter a valid year').max(2040, 'Enter a valid year'),
})

const STEPS = ['Account', 'College', 'Interests']
const CURRENT_YEAR = new Date().getFullYear()

export function RegisterForm() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [values, setValues] = useState({
    full_name: '',
    email: '',
    password: '',
    college: '',
    degree: '',
    branch: '',
    academic_year: '',
    graduation_year: String(CURRENT_YEAR + 2),
  })
  const [interests, setInterests] = useState<string[]>([])

  function setField(name: keyof typeof values) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setValues((prev) => ({ ...prev, [name]: event.target.value }))
  }

  function next() {
    const result = (step === 0 ? accountSchema : academicSchema).safeParse(values)
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Check your details.')
      return
    }
    setError(null)
    setStep((s) => s + 1)
  }

  async function submit() {
    if (interests.length === 0) {
      setError('Pick at least one interest to personalise your dashboard.')
      return
    }
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { data, error } = await supabase.auth.signUp({
      email: values.email.trim(),
      password: values.password,
      options: {
        emailRedirectTo: getCallbackUrl('/onboarding'),
        data: {
          full_name: values.full_name.trim(),
          college: values.college.trim(),
          degree: values.degree,
          branch: values.branch.trim(),
          academic_year: values.academic_year,
          graduation_year: values.graduation_year,
          interests,
        },
      },
    })

    if (error) {
      const text = error.message.toLowerCase()
      setError(
        text.includes('rate limit')
          ? 'Too many sign-up attempts. Please wait a few minutes and try again.'
          : text.includes('password')
            ? 'Choose a stronger password with at least 8 characters.'
            : 'We could not create your account. Check your details and try again.',
      )
      setLoading(false)
      return
    }

    if (data.session) {
      router.push('/onboarding')
      router.refresh()
      return
    }
    router.push('/auth/sign-up-success')
  }

  return (
    <div className="flex flex-col gap-6">
      <ol className="flex items-center gap-2" aria-label="Sign-up progress">
        {STEPS.map((label, index) => (
          <li
            key={label}
            aria-current={index === step ? 'step' : undefined}
            className="flex flex-1 flex-col gap-1.5"
          >
            <span
              className={cn(
                'h-1.5 rounded-full transition-colors',
                index <= step ? 'bg-primary' : 'bg-border',
              )}
            />
            <span
              className={cn(
                'text-xs font-medium',
                index === step ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {index + 1}. {label}
            </span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="full_name">Full name</Label>
            <Input id="full_name" autoComplete="name" value={values.full_name} onChange={setField('full_name')} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" autoComplete="email" value={values.email} onChange={setField('email')} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Password</Label>
            <PasswordInput
              id="password"
              autoComplete="new-password"
              value={values.password}
              onChange={setField('password')}
            />
            <p className="text-xs text-muted-foreground">At least 8 characters.</p>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="college">College or university</Label>
            <Input id="college" autoComplete="organization" value={values.college} onChange={setField('college')} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="degree">Degree</Label>
              <NativeSelect
                id="degree"
                options={DEGREES}
                placeholder="Select"
                value={values.degree}
                onChange={setField('degree')}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="branch">Branch or major</Label>
              <Input id="branch" value={values.branch} onChange={setField('branch')} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="academic_year">Current year</Label>
              <NativeSelect
                id="academic_year"
                options={ACADEMIC_YEARS}
                placeholder="Select"
                value={values.academic_year}
                onChange={setField('academic_year')}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="graduation_year">Graduation year</Label>
              <Input
                id="graduation_year"
                type="number"
                inputMode="numeric"
                min={2020}
                max={2040}
                value={values.graduation_year}
                onChange={setField('graduation_year')}
              />
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-3">
          <p id="interests-label" className="text-sm font-medium">
            What do you want to grow in?
          </p>
          <InterestPicker value={interests} onChange={setInterests} labelledBy="interests-label" />
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        {step > 0 && (
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-11"
            onClick={() => {
              setError(null)
              setStep((s) => s - 1)
            }}
            disabled={loading}
          >
            Back
          </Button>
        )}
        {step < 2 ? (
          <Button type="button" size="lg" className="h-11 flex-1" onClick={next}>
            Continue
          </Button>
        ) : (
          <Button type="button" size="lg" className="h-11 flex-1" onClick={submit} disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </Button>
        )}
      </div>
    </div>
  )
}
