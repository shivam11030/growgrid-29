export function getCallbackUrl(next?: string): string {
  const base =
    process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
    `${window.location.origin}/auth/callback`
  if (!next) return base
  const url = new URL(base)
  url.searchParams.set('next', next)
  return url.toString()
}

export function safeRedirectPath(next: string | null | undefined): string {
  if (!next || !next.startsWith('/') || next.startsWith('//')) return '/dashboard'
  return next
}

export function describeAuthError(message: string): string {
  const text = message.toLowerCase()
  if (text.includes('email not confirmed')) {
    return 'Please confirm your email first. Check your inbox for the confirmation link.'
  }
  if (text.includes('rate limit') || text.includes('too many')) {
    return 'Too many attempts. Please wait a few minutes and try again.'
  }
  if (text.includes('password') && (text.includes('weak') || text.includes('at least'))) {
    return 'Choose a stronger password with at least 8 characters.'
  }
  return 'Invalid email or password.'
}
