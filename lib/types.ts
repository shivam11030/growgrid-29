export type Profile = {
  id: string
  full_name: string | null
  email: string | null
  college: string | null
  degree: string | null
  branch: string | null
  academic_year: string | null
  graduation_year: number | null
  interests: string[]
  goals: string | null
  onboarding_completed: boolean
}

export type Course = {
  id: string
  slug: string
  title: string
  description: string
  category: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  instructor: string | null
  thumbnail_video_id: string | null
  tags: string[]
}

export type Lesson = {
  id: string
  course_id: string
  position: number
  title: string
  youtube_video_id: string
  duration_minutes: number
}

export type CourseWithLessons = Course & { lessons: Lesson[] }

export type OpportunityType = 'scholarship' | 'hackathon' | 'event' | 'internship'

export type Opportunity = {
  id: string
  type: OpportunityType
  title: string
  organizer: string
  description: string
  mode: 'online' | 'in-person' | 'hybrid'
  location: string | null
  starts_at: string | null
  deadline_at: string | null
  url: string | null
  tags: string[]
  is_sample: boolean
}

export type ActivityItem = {
  id: string
  type: string
  title: string
  href: string | null
  created_at: string
}

export type ActionResult = { ok: true } | { ok: false; error: string }
