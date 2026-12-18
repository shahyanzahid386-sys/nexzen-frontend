import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// Controls the "Start a project" modal from anywhere (navbar, hero, service cards...).
const InquiryContext = createContext(null)

export function InquiryProvider({ children }) {
  const [state, setState] = useState({ isOpen: false, service: '', session: 0 })

  const openInquiry = useCallback((service = '') => {
    setState((s) => ({ isOpen: true, service, session: s.session + 1 }))
  }, [])
  const closeInquiry = useCallback(() => setState((s) => ({ ...s, isOpen: false })), [])

  const value = useMemo(() => ({ ...state, openInquiry, closeInquiry }), [state, openInquiry, closeInquiry])
  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
}

export function useInquiry() {
  const ctx = useContext(InquiryContext)
  if (!ctx) throw new Error('useInquiry must be used inside <InquiryProvider>')
  return ctx
}
