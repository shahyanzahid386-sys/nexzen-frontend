import { useEffect } from 'react'
import { SITE } from '@/data/site'

/** Sets document.title for the current page. Pass nothing for the default site title. */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE.titleSuffix}` : SITE.defaultTitle
  }, [title])
}
