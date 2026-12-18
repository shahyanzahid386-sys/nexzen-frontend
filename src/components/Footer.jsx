
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Instagram,
  Facebook,
  Linkedin,
  Dribbble,
  Youtube,
} from 'lucide-react'
import { FOOTER_LINKS, SOCIAL_LINKS, SITE } from '@/data/site'

const SOCIAL_ICONS = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
  Behance: Dribbble,
  Dribbble,
  YouTube: Youtube,
}

export default function Footer() {
  return (
    <footer className="mt-auto bg-fg text-canvas">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">

        <div className="grid gap-14 border-b border-canvas/20 py-16 md:grid-cols-2 lg:py-24">

          <div className="flex flex-col justify-between">
            <div>
              <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.22em] opacity-50">
                Independent digital studio
              </p>

              <h2 className="text-5xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
                Let's make
                <br />
                something
                <br />
                <span className="opacity-40">matter.</span>
              </h2>
            </div>

            <p className="mt-10 max-w-sm text-sm leading-7 opacity-65">
              {SITE.tagline}
            </p>
          </div>

          <div className="flex flex-col justify-between md:items-end">
            <div className="w-full max-w-sm">
              <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.22em] opacity-50">
                Explore
              </p>

              <nav aria-label="Footer" className="flex flex-col">
                {FOOTER_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="group flex items-center justify-between border-b border-canvas/20 py-4 transition-opacity hover:opacity-50"
                  >
                    <span className="text-xl font-medium tracking-tight sm:text-2xl">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Social links */}
        <div className="flex flex-col gap-6 border-b border-canvas/20 py-9 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] opacity-50">
              Follow our journey
            </p>
            <p className="text-sm opacity-70">
              Connect with Nexzen Digital.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.platform]
              if (!Icon) return null

              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  title={social.platform}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-current/30 transition-all duration-300 hover:bg-canvas hover:text-fg"
                >
                  <Icon size={18} strokeWidth={1.7} />
                </a>
              )
            })}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-lg font-extrabold tracking-[-0.04em]">
            {SITE.name}
            <span className="ml-1 opacity-40">®</span>
          </div>

          <p className="text-[10px] font-medium uppercase tracking-[0.14em] opacity-50">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>

          <Link
            to="/"
            className="group flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-50"
          >
            Back to top
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

      </div>
    </footer>
  )
}
