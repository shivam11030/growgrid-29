'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { CheckCircle2Icon, CircleIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { enrollInCourse, setLessonCompleted } from '@/lib/actions'
import { formatMinutes } from '@/lib/dates'
import type { CourseWithLessons } from '@/lib/types'
import { cn } from '@/lib/utils'

type LessonPlayerProps = {
  course: CourseWithLessons
  enrolled: boolean
  completedLessonIds: string[]
}

export function LessonPlayer({ course, enrolled, completedLessonIds }: LessonPlayerProps) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const firstIncomplete = course.lessons.find((l) => !completedLessonIds.includes(l.id)) ?? course.lessons[0]
  const [activeId, setActiveId] = useState(firstIncomplete?.id)
  const [error, setError] = useState<string | null>(null)

  const active = course.lessons.find((l) => l.id === activeId) ?? course.lessons[0]
  const done = new Set(completedLessonIds)
  const percent = course.lessons.length ? Math.round((done.size / course.lessons.length) * 100) : 0

  function run(action: () => Promise<{ ok: true } | { ok: false; error: string }>) {
    setError(null)
    startTransition(async () => {
      const result = await action()
      if (!result.ok) {
        setError(result.error)
        return
      }
      router.refresh()
    })
  }

  if (!active) return <p className="text-muted-foreground">This course has no lessons yet.</p>

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex flex-col gap-4">
        <div className="aspect-video overflow-hidden rounded-xl border bg-black">
          {enrolled ? (
            <iframe
              key={active.id}
              src={`https://www.youtube-nocookie.com/embed/${active.youtube_video_id}?rel=0`}
              title={active.title}
              className="size-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-4 p-6 text-center text-white">
              <p className="max-w-sm text-pretty">Enroll for free to watch lessons and track your progress.</p>
              <Button size="lg" disabled={pending} onClick={() => run(() => enrollInCourse(course.id))}>
                {pending ? 'Enrolling...' : 'Enroll in this course'}
              </Button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold">{active.title}</h2>
            <p className="text-sm text-muted-foreground">{formatMinutes(active.duration_minutes)}</p>
          </div>
          {enrolled && (
            <Button
              variant={done.has(active.id) ? 'outline' : 'default'}
              disabled={pending}
              onClick={() => run(() => setLessonCompleted(active.id, !done.has(active.id)))}
            >
              {done.has(active.id) ? 'Mark as not complete' : 'Mark as complete'}
            </Button>
          )}
        </div>
        {error && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>

      <aside className="flex flex-col gap-4 rounded-xl border bg-card p-4 lg:self-start">
        {enrolled && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Progress</span>
              <span className="tabular-nums text-muted-foreground">
                {done.size}/{course.lessons.length}
              </span>
            </div>
            <Progress value={percent} aria-label="Course progress" />
          </div>
        )}
        <ol className="flex flex-col gap-1">
          {course.lessons.map((lesson, index) => {
            const isActive = lesson.id === active.id
            const isDone = done.has(lesson.id)
            return (
              <li key={lesson.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(lesson.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                    isActive ? 'bg-secondary' : 'hover:bg-muted',
                  )}
                >
                  {isDone ? (
                    <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-label="Completed" />
                  ) : (
                    <CircleIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  )}
                  <span className="flex min-w-0 flex-col">
                    <span className="font-medium">
                      {index + 1}. {lesson.title}
                    </span>
                    <span className="text-xs text-muted-foreground">{formatMinutes(lesson.duration_minutes)}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </aside>
    </div>
  )
}
