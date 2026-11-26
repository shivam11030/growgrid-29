import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const FAQS = [
  {
    question: 'Is GrowGrid free for students?',
    answer:
      'Yes. Creating an account, enrolling in courses and saving opportunities is free.',
  },
  {
    question: 'Where do the courses come from?',
    answer:
      'Each course is a curated sequence of public YouTube lessons from well-known educators. GrowGrid adds structure, progress tracking and recommendations on top.',
  },
  {
    question: 'Are the opportunities verified?',
    answer:
      'Listings link to the organiser and are marked when they are sample entries. Always confirm eligibility and deadlines on the official site before applying.',
  },
  {
    question: 'How is my learning time calculated?',
    answer:
      'Learning hours add up the listed duration of every lesson you mark as complete. Your streak counts consecutive days on which you completed at least one lesson.',
  },
  {
    question: 'Who can see my profile?',
    answer:
      'Only you. Your profile, progress and saved items are protected by row level security so no other student can read them.',
  },
]

export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
      <div className="text-center">
        <p className="text-sm font-semibold text-primary">FAQ</p>
        <h2 className="mt-2 text-balance text-3xl font-bold sm:text-4xl">
          Questions, answered
        </h2>
      </div>
      <Accordion className="mt-10">
        {FAQS.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="text-base">{faq.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
