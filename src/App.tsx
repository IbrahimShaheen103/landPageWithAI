import { useEffect, useRef, useState } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Gap } from './components/Gap'
import { Audience } from './components/Audience'
import { Outcomes } from './components/Outcomes'
import { TaglineReveal } from './components/TaglineReveal'
import { HowItWorks } from './components/HowItWorks'
import { Schedule } from './components/Schedule'
import { Proof } from './components/Proof'
import { Pricing } from './components/Pricing'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { ReserveDialog } from './components/ReserveDialog'
import { interfaceLabels } from './content/workshop'

function App() {
  const [reserveOpen, setReserveOpen] = useState(false)
  const triggerRef = useRef<HTMLElement | null>(null)

  const handleReserve = (trigger?: HTMLElement | null) => {
    if (trigger) {
      triggerRef.current = trigger
    } else if (document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement
    }
    setReserveOpen(true)
  }

  // Return focus to the exact CTA that opened the dialog once it closes.
  useEffect(() => {
    if (reserveOpen) return
    const target = triggerRef.current
    if (target && target.isConnected) target.focus()
  }, [reserveOpen])

  return (
    <div id="top">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:m-2 focus:inline-block focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:button-sm focus:text-paper"
      >
        {interfaceLabels.skipLink}
      </a>
      <Nav onReserve={handleReserve} />
      <main id="main-content" tabIndex={-1}>
        <Hero onReserve={handleReserve} />
        <Gap />
        <Audience />
        <Outcomes />
        <TaglineReveal />
        <HowItWorks />
        <Schedule />
        <Proof />
        <Pricing onReserve={handleReserve} />
        <Faq />
        <FinalCta onReserve={handleReserve} />
      </main>
      <Footer />
      {reserveOpen ? <ReserveDialog onClose={() => setReserveOpen(false)} /> : null}
    </div>
  )
}

export default App
