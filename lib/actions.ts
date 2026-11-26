'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { ACADEMIC_YEARS, DEGREES, INTERESTS } from '@/lib/constants'
import type { ActionResult } from '@/lib/types'

async function requireUser() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return { supabase, user }
}

const UNAUTHENTICATED: ActionResult = {
  ok: false,
  error: 'Please sign in to continue.',
}
const GENERIC_ERROR: ActionResult = {
  ok: false,
  error: 'Something went wrong. Please try again.',
}

const uuid = z.string().uuid()

export async function enrollInCourse(courseId: string): Promise<ActionResult> {
  if (!uuid.safeParse(courseId).success) return GENERIC_ERROR
  const { supabase, user } = await requireUser()
  if (!user) return UNAUTHENTICATED

  const { data: course } = await supabase
    .from('courses')
    .select('slug, title')
    .eq('id', courseId)
    .maybeSingle()
  if (!course) return { ok: false, error: 'Course not found.' }

  const { error } = await supabase
    .from('enrollments')
    .upsert(
      { user_id: user.id, course_id: courseId },
      { onConflict: 'user_id,course_id', ignoreDuplicates: true },
    )
  if (error) return GENERIC_ERROR

  await supabase.from('activity_log').insert({
    user_id: user.id,
    type: 'enrolled',
    title: `Enrolled in ${course.title}`,
    href: `/courses/${course.slug}`,
  })

  revalidatePath('/dashboard')
  revalidatePath('/courses', 'layout')
  return { ok: true }
}

export async function setLessonCompleted(
  lessonId: string,
  completed: boolean,
): Promise<ActionResult> {
  if (!uuid.safeParse(lessonId).success) return GENERIC_ERROR
  const { supabase, user } = await requireUser()
  if (!user) return UNAUTHENTICATED

  const { data: lesson } = await supabase
    .from('lessons')
    .select('id, title, course_id, courses(slug, title)')
    .eq('id', lessonId)
    .maybeSingle()
  if (!lesson) return { ok: false, error: 'Lesson not found.' }

  const course = lesson.courses as unknown as { slug: string; title: string } | null

  if (completed) {
    const { error } = await supabase.from('lesson_progress').upsert(
      { user_id: user.id, lesson_id: lessonId, course_id: lesson.course_id },
      { onConflict: 'user_id,lesson_id', ignoreDuplicates: true },
    )
    if (error) {
      return { ok: false, error: 'Enroll in this course before tracking progress.' }
    }
    await supabase.from('activity_log').insert({
      user_id: user.id,
      type: 'lesson_completed',
      title: `Completed "${lesson.title}"`,
      href: course ? `/courses/${course.slug}` : null,
    })
  } else {
    const { error } = await supabase
      .from('lesson_progress')
      .delete()
      .eq('user_id', user.id)
      .eq('lesson_id', lessonId)
    if (error) return GENERIC_ERROR
  }

  await supabase
    .from('enrollments')
    .update({ last_accessed_at: new Date().toISOString() })
    .eq('user_id', user.id)
    .eq('course_id', lesson.course_id)

  revalidatePath('/dashboard')
  revalidatePath('/courses', 'layout')
  return { ok: true }
}

export async function setOpportunitySaved(
  opportunityId: string,
  saved: boolean,
): Promise<ActionResult> {
  if (!uuid.safeParse(opportunityId).success) return GENERIC_ERROR
  const { supabase, user } = await requireUser()
  if (!user) return UNAUTHENTICATED

  if (saved) {
    const { data: opportunity } = await supabase
      .from('opportunities')
      .select('title')
      .eq('id', opportunityId)
      .maybeSingle()
    if (!opportunity) return { ok: false, error: 'Opportunity not found.' }

    const { error } = await supabase.from('saved_opportunities').upsert(
      { user_id: user.id, opportunity_id: opportunityId },
      { onConflict: 'user_id,opportunity_id', ignoreDuplicates: true },
    )
    if (error) return GENERIC_ERROR
    await supabase.from('activity_log').insert({
      user_id: user.id,
      type: 'opportunity_saved',
      title: `Saved "${opportunity.title}"`,
      href: '/opportunities',
    })
  } else {
    const { error } = await supabase
      .from('saved_opportunities')
      .delete()
      .eq('user_id', user.id)
      .eq('opportunity_id', opportunityId)
    if (error) return GENERIC_ERROR
  }

  revalidatePath('/dashboard')
  revalidatePath('/opportunities')
  return { ok: true }
}

const profileSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name').max(100),
  college: z.string().trim().min(2, 'Enter your college').max(150),
  degree: z.enum(DEGREES),
  branch: z.string().trim().min(2, 'Enter your branch or major').max(100),
  academic_year: z.enum(ACADEMIC_YEARS),
  graduation_year: z.coerce
    .number()
    .int()
    .min(2020, 'Enter a valid graduation year')
    .max(2040, 'Enter a valid graduation year'),
  interests: z.array(z.enum(INTERESTS)).min(1, 'Pick at least one interest').max(12),
  goals: z.string().trim().max(500).optional().default(''),
})

export type ProfileInput = z.input<typeof profileSchema>

export async function saveProfile(
  input: ProfileInput,
  options: { completeOnboarding?: boolean } = {},
): Promise<ActionResult> {
  const parsed = profileSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Check your details.' }
  }
  const { supabase, user } = await requireUser()
  if (!user) return UNAUTHENTICATED

  const { error } = await supabase
    .from('profiles')
    .update({
      ...parsed.data,
      goals: parsed.data.goals || null,
      ...(options.completeOnboarding ? { onboarding_completed: true } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)
  if (error) return GENERIC_ERROR

  await supabase.from('activity_log').insert({
    user_id: user.id,
    type: options.completeOnboarding ? 'onboarding_completed' : 'profile_updated',
    title: options.completeOnboarding ? 'Completed onboarding' : 'Updated your profile',
    href: '/profile',
  })

  revalidatePath('/', 'layout')
  return { ok: true }
}

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(100),
  email: z.string().trim().email('Enter a valid email').max(200),
  subject: z.string().trim().min(3, 'Enter a subject').max(150),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(4000),
})

export async function submitContactMessage(
  input: z.input<typeof contactSchema>,
): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Check your message.' }
  }
  const supabase = await createClient()
  const { error } = await supabase.from('contact_messages').insert(parsed.data)
  if (error) return GENERIC_ERROR
  return { ok: true }
}
