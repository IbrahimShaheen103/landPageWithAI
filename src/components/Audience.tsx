import { CheckCircle, XCircle } from '@phosphor-icons/react'
import { workshopContent } from '../content/workshop'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Audience() {
  const { heading, builtForLabel, notBuiltForLabel, builtFor, notBuiltFor } =
    workshopContent.audience
  const headingId = 'who-it-is-for-heading'

  return (
    <section
      id="who-it-is-for"
      aria-labelledby={headingId}
      className="scroll-mt-24 bg-surface px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading id={headingId} title={heading} />
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-line bg-paper p-6 text-ink">
            <div className="flex flex-col gap-6">
              <h3 className="heading-5">{builtForLabel}</h3>
              <ul className="flex flex-col gap-4">
                {builtFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle
                      aria-hidden="true"
                      className="mt-1 size-6 shrink-0 text-ink"
                    />
                    <span className="body-3 text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <article className="rounded-2xl border border-line bg-surface p-6 text-ink">
            <div className="flex flex-col gap-6">
              <h3 className="heading-5">{notBuiltForLabel}</h3>
              <ul className="flex flex-col gap-4">
                {notBuiltFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle
                      aria-hidden="true"
                      className="mt-1 size-6 shrink-0 text-muted"
                    />
                    <span className="body-3 text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </Reveal>
    </section>
  )
}
