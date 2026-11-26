import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { OpportunityCard } from '@/components/opportunities/opportunity-card'
import { getCurrentUser, getOpportunities, getSavedOpportunityIds } from '@/lib/data'
import { OPPORTUNITY_TYPES } from '@/lib/constants'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Opportunities' }

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; saved?: string }>
}) {
  const { type, saved } = await searchParams
  const user = await getCurrentUser()
  if (!user) redirect('/auth/login')

  const [all, savedIds] = await Promise.all([getOpportunities(), getSavedOpportunityIds(user.id)])
  const savedSet = new Set(savedIds)

  const filtered = all.filter((o) => (!type || o.type === type) && (saved !== '1' || savedSet.has(o.id)))
  const now = Date.now()
  const open = filtered.filter((o) => !o.deadline_at || new Date(o.deadline_at).getTime() >= now)
  const closed = filtered.filter((o) => o.deadline_at && new Date(o.deadline_at).getTime() < now)

  const tabs = [
    { label: 'All', href: '/opportunities', active: !type && saved !== '1' },
    ...OPPORTUNITY_TYPES.map((t) => ({
      label: t.label,
      href: `/opportunities?type=${t.value}`,
      active: type === t.value,
    })),
    { label: 'Saved', href: '/opportunities?saved=1', active: saved === '1' },
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Opportunities</h1>
        <p className="max-w-2xl text-pretty text-muted-foreground">
          Scholarships, hackathons, events and internships. Listings marked as samples are
          illustrative, so always confirm dates and eligibility on the official site.
        </p>
      </div>

      <nav aria-label="Opportunity filters" className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.label}
            href={tab.href}
            aria-current={tab.active ? 'page' : undefined}
            className={cn(
              'inline-flex h-9 items-center rounded-full border px-3.5 text-sm font-medium transition-colors',
              tab.active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-primary/50',
            )}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
          {saved === '1' ? 'You have not saved anything yet.' : 'Nothing here yet. Check back soon.'}
        </p>
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {open.map((o) => (
              <OpportunityCard key={o.id} opportunity={o} saved={savedSet.has(o.id)} />
            ))}
          </div>
          {closed.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-semibold">Closed</h2>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {closed.map((o) => (
                  <OpportunityCard key={o.id} opportunity={o} saved={savedSet.has(o.id)} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}
