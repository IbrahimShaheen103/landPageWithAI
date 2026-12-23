import { workshopContent } from '../content/workshop'

export function Footer() {
  const { wordmark, interfaceLabels, footer } = workshopContent
  const { description, quickLinks, contact, demoNote, copyright } = footer

  return (
    <footer className="bg-night text-light-on-night on-dark">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-12 md:px-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <a href="#top" className="title-1 text-light-on-night transition-colors duration-300 ease-base hover:text-yellow">
              {wordmark}
            </a>
            <p className="body-6 max-w-md text-light-on-night/80 md:body-5">
              {description}
            </p>
          </div>

          <nav aria-label={interfaceLabels.footerNav}>
            <ul className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block rounded-lg px-2 py-1 title-4 text-light-on-night transition-colors duration-300 ease-base hover:text-yellow md:body-5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2">
          <p className="body-6 text-light-on-night/80">{contact}</p>
          <p className="body-6 text-light-on-night/80">{demoNote}</p>
          <p className="caption-2 text-light-on-night/80">{copyright}</p>
        </div>
      </div>
    </footer>
  )
}
