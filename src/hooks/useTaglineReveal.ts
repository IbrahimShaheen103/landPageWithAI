import { useCallback, useEffect, useRef, useState } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function showAllImmediately(): boolean {
  if (typeof window === 'undefined') return true
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  ) {
    return true
  }
  return typeof IntersectionObserver === 'undefined'
}

export interface UseTaglineRevealResult {
  registerWord: (index: number) => (element: HTMLElement | null) => void
  activeWords: boolean[]
}

export function useTaglineReveal(total: number): UseTaglineRevealResult {
  const elementsRef = useRef<Array<HTMLElement | null>>([])
  const [activeWords, setActiveWords] = useState<boolean[]>(() =>
    Array.from({ length: total }, () => showAllImmediately()),
  )

  const registerWord = useCallback(
    (index: number) =>
      (element: HTMLElement | null) => {
        elementsRef.current[index] = element
      },
    [],
  )

  useEffect(() => {
    if (showAllImmediately()) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number((entry.target as HTMLElement).dataset.wordIndex)
          if (!Number.isNaN(index)) {
            setActiveWords((previous) => {
              if (previous[index]) return previous
              const next = [...previous]
              while (next.length <= index) next.push(false)
              next[index] = true
              return next
            })
          }
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -35% 0px' },
    )

    elementsRef.current.forEach((element) => {
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [total])

  return { registerWord, activeWords }
}
