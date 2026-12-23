import { useId, useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import type { FAQItem } from '../../content/workshop'

export interface AccordionProps {
  items: FAQItem[]
  className?: string
}

export function Accordion({ items, className }: AccordionProps) {
  const baseId = useId()
  const [openIds, setOpenIds] = useState<number[]>([])

  const toggle = (index: number) => {
    setOpenIds((current) =>
      current.includes(index)
        ? current.filter((id) => id !== index)
        : [...current, index],
    )
  }

  return (
    <div className={`flex flex-col gap-3 ${className ?? ''}`}>
      {items.map((item, index) => {
        const isOpen = openIds.includes(index)
        const buttonId = `${baseId}-button-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div
            key={item.question}
            className="rounded-2xl border border-line bg-surface text-ink"
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-4 text-left transition-colors duration-300 ease-base hover:bg-paper"
              >
                <span className="title-2 min-w-0 text-ink">{item.question}</span>
                <Plus
                  aria-hidden="true"
                  className={`size-6 shrink-0 text-ink transition-transform duration-300 ease-base ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                />
              </button>
            </h3>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="accordion-panel px-6 pb-6"
              >
                <p className="body-3 max-w-3xl text-ink">{item.answer}</p>
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
