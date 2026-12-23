import {
  CalendarBlank,
  CheckCircle,
  Clock,
  MonitorPlay,
  UsersThree,
} from '@phosphor-icons/react'
import type { ComponentType } from 'react'
import { workshopContent } from '../content/workshop'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'

type IconComponent = ComponentType<{ 'aria-hidden'?: boolean | 'true'; className?: string }>

export interface PricingProps {
  onReserve: (trigger?: HTMLElement | null) => void
}

export function Pricing({ onReserve }: PricingProps) {
  const { eyebrow, heading, price, labels, date, time, format, seats, included, cancellation, cta } =
    workshopContent.pricing
  const headingId = 'pricing-heading'

  const details: Array<{ label: string; value: string; Icon: IconComponent }> = [
    { label: labels.date, value: date, Icon: CalendarBlank },
    { label: labels.time, value: time, Icon: Clock },
    { label: labels.format, value: format, Icon: MonitorPlay },
    { label: labels.seats, value: seats, Icon: UsersThree },
  ]

  return (
    <section
      id="pricing"
      aria-labelledby={headingId}
      className="scroll-mt-24 px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-yellow p-8 text-ink md:p-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-8">
              <div className="flex flex-col gap-4">
                <p className="caption-3 text-ink">{eyebrow}</p>
                <h2 id={headingId} className="heading-4 text-ink md:heading-2">
                  {heading}
                </h2>
                <p className="heading-1 text-ink">{price}</p>
              </div>

              <dl className="flex flex-col gap-4">
                {details.map(({ label, value, Icon }) => (
                  <div key={label} className="flex items-start gap-4">
                    <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-ink" />
                    <div className="flex min-w-0 flex-col gap-1">
                      <dt className="caption-3 text-ink">{label}</dt>
                      <dd className="body-2 text-ink md:title-3">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div>
                <Button variant="ink" onClick={(event) => onReserve(event.currentTarget)}>
                  {cta}
                </Button>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-6 rounded-2xl bg-surface p-6 text-ink">
              <div className="flex flex-col gap-4">
                <h3 className="heading-5 text-ink">{included.heading}</h3>
                <ul className="flex flex-col gap-4">
                  {included.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle
                        aria-hidden="true"
                        className="mt-0.5 size-6 shrink-0 text-ink"
                      />
                      <span className="body-3 text-ink">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <hr className="h-0 w-full border-0 border-t border-line" />

              <div className="flex flex-col gap-2">
                <h3 className="heading-6 text-ink">{cancellation.heading}</h3>
                <p className="body-6 text-muted md:body-5">{cancellation.copy}</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
