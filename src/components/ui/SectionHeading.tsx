import { useId } from 'react'

export interface SectionHeadingProps {
  eyebrow?: string
  title: string
  intro?: string
  id?: string
  align?: 'left' | 'center'
  dark?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  align = 'left',
  dark = false,
}: SectionHeadingProps) {
  const generatedId = useId()
  const headingId = id ?? generatedId
  const alignmentClass =
    align === 'center' ? 'mx-auto items-center text-center' : 'items-start'
  const textClass = dark ? 'text-light-on-night' : 'text-ink'

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignmentClass}`}>
      {eyebrow !== undefined ? (
        <p className={`${textClass} caption-3`}>{eyebrow}</p>
      ) : null}
      <h2 id={headingId} className={`${textClass} heading-4 md:heading-2`}>
        {title}
      </h2>
      {intro !== undefined ? <p className={`${textClass} body-3`}>{intro}</p> : null}
    </div>
  )
}
