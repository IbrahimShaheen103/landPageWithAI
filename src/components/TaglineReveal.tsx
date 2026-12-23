import { useTaglineReveal } from '../hooks/useTaglineReveal'
import { workshopContent } from '../content/workshop'

export function TaglineReveal() {
  const lines = workshopContent.tagline
  const headingId = 'tagline-heading'
  const wordsByLine = lines.map((line) => line.trim().split(/\s+/).filter(Boolean))
  const totalWords = wordsByLine.reduce((sum, lineWords) => sum + lineWords.length, 0)
  const { registerWord, activeWords } = useTaglineReveal(totalWords)
  const lineOffsets = wordsByLine.map((_, lineIndex) =>
    wordsByLine.slice(0, lineIndex).reduce((sum, lineWords) => sum + lineWords.length, 0),
  )

  return (
    <section
      id="tagline"
      aria-labelledby={headingId}
      className="scroll-mt-24 bg-night px-6 py-24 text-light-on-night md:px-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <span aria-hidden="true" className="h-1 w-16 bg-yellow" />
        <h2 id={headingId} className="sr-only">
          {lines.join(' ')}
        </h2>
        <div aria-hidden="true" className="max-w-hero">
          {wordsByLine.map((lineWords, lineIndex) => (
            <p
              key={lineIndex}
              className="heading-3 md:heading-2 lg:heading-1 text-light-on-night"
            >
              {lineWords.map((word, wordIndex) => {
                const index = (lineOffsets[lineIndex] ?? 0) + wordIndex
                const isActive = activeWords[index] ?? true
                return (
                  <span key={`${index}-${word}`}>
                    <span
                      ref={registerWord(index)}
                      data-word-index={index}
                      className={`inline-block transition-opacity duration-700 ease-base ${
                        isActive ? 'opacity-100' : 'opacity-30'
                      }`}
                    >
                      {word}
                    </span>
                    {wordIndex < lineWords.length - 1 ? ' ' : null}
                  </span>
                )
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
