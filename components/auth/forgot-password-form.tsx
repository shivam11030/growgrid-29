'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MailCheckIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getCallbackUrl } from '@/lib/auth-client'
import { createClient } from '@/lib/supabase/client'

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setLoading(true)
    const supabase = createClient()
    await supabase.auth.resetPasswordForEmail(String(data.get('email') ?? '').trim(), {
      redirectTo: getCallbackUrl('/auth/reset-password'),
    })
    setLoading(false)
    setSent(true)
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
          <MailCheckIcon className="size-7" />
        </span>
        <h2 className="text-2xl font-bold">Check your email</h2>
        <p className="text-pretty text-muted-foreground">
          If an account exists for that address, a password reset link is on its way.
        </p>
        <Link href="/auth/login" className="text-sm font-medium text-primary hover:underline">
          Back to log in
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <Button type="submit" size="lg" className="h-11" disabled={loading}>
        {loading ? 'Sending...' : 'Send reset link'}
      </Button>
      <Link href="/auth/login" className="text-center text-sm font-medium text-primary hover:underline">
        Back to log in
      </Link>
    </form>
  )
}
