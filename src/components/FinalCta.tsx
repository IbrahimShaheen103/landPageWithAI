import { ArrowRight } from '@phosphor-icons/react'
import { workshopContent } from '../content/workshop'
import { Button } from './ui/Button'

export interface FinalCtaProps {
  onReserve: (trigger?: HTMLElement | null) => void
}

export function FinalCta({ onReserve }: FinalCtaProps) {
  const { eyebrow, heading, cta, microcopy, supportLine } = workshopContent.finalCTA
  const headingId = 'final-cta-heading'

  return (
    <section
      id="final-cta"
      aria-labelledby={headingId}
      className="scroll-mt-24 bg-night py-16 text-light-on-night on-dark md:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:px-10">
        <p className="caption-3 text-yellow">{eyebrow}</p>
        <h2
          id={headingId}
          className="heading-4 max-w-3xl bg-linear-to-r from-white to-[#9B9B9B] bg-clip-text text-transparent md:heading-2"
        >
          {heading}
        </h2>
        <p className="body-2 max-w-3xl text-light-on-night">{supportLine}</p>
        <Button variant="primary" onClick={(event) => onReserve(event.currentTarget)}>
          {cta}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
        <p className="caption-2 text-light-on-night/80">{microcopy}</p>
      </div>
    </section>
  )
}
