const STEPS = [
  {
    title: 'Create your profile',
    description:
      'Sign up with your college email, add your degree, year and interests. It takes about two minutes.',
  },
  {
    title: 'Learn at your pace',
    description:
      'Enrol in recommended courses, watch lessons and mark them complete to build your streak.',
  },
  {
    title: 'Act on opportunities',
    description:
      'Save scholarships, hackathons, events and internships and see what is closing next on your dashboard.',
  },
]

export function HowItWorks() {
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-primary">How it works</p>
          <h2 className="mt-2 text-balance text-3xl font-bold sm:text-4xl">
            From sign-up to momentum in three steps
          </h2>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                {index + 1}
              </span>
              <h3 className="font-sans text-lg font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
