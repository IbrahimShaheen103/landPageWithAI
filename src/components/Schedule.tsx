import { workshopContent } from '../content/workshop'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Schedule() {
  const { eyebrow, heading, intro, labels, agenda } = workshopContent.schedule
  const headingId = 'schedule-heading'

  return (
    <section
      id="schedule"
      aria-labelledby={headingId}
      className="scroll-mt-24 px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading id={headingId} eyebrow={eyebrow} title={heading} intro={intro} />
        <div className="flex flex-col gap-4">
          <div
            aria-hidden="true"
            className="hidden grid-cols-12 gap-4 px-6 md:grid"
          >
            <p className="caption-3 col-span-2 text-muted">{labels.time}</p>
            <p className="caption-3 col-span-5 text-muted">{labels.block}</p>
            <p className="caption-3 col-span-5 text-muted">{labels.output}</p>
          </div>
          <ol className="flex flex-col gap-3">
            {agenda.map((row) => {
              if (row.isBreak) {
                return (
                  <li
                    key={`${row.time}-${row.block}`}
                    className="px-4 py-2 text-muted md:px-6"
                  >
                    <div className="grid grid-cols-12 gap-2 md:gap-4">
                      <div className="col-span-12 min-w-0 md:col-span-2">
                        <p className="body-4 text-muted">{row.time}</p>
                      </div>
                      <div className="col-span-12 min-w-0 md:col-span-5">
                        <p className="body-3 text-muted">{row.block}</p>
                      </div>
                    </div>
                  </li>
                )
              }

              return (
                <li
                  key={`${row.time}-${row.block}`}
                  className="min-w-0 rounded-2xl border border-line bg-surface p-4 text-ink md:px-6"
                >
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 flex min-w-0 flex-col gap-1 md:col-span-2">
                      <span className="caption-3 text-muted md:hidden">
                        {labels.time}
                      </span>
                      <p className="body-4 text-ink">{row.time}</p>
                    </div>
                    <div className="col-span-12 flex min-w-0 flex-col gap-1 md:col-span-5">
                      <span className="caption-3 text-muted md:hidden">
                        {labels.block}
                      </span>
                      <p className="body-2 text-ink">{row.block}</p>
                    </div>
                    <div className="col-span-12 min-w-0 md:col-span-5">
                      <div className="flex flex-col gap-1 bg-paper p-4">
                        <span className="caption-3 text-muted md:hidden">
                          {labels.output}
                        </span>
                        <p className="body-5 text-ink">{row.output}</p>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
