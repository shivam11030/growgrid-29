import { CtaBanner } from '@/components/marketing/cta-banner'
import { Faq } from '@/components/marketing/faq'
import { FeatureGrid } from '@/components/marketing/feature-grid'
import { Hero } from '@/components/marketing/hero'
import { HowItWorks } from '@/components/marketing/how-it-works'
import { getCurrentUser } from '@/lib/data'

export default async function HomePage() {
  const user = await getCurrentUser()
  const signedIn = Boolean(user)

  return (
    <>
      <Hero signedIn={signedIn} />
      <FeatureGrid />
      <HowItWorks />
      <Faq />
      <CtaBanner signedIn={signedIn} />
    </>
  )
}
