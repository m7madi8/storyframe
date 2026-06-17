import { motion } from 'framer-motion'
import { Button } from './ui/Button'
import { Logo } from './ui/Logo'
import { SocialLinks } from './ui/SocialLinks'

export function FinalCTA() {
  return (
    <section className="relative section-padding py-28 sm:py-36 lg:py-44 overflow-hidden bg-cream">
      <div className="absolute inset-0 bg-gradient-to-t from-beige/60 via-cream to-cream" />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/8 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 150, duration: 1 }}
          className="mb-10 sm:mb-14 flex justify-center"
        >
          <div className="relative p-6 sm:p-8">
            <div className="absolute top-0 end-0 w-10 h-10 border-t-2 border-e-2 border-gold/30" />
            <div className="absolute bottom-0 start-0 w-10 h-10 border-b-2 border-s-2 border-gold/30" />
            <Logo size="xl" className="sm:!h-28 md:!h-32" />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-balance mb-6 sm:mb-8"
        >
          <span className="gold-text">قصتك تستحق أن تُروى</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-lg sm:text-xl text-ink-soft mb-10 sm:mb-12 max-w-2xl mx-auto"
        >
          ابدأ رحلتك اليوم وحوّل ذكرياتك إلى تجربة سينمائية لا تُنسى
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25, type: 'spring' }}
          className="flex flex-col items-center gap-8"
        >
          <Button href="#pricing" size="lg">
            ابدأ الآن
          </Button>

          <div>
            <p className="text-[10px] font-medium tracking-[0.25em] text-gold-dark uppercase mb-4">
              تواصل معنا
            </p>
            <SocialLinks className="justify-center" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
