import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../ui/Button'

interface PricingCardProps {
  title: string
  features: string[]
  cta: string
  coverImage: string
  coverFallback: string
  accent: 'light' | 'gold' | 'bronze'
  featured?: boolean
  index: number
}

const accentStyles = {
  light: {
    dot: 'bg-gold-light',
    ring: 'ring-gold-light/50',
    badge: 'text-gold-mid',
    overlay: 'from-gold-light/30 via-beige/20 to-cream/90',
  },
  gold: {
    dot: 'bg-gold',
    ring: 'ring-gold/40',
    badge: 'text-gold-dark',
    overlay: 'from-gold/25 via-beige/30 to-cream/95',
  },
  bronze: {
    dot: 'bg-gold-dark',
    ring: 'ring-gold-dark/35',
    badge: 'text-gold-deep',
    overlay: 'from-gold-dark/20 via-warm/30 to-cream/95',
  },
}

export function PricingCard({
  title,
  features,
  cta,
  coverImage,
  coverFallback,
  accent,
  featured = false,
  index,
}: PricingCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const style = accentStyles[accent]

  return (
    <motion.article
      className={`group relative flex flex-col h-full rounded-3xl overflow-hidden bg-white border border-sand/70 transition-shadow duration-500 ${
        featured ? `ring-2 ${style.ring} gold-glow` : 'hover:shadow-2xl hover:shadow-ink/8'
      }`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
    >
      {/* Cover image area */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${coverFallback} transition-opacity duration-700 ${
            imgLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <motion.img
          src={coverImage}
          alt={title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgLoaded(false)}
        />

        <div className={`absolute inset-0 bg-gradient-to-t ${style.overlay}`} />

        {featured && (
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute top-4 right-4 px-4 py-1.5 text-xs font-medium gold-gradient text-ink rounded-full shadow-md"
          >
            الأكثر طلباً
          </motion.span>
        )}

        <div className="absolute bottom-4 right-4 left-4">
          <div className="flex items-center gap-2.5">
            <span className={`w-2.5 h-2.5 rounded-full ${style.dot} shadow-sm`} />
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-ink drop-shadow-sm">
              {title}
            </h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 sm:p-8">
        <ul className="space-y-3.5 mb-8 flex-1">
          {features.map((feature, i) => (
            <motion.li
              key={feature}
              className="flex items-start gap-3 text-ink-soft text-sm sm:text-base"
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.06 }}
            >
              <motion.svg
                className={`w-5 h-5 mt-0.5 shrink-0 ${style.badge}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                whileHover={{ scale: 1.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </motion.svg>
              {feature}
            </motion.li>
          ))}
        </ul>

        <Button variant={featured ? 'primary' : 'outline'} className="w-full">
          {cta}
        </Button>
      </div>
    </motion.article>
  )
}
