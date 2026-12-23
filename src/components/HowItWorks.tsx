import { workshopContent } from '../content/workshop'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function HowItWorks() {
  const { heading, steps } = workshopContent.howItWorks
  const headingId = 'how-it-works-heading'

  return (
    <section
      id="how-it-works"
      aria-labelledby={headingId}
      className="scroll-mt-24 px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading id={headingId} title={heading} />
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="min-w-0 rounded-2xl border border-line bg-surface p-6 text-ink"
            >
              <div className="flex flex-col gap-4">
                <span className="title-4 flex size-10 items-center justify-center bg-yellow text-ink">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="heading-5">{step.title}</h3>
                <p className="body-3 text-ink">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
