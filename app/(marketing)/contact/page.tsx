import type { Metadata } from 'next'
import { ContactForm } from '@/components/marketing/contact-form'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Questions, feedback or partnership ideas? Send the GrowGrid team a message.',
}

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 md:py-24">
      <p className="text-sm font-semibold text-primary">Contact</p>
      <h1 className="mt-2 text-balance text-4xl font-bold">We would love to hear from you</h1>
      <p className="mt-4 mb-10 text-pretty text-muted-foreground">
        Ask a question, report a problem or suggest an opportunity we should list.
      </p>
      <ContactForm />
    </section>
  )
}
