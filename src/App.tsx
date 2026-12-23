function App() {
  return (
    <div id="top">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:m-2 focus:inline-block focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:button-sm focus:text-paper"
      >
        Skip to main content
      </a>
      <main id="main-content" tabIndex={-1} className="min-h-svh" />
    </div>
  )
}

export default App
