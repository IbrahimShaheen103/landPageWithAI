import { useEffect, useState } from 'react'

// Sections land 96px from the top when opened from the nav (scroll-mt-24) and the
// fixed header sits above this line, so watch a band just below both. Tracking
// the top half of the viewport instead lets the 96px tail of the previous section
// win after a nav click, because the observer does not re-fire once both sections
// are already intersecting.
const ACTIVE_BAND_TOP = 112
const ACTIVE_BAND_BOTTOM = '-70%'

export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const elements = ids
      .map((id) => ({ id, element: document.getElementById(id) }))
      .filter((entry): entry is { id: string; element: HTMLElement } => entry.element !== null)

    if (elements.length === 0) return
    if (typeof IntersectionObserver === 'undefined') return

    const intersectingIds = new Set<string>()
    const observer = new IntersectionObserver(
      (observed) => {
        for (const entry of observed) {
          const id = elements.find(({ element }) => element === entry.target)?.id
          if (!id) continue
          if (entry.isIntersecting) intersectingIds.add(id)
          else intersectingIds.delete(id)
        }
        if (intersectingIds.size === 0) {
          setActive(null)
          return
        }
        const intersectingElements = elements.filter(({ id }) => intersectingIds.has(id))
        if (intersectingElements.length === 0) return
        let chosen = intersectingElements[0]
        for (const candidate of intersectingElements) {
          const top = candidate.element.getBoundingClientRect().top
          const chosenTop = chosen.element.getBoundingClientRect().top
          // If a boundary sits inside the band, follow the lower section.
          if (top > chosenTop) chosen = candidate
        }
        setActive(chosen.id)
      },
      { rootMargin: `-${ACTIVE_BAND_TOP}px 0px ${ACTIVE_BAND_BOTTOM} 0px` },
    )

    elements.forEach(({ element }) => observer.observe(element))
    return () => observer.disconnect()
  }, [ids])

  return active
}
