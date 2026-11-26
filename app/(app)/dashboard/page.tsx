import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRightIcon, BookOpenIcon, CheckCircle2Icon, ClockIcon, FlameIcon } from 'lucide-react'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { StatCard } from '@/components/dashboard/stat-card'
import { WeeklyChart } from '@/components/dashboard/weekly-chart'
import { CourseCard } from '@/components/courses/course-card'
import { OpportunityCard } from '@/components/opportunities/opportunity-card'
import { buttonVariants } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { getCurrentUser, getDashboardData, getProfile, profileCompletion } from '@/lib/data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Dashboard' }

function Section({
  title,
  href,
  children,
}: {
  title: string
  href?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        {href && (
          <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            View all
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

function EmptyState({ message, href, cta }: { message: string; href: string; cta: string }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed p-6">
      <p className="text-sm text-muted-foreground">{message}</p>
      <Link href={href} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>
        {cta}
      </Link>
    </div>
  )
}

export default async function DashboardPage() {
  const user = await getCurrentUser()
  const profile = await getProfile()
  if (!user || !profile) redirect('/auth/login')

  const data = await getDashboardData(user.id, profile)
  const completion = profileCompletion(profile)
  const firstName = profile.full_name?.split(' ')[0] ?? 'there'
  const savedIds = new Set(data.saved.map((o) => o.id))

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Welcome back, {firstName}</h1>
        <p className="text-muted-foreground">
          {profile.degree && profile.branch
            ? `${profile.degree} in ${profile.branch}${profile.college ? `, ${profile.college}` : ''}`
            : 'Here is where you stand today.'}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Courses in progress"
          value={String(data.stats.enrolledCount)}
          hint="Courses you are enrolled in"
          icon={BookOpenIcon}
        />
        <StatCard
          label="Lessons completed"
          value={String(data.stats.completedLessons)}
          hint="Across all courses"
          icon={CheckCircle2Icon}
        />
        <StatCard
          label="Learning hours"
          value={String(data.stats.learningHours)}
          hint="From completed lessons"
          icon={ClockIcon}
        />
        <StatCard
          label="Day streak"
          value={String(data.stats.streakDays)}
          hint={data.stats.streakDays > 0 ? 'Consecutive days with a lesson' : 'Finish a lesson to start one'}
          icon={FlameIcon}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 lg:col-span-2">
          <h2 className="mb-4 text-xl font-semibold">This week</h2>
          <WeeklyChart data={data.weekly} />
        </div>
        <div className="flex flex-col gap-4 rounded-xl border bg-card p-5">
          <h2 className="text-xl font-semibold">Profile</h2>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Completion</span>
              <span className="font-semibold tabular-nums">{completion.percent}%</span>
            </div>
            <Progress value={completion.percent} aria-label="Profile completion" />
          </div>
          {completion.missing.length > 0 ? (
            <p className="text-sm text-muted-foreground">Add: {completion.missing.join(', ')}.</p>
          ) : (
            <p className="text-sm text-muted-foreground">Your profile is complete.</p>
          )}
          <Link
            href="/profile"
            className={cn(buttonVariants({ variant: 'outline' }), 'mt-auto')}
          >
            Edit profile
          </Link>
        </div>
      </div>

      <Section title="Continue learning" href="/courses">
        {data.continueLearning.length === 0 ? (
          <EmptyState
            message="You have not enrolled in a course yet. Pick one below to get started."
            href="/courses"
            cta="Browse courses"
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.continueLearning.slice(0, 3).map(({ course, completed, percent, nextLesson }) => (
              <Link
                key={course.id}
                href={`/courses/${course.slug}`}
                className="flex flex-col gap-3 rounded-xl border bg-card p-5 transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <h3 className="text-lg font-semibold leading-snug text-balance">{course.title}</h3>
                <Progress value={percent} aria-label={`${course.title} progress`} />
                <p className="text-sm text-muted-foreground">
                  {completed} of {course.lessons.length} lessons complete
                </p>
                <p className="text-sm font-medium text-primary">
                  {nextLesson ? `Next: ${nextLesson.title}` : 'Course complete'}
                </p>
              </Link>
            ))}
          </div>
        )}
      </Section>

      {data.recommended.length > 0 && (
        <Section title="Recommended for you" href="/courses">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.recommended.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </Section>
      )}

      <Section title="Upcoming deadlines" href="/opportunities">
        {data.upcoming.length === 0 ? (
          <EmptyState
            message="No upcoming deadlines right now."
            href="/opportunities"
            cta="Explore opportunities"
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {data.upcoming.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
                saved={savedIds.has(opportunity.id)}
              />
            ))}
          </div>
        )}
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Saved opportunities" href="/opportunities?saved=1">
          {data.saved.length === 0 ? (
            <EmptyState
              message="Bookmark scholarships, hackathons and events to keep them here."
              href="/opportunities"
              cta="Find opportunities"
            />
          ) : (
            <ul className="flex flex-col gap-3">
              {data.saved.map((o) => (
                <li key={o.id} className="rounded-lg border bg-card px-4 py-3">
                  <p className="text-sm font-medium">{o.title}</p>
                  <p className="text-xs text-muted-foreground">{o.organizer}</p>
                </li>
              ))}
            </ul>
          )}
        </Section>
        <Section title="Recent activity">
          <div className="rounded-xl border bg-card p-5">
            <ActivityFeed items={data.activity} />
          </div>
        </Section>
      </div>
    </div>
  )
}
