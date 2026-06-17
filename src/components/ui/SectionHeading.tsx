import { motion } from 'framer-motion'

interface SectionHeadingProps {
  label?: string
  title: string
  subtitle?: string
  align?: 'center' | 'start'
}

const ease = [0.22, 1, 0.36, 1] as const

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-start'

  return (
    <div className={`max-w-3xl mb-14 sm:mb-20 ${alignClass}`}>
      {label && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="text-xs sm:text-sm font-medium tracking-[0.2em] text-gold-dark uppercase mb-4"
        >
          {label}
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1, ease }}
        className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight text-balance"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="mt-5 text-base sm:text-lg text-ink-soft leading-relaxed text-balance"
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.35, ease }}
        className={`mt-8 h-px w-16 gold-gradient origin-center ${align === 'center' ? 'mx-auto' : ''}`}
      />
    </div>
  )
}
