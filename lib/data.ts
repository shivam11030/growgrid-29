import 'server-only'
import { cache } from 'react'
import { createClient } from '@/lib/supabase/server'
import { INTEREST_TO_COURSE_KEYWORDS } from '@/lib/constants'
import { computeStreak, dayKey } from '@/lib/dates'
import type {
  ActivityItem,
  Course,
  CourseWithLessons,
  Lesson,
  Opportunity,
  Profile,
} from '@/lib/types'

export const getCurrentUser = cache(async () => {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
})

export const getProfile = cache(async (): Promise<Profile | null> => {
  const user = await getCurrentUser()
  if (!user) return null
  const supabase = await createClient()
  const { data } = await supabase
    .from('profiles')
    .select(
      'id, full_name, email, college, degree, branch, academic_year, graduation_year, interests, goals, onboarding_completed',
    )
    .eq('id', user.id)
    .maybeSingle()
  return (data as Profile | null) ?? null
})

export async function getCoursesWithLessons(): Promise<CourseWithLessons[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('courses')
    .select(
      'id, slug, title, description, category, level, instructor, thumbnail_video_id, tags, lessons(id, course_id, position, title, youtube_video_id, duration_minutes)',
    )
    .order('created_at', { ascending: true })
  return ((data ?? []) as unknown as CourseWithLessons[]).map((course) => ({
    ...course,
    lessons: [...course.lessons].sort((a, b) => a.position - b.position),
  }))
}

export type CourseProgress = {
  enrolled: boolean
  completedLessonIds: string[]
  lastAccessedAt: string | null
}

export async function getUserProgressMap(
  userId: string,
): Promise<Record<string, CourseProgress>> {
  const supabase = await createClient()
  const [{ data: enrollments }, { data: progress }] = await Promise.all([
    supabase
      .from('enrollments')
      .select('course_id, last_accessed_at')
      .eq('user_id', userId),
    supabase
      .from('lesson_progress')
      .select('course_id, lesson_id')
      .eq('user_id', userId),
  ])

  const map: Record<string, CourseProgress> = {}
  for (const e of enrollments ?? []) {
    map[e.course_id] = {
      enrolled: true,
      completedLessonIds: [],
      lastAccessedAt: e.last_accessed_at,
    }
  }
  for (const p of progress ?? []) {
    if (map[p.course_id]) map[p.course_id].completedLessonIds.push(p.lesson_id)
  }
  return map
}

export async function getOpportunities(): Promise<Opportunity[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('opportunities')
    .select(
      'id, type, title, organizer, description, mode, location, starts_at, deadline_at, url, tags, is_sample',
    )
    .order('deadline_at', { ascending: true, nullsFirst: false })
  return (data ?? []) as Opportunity[]
}

export async function getSavedOpportunityIds(userId: string): Promise<string[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('saved_opportunities')
    .select('opportunity_id')
    .eq('user_id', userId)
  return (data ?? []).map((row) => row.opportunity_id)
}

export type WeeklyPoint = { day: string; hours: number }

export type DashboardData = {
  stats: {
    enrolledCount: number
    completedLessons: number
    learningHours: number
    streakDays: number
  }
  continueLearning: Array<{
    course: CourseWithLessons
    completed: number
    percent: number
    nextLesson: Lesson | null
  }>
  recommended: CourseWithLessons[]
  upcoming: Opportunity[]
  saved: Opportunity[]
  weekly: WeeklyPoint[]
  activity: ActivityItem[]
}

