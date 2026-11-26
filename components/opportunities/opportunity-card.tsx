'use client'

import { useRouter } from 'next/navigation'
import { useOptimistic, useState, useTransition } from 'react'
import { BookmarkIcon, CalendarIcon, ExternalLinkIcon, MapPinIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { setOpportunitySaved } from '@/lib/actions'
import { daysUntil, formatDate } from '@/lib/dates'
import type { Opportunity } from '@/lib/types'
import { cn } from '@/lib/utils'

const TYPE_LABEL: Record<Opportunity['type'], string> = {
  scholarship: 'Scholarship',
  hackathon: 'Hackathon',
  event: 'Event',
  internship: 'Internship',
}

export function OpportunityCard({ opportunity, saved }: { opportunity: Opportunity; saved: boolean }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [optimisticSaved, setOptimisticSaved] = useOptimistic(saved)
  const [error, setError] = useState<string | null>(null)

  const remaining = opportunity.deadline_at ? daysUntil(opportunity.deadline_at) : null
  const closed = remaining !== null && remaining < 0
  const urgent = remaining !== null && remaining >= 0 && remaining <= 7

  function toggle() {
    setError(null)
    startTransition(async () => {
      setOptimisticSaved(!saved)
      const result = await setOpportunitySaved(opportunity.id, !saved)
      if (!result.ok) {
        setError(result.error)
        return
      }
      router.refresh()
    })
  }

  return (
    <article className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{TYPE_LABEL[opportunity.type]}</Badge>
          <Badge variant="outline" className="capitalize">
            {opportunity.mode}
          </Badge>
          {opportunity.is_sample && <Badge variant="outline">Sample listing</Badge>}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggle}
          disabled={pending}
          aria-pressed={optimisticSaved}
          aria-label={optimisticSaved ? `Remove ${opportunity.title} from saved` : `Save ${opportunity.title}`}
        >
          <BookmarkIcon className={cn(optimisticSaved && 'fill-primary text-primary')} />
        </Button>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold leading-snug text-balance">{opportunity.title}</h3>
        <p className="text-sm text-muted-foreground">{opportunity.organizer}</p>
      </div>

      <p className="line-clamp-3 text-sm text-muted-foreground">{opportunity.description}</p>

      <div className="mt-auto flex flex-col gap-2 text-sm">
        {opportunity.deadline_at && (
          <span
            className={cn(
              'inline-flex items-center gap-2',
              urgent && 'font-medium text-destructive',
              closed && 'text-muted-foreground line-through',
            )}
          >
            <CalendarIcon className="size-4" aria-hidden="true" />
            {closed
              ? `Closed ${formatDate(opportunity.deadline_at)}`
              : `Apply by ${formatDate(opportunity.deadline_at)} (${remaining === 0 ? 'today' : `${remaining} days left`})`}
          </span>
        )}
        {opportunity.location && (
          <span className="inline-flex items-center gap-2 text-muted-foreground">
            <MapPinIcon className="size-4" aria-hidden="true" />
            {opportunity.location}
          </span>
        )}
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {opportunity.url && (
        <a
          href={opportunity.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          Visit official site
          <ExternalLinkIcon className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </article>
  )
}
