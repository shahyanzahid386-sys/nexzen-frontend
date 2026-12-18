import { motion } from 'framer-motion'

/** Fades/slides children in once they scroll into view. */
export default function Reveal({ as = 'div', delay = 0, y = 24, className, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Stagger helper: delay for the n-th item in a grid, capped so long lists don't feel slow. */
export const stagger = (index, step = 0.08, max = 0.4) => Math.min(index * step, max)
