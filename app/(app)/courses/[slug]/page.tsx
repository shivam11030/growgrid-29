import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ArrowLeftIcon } from 'lucide-react'
import { LessonPlayer } from '@/components/courses/lesson-player'
import { Badge } from '@/components/ui/badge'
import { getCoursesWithLessons, getCurrentUser, getUserProgressMap } from '@/lib/data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const course = (await getCoursesWithLessons()).find((c) => c.slug === slug)
  return { title: course?.title ?? 'Course' }
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const user = await getCurrentUser()
  if (!user) redirect('/auth/login')

  const course = (await getCoursesWithLessons()).find((c) => c.slug === slug)
  if (!course) notFound()

  const progress = (await getUserProgressMap(user.id))[course.id]

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/courses"
        className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" aria-hidden="true" />
        All courses
      </Link>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{course.category}</Badge>
          <Badge variant="outline">{course.level}</Badge>
        </div>
        <h1 className="text-3xl font-bold text-balance">{course.title}</h1>
        <p className="max-w-3xl text-pretty text-muted-foreground">{course.description}</p>
        {course.instructor && <p className="text-sm text-muted-foreground">Taught by {course.instructor}</p>}
      </div>
      <LessonPlayer
        key={course.id}
        course={course}
        enrolled={Boolean(progress?.enrolled)}
        completedLessonIds={progress?.completedLessonIds ?? []}
      />
    </div>
  )
}
