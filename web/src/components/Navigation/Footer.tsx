
const Footer = () => {
  return (
    <footer className="w-full bg-primary text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 lg:px-16 lg:py-6">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">

          <div className="flex flex-col justify-center md:pr-10">
            <a
              href="https://jugendtreffen.at/"
              className="mb-8 inline-flex items-center gap-5"
            >
              <img
                src="/Jugendtreffen-Logo-white.png"
                alt="Jugendtreffen Logo"
                className="h-20 w-auto object-contain"
              />
              <div className="font-serif">
                <span className="block text-3xl font-bold tracking-tight sm:text-4xl">
                  Jugendtreffen
                </span>
                <span className="block text-right text-lg font-semibold">
                  in Kremsmünster
                </span>
              </div>
            </a>
          </div>

          {/* Navigation */}
          <div className="border-t border-white/20 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <h3 className="mb-7 font-serif text-2xl font-bold text-white">
              Navigation
            </h3>

            <ul className="space-y-3 font-serif text-lg text-white/75">
              <li>
                <a
                  href="https://jugendtreffen.at/ueber-das-jugendtreffen/"
                  className="transition-colors hover:text-white"
                >
                  Das Event
                </a>
              </li>
              <li>
                <a href="#einblicke" className="transition-colors hover:text-white">
                  Einblicke
                </a>
              </li>
              <li>
                <a href="#zeugnisse" className="transition-colors hover:text-white">
                  Zeugnisse
                </a>
              </li>
              <li>
                <a href="#unterstuetzen" className="transition-colors hover:text-white">
                  Unterstützen
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="border-t border-white/20 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <h3 className="mb-7 font-serif text-2xl font-bold text-white">
              Kontakt
            </h3>

            <div className="space-y-5 text-lg text-white/75">
              <a
                href="mailto:info@jugendtreffen.at"
                className="flex items-center gap-4 transition-colors hover:text-white"
              >
                <svg
                  className="h-6 w-6 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                info@jugendtreffen.at
              </a>

              <div className="flex items-center gap-4">
                <svg
                  className="h-6 w-6 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Kremsmünster, Österreich
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-white/30 pt-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

            <span className="text-center text-sm text-white/55 md:text-left">
              © {new Date().getFullYear()} Jugendtreffen Kremsmünster.
            </span>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <a
                href="https://jugendtreffen.at/impressum/"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Impressum
              </a>

              <span className="hidden h-5 w-px bg-white/30 sm:block" />

              <a
                href="https://jugendtreffen.at/datenschutzerklaerung/"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Datenschutz
              </a>

              <a
                href="/login"
                className="ml-2 inline-flex items-center gap-3 rounded-xl border border-white/50 px-5 py-3 text-sm text-white transition-all hover:border-white hover:bg-white hover:text-black"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  <circle cx="12" cy="15" r="1" />
                </svg>
                Mitarbeiter Login
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
