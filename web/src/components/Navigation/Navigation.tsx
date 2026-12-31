
import { Menu, X } from 'lucide-react'
import { routes, navigate } from '@redwoodjs/router'
import { useState } from 'react'

import { useAuth } from 'src/auth'
import { Button } from '@/components/ui/button'

const Navigation = () => {
  const { loading, isAuthenticated, logOut } = useAuth()
  const [open, setOpen] = useState(false)

  const links = [
    { label: 'Infos', href: '/#infos' },
    { label: 'Zeugnisse', href: '/#zeugnisse' },
    { label: 'Unterstützen', href: "/#unterstuetzen" },
    { label: 'Livestreams', href: routes.livestreams() },
    { label: 'Fotos', href: routes.fotos() },
  ]

  const closeMenu = () => setOpen(false)

  return (
    <nav className="relative w-full px-4 py-3 md:px-8 md:py-4">
      <div className="relative mt-4 mx-auto flex max-w-7xl items-center justify-between">
        {/* Desktop navigation */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <div
            className="flex items-center rounded-full bg-background px-2 py-1"
          >
            <a
              href={"/#event"}
              className="rounded-full bg-primary p-2 mr-1"
            >
              <img
                src="/Jugendtreffen-Logo-white.png"
                alt=""
                className="h-5 w-auto object-contain"
              />
            </a>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full px-3 py-1.5 font-medium text-primary transition-colors hover:bg-muted hover:text-accent lg:px-4"
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="default"
              onClick={() => navigate(routes.eventRegistration())}
            >
              Anmelden
            </Button>
          </div>
        </div>

        {/* Right side */}
        <div className="relative z-50 flex items-center gap-3">
          {isAuthenticated && (
            <button
              onClick={() => logOut()}
              disabled={loading}
              className="hidden text-xs text-white/80 transition-colors hover:text-white md:block"
            >
              Abmelden
            </button>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-md transition-colors hover:bg-white/15 md:hidden"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`absolute left-4 right-4 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-white/20 bg-black/90 shadow-2xl backdrop-blur-xl transition-all duration-300 md:hidden ${
          open
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-2 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col p-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}

          {isAuthenticated && (
            <button
              onClick={() => {
                closeMenu()
                logOut()
              }}
              disabled={loading}
              className="mt-2 border-t border-white/15 px-4 py-3 text-left text-sm text-white/60 hover:text-white"
            >
              Abmelden
            </button>
          )}

          {!isAuthenticated && (
            <button
              onClick={() => {
                closeMenu()
                navigate(routes.login())
              }}
              className="mt-2 border-t border-white/15 px-4 py-3 text-left text-sm text-white/60 hover:text-white"
            >
              Admin Login
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
