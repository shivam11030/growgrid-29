import Link from 'next/link'
import { BookmarkIcon, CheckCircle2Icon, GraduationCapIcon, SparklesIcon } from 'lucide-react'
import { formatDate } from '@/lib/dates'
import type { ActivityItem } from '@/lib/types'

const ICONS: Record<string, typeof SparklesIcon> = {
  enrolled: GraduationCapIcon,
  lesson_completed: CheckCircle2Icon,
  opportunity_saved: BookmarkIcon,
}

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Your recent activity will appear here once you enroll in a course or save an opportunity.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => {
        const Icon = ICONS[item.type] ?? SparklesIcon
        const body = (
          <>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium">{item.title}</span>
              <span className="text-xs text-muted-foreground">{formatDate(item.created_at)}</span>
            </span>
          </>
        )
        return (
          <li key={item.id}>
            {item.href ? (
              <Link href={item.href} className="flex items-center gap-3 rounded-lg hover:bg-muted/60">
                {body}
              </Link>
            ) : (
              <div className="flex items-center gap-3">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
