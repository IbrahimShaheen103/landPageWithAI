import { useEffect, useState } from 'react'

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
        const pastNavLine = intersectingElements.filter(
          ({ element }) => element.getBoundingClientRect().top <= 120,
        )
        const candidates = pastNavLine.length > 0 ? pastNavLine : intersectingElements
        let chosen = candidates[0]
        for (const entry of candidates) {
          const top = entry.element.getBoundingClientRect().top
          const chosenTop = chosen.element.getBoundingClientRect().top
          if (pastNavLine.length > 0 ? top > chosenTop : top < chosenTop) {
            chosen = entry
          }
        }
        setActive(chosen.id)
      },
      { rootMargin: '0px 0px -50% 0px' },
    )

    elements.forEach(({ element }) => observer.observe(element))
    return () => observer.disconnect()
  }, [ids])

  return active
}
