import { workshopContent } from '../content/workshop'
import { Accordion } from './ui/Accordion'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Faq() {
  const { eyebrow, heading, items } = workshopContent.faqSection
  const headingId = 'faq-heading'

  return (
    <section
      id="faq"
      aria-labelledby={headingId}
      className="scroll-mt-24 px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading id={headingId} eyebrow={eyebrow} title={heading} />
        <Accordion items={items} className="max-w-4xl" />
      </Reveal>
    </section>
  )
}
