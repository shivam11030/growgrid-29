import Link from 'next/link'
import { ClockIcon, PlayCircleIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { formatMinutes } from '@/lib/dates'
import type { CourseWithLessons } from '@/lib/types'

type CourseCardProps = {
  course: CourseWithLessons
  completedCount?: number
  enrolled?: boolean
}

export function CourseCard({ course, completedCount = 0, enrolled = false }: CourseCardProps) {
  const totalMinutes = course.lessons.reduce((sum, l) => sum + l.duration_minutes, 0)
  const percent = course.lessons.length
    ? Math.round((completedCount / course.lessons.length) * 100)
    : 0
  const thumb = course.thumbnail_video_id ?? course.lessons[0]?.youtube_video_id

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="relative aspect-video bg-muted">
        {thumb && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://i.ytimg.com/vi/${thumb}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="size-full object-cover"
          />
        )}
        <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
          <PlayCircleIcon className="size-12 text-white" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{course.category}</Badge>
          <Badge variant="outline">{course.level}</Badge>
        </div>
        <h3 className="text-lg font-semibold leading-snug text-balance">{course.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{course.description}</p>
        <div className="mt-auto flex flex-col gap-3 pt-1">
          {enrolled && (
            <div className="flex flex-col gap-1.5">
              <Progress value={percent} aria-label={`${course.title} progress`} />
              <span className="text-xs text-muted-foreground">
                {completedCount} of {course.lessons.length} lessons complete
              </span>
            </div>
          )}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <ClockIcon className="size-3.5" aria-hidden="true" />
              {formatMinutes(totalMinutes)}
            </span>
            <span>{course.lessons.length} lessons</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