export async function getDashboardData(
  userId: string,
  profile: Profile,
): Promise<DashboardData> {
  const supabase = await createClient()
  const [courses, progressMap, opportunities, savedIds, completedRows, activityRows] =
    await Promise.all([
      getCoursesWithLessons(),
      getUserProgressMap(userId),
      getOpportunities(),
      getSavedOpportunityIds(userId),
      supabase
        .from('lesson_progress')
        .select('lesson_id, completed_at')
        .eq('user_id', userId)
        .order('completed_at', { ascending: false }),
      supabase
        .from('activity_log')
        .select('id, type, title, href, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(8),
    ])

  const lessonById = new Map<string, Lesson>()
  for (const course of courses) {
    for (const lesson of course.lessons) lessonById.set(lesson.id, lesson)
  }

  const completed = completedRows.data ?? []
  const totalMinutes = completed.reduce(
    (sum, row) => sum + (lessonById.get(row.lesson_id)?.duration_minutes ?? 0),
    0,
  )

  const completedDays = completed.map((row) => dayKey(new Date(row.completed_at)))
  const streakDays = computeStreak(completedDays)

  const weekly: WeeklyPoint[] = []
  const minutesByDay = new Map<string, number>()
  for (const row of completed) {
    const key = dayKey(new Date(row.completed_at))
    minutesByDay.set(
      key,
      (minutesByDay.get(key) ?? 0) + (lessonById.get(row.lesson_id)?.duration_minutes ?? 0),
    )
  }
  for (let i = 6; i >= 0; i--) {
    const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000)
    weekly.push({
      day: new Intl.DateTimeFormat('en-IN', {
        weekday: 'short',
        timeZone: 'Asia/Kolkata',
      }).format(date),
      hours: Math.round(((minutesByDay.get(dayKey(date)) ?? 0) / 60) * 10) / 10,
    })
  }

  const continueLearning = courses
    .filter((course) => progressMap[course.id]?.enrolled)
    .map((course) => {
      const done = progressMap[course.id].completedLessonIds
      const nextLesson = course.lessons.find((l) => !done.includes(l.id)) ?? null
      return {
        course,
        completed: done.length,
        percent: course.lessons.length
          ? Math.round((done.length / course.lessons.length) * 100)
          : 0,
        nextLesson,
        lastAccessedAt: progressMap[course.id].lastAccessedAt ?? '',
      }
    })
    .sort((a, b) => b.lastAccessedAt.localeCompare(a.lastAccessedAt))
    .map(({ lastAccessedAt: _ignored, ...rest }) => rest)

  const recommended = recommendCourses(
    courses.filter((c) => !progressMap[c.id]?.enrolled),
    profile.interests,
  ).slice(0, 3)

  const now = Date.now()
  const upcoming = opportunities
    .filter((o) => o.deadline_at && new Date(o.deadline_at).getTime() >= now)
    .slice(0, 4)
  const saved = opportunities.filter((o) => savedIds.includes(o.id)).slice(0, 4)

  return {
    stats: {
      enrolledCount: continueLearning.length,
      completedLessons: completed.length,
      learningHours: Math.round((totalMinutes / 60) * 10) / 10,
      streakDays,
    },
    continueLearning,
    recommended,
    upcoming,
    saved,
    weekly,
    activity: (activityRows.data ?? []) as ActivityItem[],
  }
}

export function recommendCourses<T extends Course>(courses: T[], interests: string[]): T[] {
  const keywords = new Set(
    interests.flatMap((interest) => INTEREST_TO_COURSE_KEYWORDS[interest] ?? []),
  )
  const score = (course: Course) => {
    let s = 0
    if (interests.includes(course.category)) s += 3
    for (const tag of course.tags) if (keywords.has(tag)) s += 1
    return s
  }
  return [...courses].sort((a, b) => score(b) - score(a))
}

export function profileCompletion(profile: Profile): {
  percent: number
  missing: string[]
} {
  const checks: Array<[string, boolean]> = [
    ['Full name', Boolean(profile.full_name)],
    ['College', Boolean(profile.college)],
    ['Degree', Boolean(profile.degree)],
    ['Branch', Boolean(profile.branch)],
    ['Academic year', Boolean(profile.academic_year)],
    ['Graduation year', Boolean(profile.graduation_year)],
    ['Interests', profile.interests.length > 0],
    ['Goals', Boolean(profile.goals)],
  ]
  const done = checks.filter(([, ok]) => ok).length
  return {
    percent: Math.round((done / checks.length) * 100),
    missing: checks.filter(([, ok]) => !ok).map(([label]) => label),
  }
}
