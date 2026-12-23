import { CheckCircle, XCircle } from '@phosphor-icons/react'
import { workshopContent } from '../content/workshop'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Gap() {
  const { heading, body, cards } = workshopContent.gap
  const headingId = 'gap-heading'

  return (
    <section
      id="gap"
      aria-labelledby={headingId}
      className="scroll-mt-24 px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading id={headingId} title={heading} intro={body} />
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card, index) => {
            const isHighlight = index === 1
            return (
              <article
                key={card.title}
                className={
                  isHighlight
                    ? 'rounded-2xl bg-yellow p-6 text-ink'
                    : 'rounded-2xl border border-line bg-surface p-6 text-ink'
                }
              >
                <div className="flex flex-col gap-6">
                  <h3 className="heading-5">{card.title}</h3>
                  <ul className="flex flex-col gap-4">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        {isHighlight ? (
                          <CheckCircle
                            aria-hidden="true"
                            className="mt-1 size-6 shrink-0 text-ink"
                          />
                        ) : (
                          <XCircle
                            aria-hidden="true"
                            className="mt-1 size-6 shrink-0 text-muted"
                          />
                        )}
                        <span
                          className={
                            isHighlight ? 'body-2 text-ink' : 'body-3 text-muted'
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
