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
import { interfaceLabels } from './content/workshop'

function App() {
  // Stage 6 wires the reservation dialog to this callback.
  const handleReserve = () => {
    // Demo stub for Stage 3.
  }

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
    </div>
  )
}

export default App
