import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import InquiryModal from './InquiryModal'
import PageTransition from './PageTransition'

export default function Layout() {
  const { pathname } = useLocation()
  // useOutlet() captures the element for the *current* route, so the outgoing page keeps its
  // own content while it animates out (a bare <Outlet/> would already show the new page).
  const outlet = useOutlet()

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
        >
          <PageTransition key={pathname}>{outlet}</PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <InquiryModal />
    </div>
  )
}
