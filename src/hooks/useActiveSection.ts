import { useEffect, useState } from 'react'

export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const elements = ids
      .map((id) => ({ id, element: document.getElementById(id) }))
      .filter((entry): entry is { id: string; element: HTMLElement } => entry.element !== null)

    if (elements.length === 0) return
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (observed) => {
        const intersecting = observed.filter((entry) => entry.isIntersecting)
        if (intersecting.length === 0) {
          setActive(null)
          return
        }
        const intersectingElements = elements.filter(({ element }) =>
          intersecting.some((entry) => entry.target === element),
        )
        if (intersectingElements.length === 0) return
        let topmost = intersectingElements[0]
        for (const entry of intersectingElements) {
          if (entry.element.getBoundingClientRect().top < topmost.element.getBoundingClientRect().top) {
            topmost = entry
          }
        }
        setActive(topmost.id)
      },
      { rootMargin: '0px 0px -50% 0px' },
    )

    elements.forEach(({ element }) => observer.observe(element))
    return () => observer.disconnect()
  }, [ids])

  return active
}
