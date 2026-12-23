import {
  ClipboardText,
  Coins,
  Code,
  ListChecks,
} from '@phosphor-icons/react'
import type { ComponentType } from 'react'
import { workshopContent } from '../content/workshop'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

type IconComponent = ComponentType<{ 'aria-hidden'?: boolean | 'true'; className?: string }>

const outcomeIcons: IconComponent[] = [Code, ClipboardText, ListChecks, Coins]

export function Outcomes() {
  const { heading, intro, cards } = workshopContent.outcomes
  const headingId = 'outcomes-heading'

  return (
    <section
      id="outcomes"
      aria-labelledby={headingId}
      className="scroll-mt-24 px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading id={headingId} title={heading} intro={intro} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = outcomeIcons[index] ?? Code
            return (
              <article
                key={card.title}
                className="min-w-0 rounded-2xl border border-line bg-surface p-6 text-ink"
              >
                <div className="flex flex-col gap-4">
                  <span className="flex size-10 items-center justify-center bg-yellow text-ink">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="title-1">{card.title}</h3>
                  <p className="body-3 text-ink">{card.body}</p>
                </div>
              </article>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
