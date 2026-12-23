import {
  ChatsCircle,
  ChartLineUp,
  NotePencil,
  Quotes,
} from '@phosphor-icons/react'
import type { ComponentType } from 'react'
import { workshopContent } from '../content/workshop'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

type IconComponent = ComponentType<{ 'aria-hidden'?: boolean | 'true'; className?: string }>

const buildIcons: IconComponent[] = [ChatsCircle, NotePencil, ChartLineUp]

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

export function Proof() {
  const { heading, instructor, testimonials, sampleBuilds } =
    workshopContent.proofSection
  const headingId = 'proof-heading'

  return (
    <section
      id="proof"
      aria-labelledby={headingId}
      className="scroll-mt-24 px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading id={headingId} title={heading} />

        <article className="flex flex-col gap-6 rounded-2xl bg-yellow p-6 text-ink md:flex-row md:items-center md:gap-8 md:p-8">
          <span className="flex size-16 shrink-0 items-center justify-center bg-ink title-1 text-light-on-night md:size-24 md:heading-4">
            {getInitials(instructor.name)}
          </span>
          <div className="flex min-w-0 flex-col gap-2">
            <h3 className="heading-5 md:heading-4">{instructor.name}</h3>
            <p className="title-4 md:body-4">{instructor.role}</p>
            <p className="body-3 text-ink">{instructor.bio}</p>
          </div>
        </article>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex min-w-0 flex-col gap-6 rounded-2xl border border-line bg-surface p-6 text-ink"
            >
              <Quotes aria-hidden="true" className="size-8 text-ink" />
              <blockquote className="body-3 text-ink">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center bg-yellow title-4 text-ink">
                  {getInitials(testimonial.name)}
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="title-4 text-ink">{testimonial.name}</p>
                  <p className="body-6 text-muted">{testimonial.roleCompany}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex max-w-3xl flex-col gap-2">
            <h3 className="heading-5 text-ink">{sampleBuilds.heading}</h3>
            <p className="body-6 text-muted md:body-5">{sampleBuilds.note}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {sampleBuilds.builds.map((build, index) => {
              const Icon = buildIcons[index] ?? ChatsCircle
              return (
                <article
                  key={build.title}
                  className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line bg-surface p-6 text-ink"
                >
                  <span className="flex size-10 items-center justify-center bg-yellow text-ink">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h4 className="title-1 text-ink">{build.title}</h4>
                  <p className="body-3 text-ink">{build.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
