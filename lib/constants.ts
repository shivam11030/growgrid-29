export const INTERESTS = [
  'Programming',
  'Web Development',
  'AI and ML',
  'Data Science',
  'Cloud Computing',
  'Cybersecurity',
  'DSA',
  'Competitive Programming',
  'Aptitude',
  'Communication Skills',
  'Entrepreneurship',
  'Design',
] as const

export const DEGREES = [
  'B.Tech / B.E.',
  'B.Sc',
  'BCA',
  'B.Com',
  'BBA',
  'B.A.',
  'M.Tech',
  'MCA',
  'M.Sc',
  'MBA',
  'Diploma',
  'Other',
] as const

export const ACADEMIC_YEARS = [
  '1st year',
  '2nd year',
  '3rd year',
  '4th year',
  '5th year',
  'Postgraduate',
] as const

export const OPPORTUNITY_TYPES = [
  { value: 'scholarship', label: 'Scholarships' },
  { value: 'hackathon', label: 'Hackathons' },
  { value: 'event', label: 'Events' },
  { value: 'internship', label: 'Internships' },
] as const

export const INTEREST_TO_COURSE_KEYWORDS: Record<string, string[]> = {
  Programming: ['programming', 'python'],
  'Web Development': ['web', 'html', 'javascript', 'react'],
  'AI and ML': ['ai', 'ml'],
  'Data Science': ['data', 'sql', 'data-science'],
  'Cloud Computing': ['cloud', 'aws'],
  Cybersecurity: ['security'],
  DSA: ['dsa'],
  'Competitive Programming': ['competitive-programming', 'dsa'],
  Aptitude: ['placements'],
  'Communication Skills': ['communication'],
  Entrepreneurship: ['startup'],
  Design: ['design'],
}
