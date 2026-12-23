import { useEffect, useRef, useState, type RefObject } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function matchesReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

function isRevealReady(): boolean {
  if (typeof window === 'undefined') return false
  if (matchesReducedMotion()) return true
  return typeof IntersectionObserver !== 'undefined'
}

export interface UseRevealResult<T extends HTMLElement> {
  ref: RefObject<T | null>
  visible: boolean
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(): UseRevealResult<T> {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(isRevealReady)

  useEffect(() => {
    const element = ref.current
    if (!element || visible) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [visible])

  return { ref, visible }
}
