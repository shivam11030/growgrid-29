import type { Metadata } from 'next'
import { CtaBanner } from '@/components/marketing/cta-banner'
import { FeatureGrid } from '@/components/marketing/feature-grid'
import { HowItWorks } from '@/components/marketing/how-it-works'
import { getCurrentUser } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Structured courses, a unified opportunities feed, progress tracking and a personalised dashboard for college students.',
}

export default async function FeaturesPage() {
  const user = await getCurrentUser()

  return (
    <>
      <FeatureGrid headingLevel="h1" />
      <HowItWorks />
      <div className="pt-16 md:pt-24">
        <CtaBanner signedIn={Boolean(user)} />
      </div>
    </>
  )
}
