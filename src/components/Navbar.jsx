
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NAV_LINKS } from '@/data/site'
import { useInquiry } from '@/context/InquiryContext'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { openInquiry } = useInquiry()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = ({ isActive }) =>
    `relative text-[12px] font-medium tracking-wide transition-colors duration-300 hover:text-fg ${isActive ? 'text-fg' : 'text-fg-3'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-md">

      <div className="mx-auto flex max-w-[1500px] h-[76px] items-center justify-between px-5 sm:px-10 lg:px-16">

        {/* Logo */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-9"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={linkClass}
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-current transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-6">
          <ThemeToggle />

          <button
            onClick={() => openInquiry()}
            className="group flex items-center gap-3 border-b border-fg pb-2 text-[11px] font-semibold tracking-wide text-fg transition-opacity hover:opacity-50"
          >
            Start a project
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="flex md:hidden items-center gap-2 text-xs font-semibold text-fg"
        >
          <span>{open ? 'CLOSE' : 'MENU'}</span>
          {open
            ? <X size={20} />
            : <Menu size={20} />
          }
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-line bg-canvas md:hidden"
          >
            <div className="px-5 sm:px-10 py-9">

              <nav
                aria-label="Mobile"
                className="flex flex-col"
              >
                {NAV_LINKS.map((link, index) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-line py-5 text-3xl font-semibold tracking-[-0.05em] transition-colors ${isActive ? 'text-fg' : 'text-fg-3'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <span className="text-sm font-normal">0{index + 1}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="flex items-center justify-between gap-4 pt-8">
                <ThemeToggle withLabel />

                <button
                  onClick={() => {
                    setOpen(false)
                    openInquiry()
                  }}
                  className="flex items-center gap-2 text-sm font-semibold text-fg"
                >
                  Start a project
                  <ArrowUpRight size={17} />
                </button>
              </div>

              <p className="mt-12 text-[9px] tracking-[0.2em] text-fg-3 uppercase">
                Independent creative digital studio.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}
