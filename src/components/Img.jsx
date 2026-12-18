import { useEffect, useState } from 'react'

/**
 * <img> with lazy loading and a graceful fallback, so a failed/blocked remote image
 * never leaves a broken-image icon on the page.
 */
export default function Img({ src, alt = '', className = '', ...rest }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-brand/30 via-surface to-aqua/20 ${className}`}
      />
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
