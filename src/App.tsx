import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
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
      </main>
    </div>
  )
}

export default App
