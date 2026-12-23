import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { CheckCircle, WarningCircle } from '@phosphor-icons/react'
import { workshopContent } from '../content/workshop'

type BuildBoardTabId = 'brief' | 'prototype' | 'evaluate'

export function BuildBoard() {
  const content = workshopContent.buildBoard
  const baseId = useId()
  const panelId = `${baseId}-panel`
  const [activeTab, setActiveTab] = useState<BuildBoardTabId>(content.tabs[0].id)
  const tabButtonsRef = useRef<Array<HTMLButtonElement | null>>([])

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') {
      return
    }
    event.preventDefault()
    const focusedIndex = tabButtonsRef.current.indexOf(event.currentTarget)
    const currentIndex = focusedIndex >= 0 ? focusedIndex : content.tabs.findIndex((tab) => tab.id === activeTab)
    let nextIndex: number
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % content.tabs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + content.tabs.length) % content.tabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else {
      nextIndex = content.tabs.length - 1
    }
    setActiveTab(content.tabs[nextIndex].id)
    const nextButton = tabButtonsRef.current[nextIndex]
    if (nextButton) nextButton.focus()
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div role="tablist" aria-label={content.tabsLabel} className="flex flex-wrap gap-2">
        {content.tabs.map((tab, index) => {
          const isActive = tab.id === activeTab
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={handleTabKeyDown}
              ref={(node) => {
                tabButtonsRef.current[index] = node
              }}
              className={`rounded-lg px-3 py-2 transition-colors duration-300 ease-base title-4 ${
                isActive ? 'bg-yellow text-ink' : 'text-ink hover:bg-yellow/20'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div role="tabpanel" id={panelId} aria-labelledby={`${baseId}-tab-${activeTab}`}>
        <div key={activeTab} className="build-board-panel flex flex-col gap-2">
          {activeTab === 'brief' ? (
            <div className="flex flex-col gap-2">
              {content.brief.fields.map((field) => (
                <div key={field.label} className="border border-line p-3">
                  <p className="title-4 text-ink">{field.label}</p>
                  <p className="body-6 text-ink">{field.value}</p>
                </div>
              ))}
            </div>
          ) : null}
          {activeTab === 'prototype' ? (
            <div className="flex flex-col gap-2">
              <p className="title-1 text-ink">{content.prototype.panelTitle}</p>
              {content.prototype.themes.map((theme) => (
                <div key={theme.title} className="border border-line p-3">
                  <p className="body-5 text-ink">{theme.title}</p>
                  <p className="body-6 text-ink">{theme.tickets}</p>
                  <p className="body-6 text-ink">{theme.owner}</p>
                </div>
              ))}
              <p className="body-6 text-ink">{content.prototype.footer}</p>
            </div>
          ) : null}
          {activeTab === 'evaluate' ? (
            <div className="flex flex-col gap-2">
              <p className="body-2 text-ink">{content.evaluate.summary}</p>
              {content.evaluate.checks.map((check) => (
                <div key={check.label} className="flex flex-wrap items-center gap-2 border border-line p-3">
                  {check.passed ? (
                    <CheckCircle aria-hidden="true" className="size-4 shrink-0 text-ink" />
                  ) : (
                    <WarningCircle aria-hidden="true" className="size-4 shrink-0 text-muted" />
                  )}
                  <p className="body-5 text-ink">{check.label}</p>
                  <span className={check.passed ? 'title-4 text-ink' : 'title-4 text-muted'}>{check.status}</span>
                </div>
              ))}
              <p className="body-6 text-ink">{content.evaluate.caption}</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
