import type { Metadata } from 'next'
import { CtaBanner } from '@/components/marketing/cta-banner'
import { getCurrentUser } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About',
  description:
    'GrowGrid exists so every college student can find the right course and the right opportunity at the right time.',
}

const VALUES = [
  {
    title: 'Clarity over clutter',
    body: 'Students should see what to do next, not scroll through ten tabs to find it.',
  },
  {
    title: 'Access for everyone',
    body: 'Great learning and funding opportunities should not depend on which college you attend.',
  },
  {
    title: 'Consistency compounds',
    body: 'Small daily progress beats occasional bursts. Our tools are designed around that habit.',
  },
]

export default async function AboutPage() {
  const user = await getCurrentUser()

  return (
    <>
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
        <p className="text-sm font-semibold text-primary">About GrowGrid</p>
        <h1 className="mt-2 text-balance text-4xl font-bold sm:text-5xl">
          Helping students turn effort into opportunity
        </h1>
        <div className="mt-8 flex flex-col gap-5 text-pretty text-lg leading-relaxed text-muted-foreground">
          <p>
            Most college students have the ambition to grow but not a clear path. Good
            courses are scattered across the internet, and scholarships, hackathons and
            internships are announced in places that are easy to miss.
          </p>
          <p>
            GrowGrid brings both together. You learn through structured, curated video
            courses, track your progress, and see the opportunities that match your
            interests with deadlines front and centre.
          </p>
        </div>
      </section>
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold">What we believe</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {VALUES.map((value) => (
              <li key={value.title} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-sans text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="pt-16 md:pt-24">
        <CtaBanner signedIn={Boolean(user)} />
      </div>
    </>
  )
}
