import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type Props = {
  eyebrow: string
  title: string
  lede?: string
  children?: ReactNode
}

export default function PageHead({ eyebrow, title, lede, children }: Props) {
  return (
    <section className="page-head">
      <div className="container">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
        >
          {title}
        </motion.h1>

        {lede && (
          <motion.p
            className="lede"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
          >
            {lede}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ marginTop: '1.5rem' }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}