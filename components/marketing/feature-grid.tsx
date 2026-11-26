import {
  BotMessageSquareIcon,
  CompassIcon,
  GraduationCapIcon,
  LayoutDashboardIcon,
  TargetIcon,
  TrendingUpIcon,
} from 'lucide-react'

export const FEATURES = [
  {
    icon: GraduationCapIcon,
    title: 'Structured learning paths',
    description:
      'Curated courses built from high-quality video lessons across programming, web, data, AI and cloud. Enrol, watch and tick off lessons as you go.',
  },
  {
    icon: CompassIcon,
    title: 'One feed of opportunities',
    description:
      'Scholarships, hackathons, events and internships in a single searchable list with deadlines that are hard to miss.',
  },
  {
    icon: TargetIcon,
    title: 'Personalised to you',
    description:
      'Tell us your degree, year and interests once. Recommendations and priorities adapt to where you are in college.',
  },
  {
    icon: TrendingUpIcon,
    title: 'Progress you can see',
    description:
      'Track lessons completed, learning hours and your daily streak so consistency becomes a habit, not an accident.',
  },
  {
    icon: LayoutDashboardIcon,
    title: 'A dashboard that works',
    description:
      'Continue where you left off, review saved opportunities and see recent activity the moment you sign in.',
  },
  {
    icon: BotMessageSquareIcon,
    title: 'AI learning assistant',
    description:
      'An assistant that explains concepts, suggests what to study next and helps you plan, arriving soon on top of your learning data.',
    badge: 'Coming soon',
  },
] as const

export function FeatureGrid({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const Heading = headingLevel
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold text-primary">Everything in one grid</p>
        <Heading className="mt-2 text-balance text-3xl font-bold sm:text-4xl">
          The tools a student actually needs to grow
        </Heading>
        <p className="mt-4 text-pretty text-muted-foreground">
          Stop juggling playlists, spreadsheets and a dozen newsletters. GrowGrid keeps
          learning and opportunities side by side.
        </p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <li
            key={feature.title}
            className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <feature.icon className="size-5" />
            </span>
            <h3 className="flex flex-wrap items-center gap-2 font-sans text-lg font-semibold">
              {feature.title}
              {'badge' in feature && (
                <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                  {feature.badge}
                </span>
              )}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
