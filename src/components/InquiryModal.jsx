import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useInquiry } from '@/context/InquiryContext'
import InquiryForm from './InquiryForm'

/** The "Start a project" dialog. Open it from anywhere with useInquiry().openInquiry(service?). */
export default function InquiryModal() {
  const { isOpen, service, session, closeInquiry } = useInquiry()
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && closeInquiry()
    const previous = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    dialogRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previous?.focus?.()
    }
  }, [isOpen, closeInquiry])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="inquiry-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm"
          onMouseDown={(e) => e.target === e.currentTarget && closeInquiry()}
        >
          <div
            className="flex min-h-full items-center justify-center p-4"
            onMouseDown={(e) => e.target === e.currentTarget && closeInquiry()}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="inquiry-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="surface-card relative w-full max-w-lg space-y-5 rounded-3xl p-6 outline-none sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold tracking-widest text-brand uppercase">New Inquiry</div>
                  <h2 id="inquiry-title" className="text-2xl font-extrabold tracking-tight">
                    Start a project
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeInquiry}
                  aria-label="Close dialog"
                  className="surface-card flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Close
                </button>
              </div>
              {/* key remounts the form for each opening so the preselected service applies */}
              <InquiryForm key={session} idPrefix="modal" defaultService={service} onSuccess={closeInquiry} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
