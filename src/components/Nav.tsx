import { useEffect, useId, useRef, useState } from 'react'
import { Button } from './ui/Button'
import { useActiveSection } from '../hooks/useActiveSection'
import { workshopContent } from '../content/workshop'

const navLinks = workshopContent.footer.quickLinks.filter((link) => link.href.startsWith('#'))
const navSectionIds = navLinks.map((link) => link.href.slice(1))

export interface NavProps {
  onReserve: (trigger?: HTMLElement | null) => void
}

export function Nav({ onReserve }: NavProps) {
  const labels = workshopContent.interfaceLabels
  const [open, setOpen] = useState(false)
  const [menuReady, setMenuReady] = useState(false)
  const panelId = useId()
  const toggleId = useId()
  const active = useActiveSection(navSectionIds)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const restoreFocusRef = useRef(true)

  const handleToggle = () => {
    restoreFocusRef.current = true
    setOpen((prev) => !prev)
  }

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const toggle = toggleRef.current
    return () => {
      if (restoreFocusRef.current) toggle?.focus()
      restoreFocusRef.current = true
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const first = panelRef.current?.querySelector<HTMLElement>('a[href], button')
    if (first) first.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => setMenuReady(true))
    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    if (!open) return
    const collectTabbables = (): HTMLElement[] => {
      const list: HTMLElement[] = []
      const toggle = toggleRef.current
      if (toggle && !panelRef.current?.contains(toggle)) list.push(toggle)
      if (panelRef.current) {
        list.push(
          ...Array.from(
            panelRef.current.querySelectorAll<HTMLElement>(
              'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
            ),
          ),
        )
      }
      return list
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const tabbables = collectTabbables()
      if (tabbables.length === 0) {
        event.preventDefault()
        return
      }
      const first = tabbables[0]
      const last = tabbables[tabbables.length - 1]
      const current = document.activeElement
      if (event.shiftKey && (current === first || !tabbables.includes(current as HTMLElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (current === last || !tabbables.includes(current as HTMLElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <header className="fixed top-4 left-1/2 z-50 w-max -translate-x-1/2">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper/90 px-4 py-2 backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-4">
            <a href="#top" className="title-3 text-ink">
              {workshopContent.wordmark}
            </a>
            <nav aria-label={labels.primaryNav} className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const isActive = active === link.href.slice(1)
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`rounded-lg px-3 py-2 transition-colors duration-300 ease-base title-4 ${
                      isActive ? 'bg-yellow text-ink' : 'hover:bg-yellow/20'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <Button
                size="sm"
                variant="primary"
                onClick={(event) => onReserve(event.currentTarget)}
              >
                {workshopContent.primaryCTA}
              </Button>
            </div>
            <button
              ref={toggleRef}
              type="button"
              id={toggleId}
              className="relative h-6 w-6 rounded-lg transition-colors duration-300 ease-base hover:bg-yellow/20 lg:hidden"
              aria-label={open ? labels.closeMenu : labels.openMenu}
              aria-expanded={open}
              aria-controls={open ? panelId : undefined}
              onClick={handleToggle}
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1/2 h-0.5 w-6 bg-ink transition-transform duration-500 ease-base ${
                  open ? '-translate-y-1/2 -rotate-45' : '-translate-y-2'
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1/2 h-0.5 w-6 bg-ink transition-transform duration-500 ease-base ${
                  open ? '-translate-y-1/2 rotate-45' : 'translate-y-2'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <>
          <div aria-hidden="true" className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm" />
          <div
            id={panelId}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={labels.mobileNav}
            className="fixed inset-0 z-40 bg-paper/95 backdrop-blur-md"
          >
            <div className="flex h-full flex-col gap-4 px-6 pb-6 pt-24">
              <nav aria-label={labels.mobileNav} className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`menu-link rounded-lg px-3 py-2 title-4 ${menuReady ? 'is-open' : ''}`}
                    style={{ transitionDelay: `${index * 60}ms` }}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto">
                <Button
                  size="sm"
                  variant="primary"
                  className="w-full"
                  onClick={() => {
                    restoreFocusRef.current = false
                    onReserve(toggleRef.current)
                    setOpen(false)
                  }}
                >
                  {workshopContent.primaryCTA}
                </Button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  )
}
