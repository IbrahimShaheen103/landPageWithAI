import { workshopContent } from '../content/workshop'
import { Button } from './ui/Button'
import { BuildBoard } from './BuildBoard'

export interface HeroProps {
  onReserve: (trigger?: HTMLElement | null) => void
}

function initialsFromName(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
}

export function Hero({ onReserve }: HeroProps) {
  const proof = workshopContent.heroProof
  const headingId = 'hero-heading'

  return (
    <section
      id="hero"
      aria-labelledby={headingId}
      className="px-6 pb-16 pt-24 md:px-10 md:pb-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8">
        <div className="flex w-full min-w-0 max-w-hero flex-col gap-8">
          <p className="caption-3 flex items-center gap-2 text-ink">
            <span aria-hidden="true" className="size-4 rounded-full bg-yellow" />
            {workshopContent.eyebrow}
          </p>
          <h1
            id={headingId}
            className="heading-3 md:heading-2 lg:heading-1 max-w-hero bg-linear-to-r from-black to-muted bg-clip-text text-transparent"
          >
            {workshopContent.headline.lead}
            <br className="hidden sm:block" /> {workshopContent.headline.rest}
          </h1>
          <p className="max-w-hero title-2 text-ink">{workshopContent.subheadline}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Button onClick={(event) => onReserve(event.currentTarget)}>
              {workshopContent.primaryCTA}
            </Button>
            <p className="body-5 text-ink">{workshopContent.microcopy}</p>
          </div>
          <article className="rounded-2xl border border-line bg-surface p-4">
            <p className="body-3 text-ink">{proof.quote}</p>
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-ink text-light-on-night caption-3">
                {initialsFromName(proof.author)}
              </span>
              <div className="flex flex-col">
                <p className="title-4 text-ink">{proof.author}</p>
                <p className="body-6 text-ink">{proof.roleCompany}</p>
              </div>
            </div>
          </article>
        </div>
        <div className="min-w-0">
          <BuildBoard />
        </div>
      </div>
    </section>
  )
}
