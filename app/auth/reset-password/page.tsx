import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ResetPasswordForm } from '@/components/auth/reset-password-form'
import { getCurrentUser } from '@/lib/data'

export const metadata: Metadata = { title: 'Choose a new password' }

export default async function ResetPasswordPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/auth/forgot-password')

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Choose a new password</h1>
        <p className="text-muted-foreground">Use at least 8 characters.</p>
      </div>
      <ResetPasswordForm />
    </div>
  )
}
