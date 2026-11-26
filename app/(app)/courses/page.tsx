import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { CourseCard } from '@/components/courses/course-card'
import { getCoursesWithLessons, getCurrentUser, getProfile, getUserProgressMap, recommendCourses } from '@/lib/data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Courses' }

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const user = await getCurrentUser()
  const profile = await getProfile()
  if (!user || !profile) redirect('/auth/login')

  const [courses, progress] = await Promise.all([getCoursesWithLessons(), getUserProgressMap(user.id)])
  const categories = [...new Set(courses.map((c) => c.category))]
  const filtered = category ? courses.filter((c) => c.category === category) : courses
  const ordered = category ? filtered : recommendCourses(filtered, profile.interests)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Courses</h1>
        <p className="text-muted-foreground">
          Free video courses, organised into lessons with progress tracking.
        </p>
      </div>

      <nav aria-label="Course categories" className="flex flex-wrap gap-2">
        {[{ label: 'All', value: undefined }, ...categories.map((c) => ({ label: c, value: c }))].map((item) => {
          const active = item.value === category
          return (
            <Link
              key={item.label}
              href={item.value ? `/courses?category=${encodeURIComponent(item.value)}` : '/courses'}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'inline-flex h-9 items-center rounded-full border px-3.5 text-sm font-medium transition-colors',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'bg-card hover:border-primary/50',
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      {ordered.length === 0 ? (
        <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
          No courses in this category yet.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {ordered.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              enrolled={progress[course.id]?.enrolled}
              completedCount={progress[course.id]?.completedLessonIds.length ?? 0}
            />
          ))}
        </div>
      )}
    </div>
  )
}
