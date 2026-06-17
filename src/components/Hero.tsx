import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Button } from './ui/Button'
import { Logo } from './ui/Logo'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const logoScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.85])
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, 80])

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-cream"
    >
      {/* Film grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Cinematic letterbox bars */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 inset-x-0 h-[3vh] bg-ink/[0.03] origin-top"
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 inset-x-0 h-[3vh] bg-ink/[0.03] origin-bottom"
      />

      {/* Vertical scan line */}
      <motion.div
        className="absolute top-0 bottom-0 w-px bg-gold/20 pointer-events-none"
        style={{ left: '18%' }}
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div style={{ y: contentY }} className="relative z-10 w-full section-padding pt-28 pb-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-6 items-center min-h-[70vh]">
          {/* Text — editorial, off-balance */}
          <div className="order-2 lg:order-1 flex flex-col justify-center lg:pe-8">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="h-px gold-gradient mb-8 lg:mb-12"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-[11px] tracking-[0.35em] text-gold-dark uppercase mb-6"
            >
              تجربة ذكريات سينمائية
            </motion.p>

            <h1 className="font-display font-semibold leading-[1.05] mb-8">
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(2.5rem,8vw,5.5rem)] text-ink"
              >
                حوّل ذكرياتك
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(2.5rem,8vw,5.5rem)] gold-text mt-1"
              >
                إلى قصة تُروى
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="block text-lg sm:text-xl text-ink-muted font-sans font-normal mt-6 max-w-md leading-relaxed"
              >
                وليس مجرد صور — StoryFrame يصنع تجربة تفاعلية كأنك تعيش اللحظة من جديد
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              className="flex items-center gap-6"
            >
              <Button href="#pricing" size="lg">
                ابدأ قصتك
              </Button>
              <a
                href="#about"
                className="text-sm text-ink-soft hover:text-gold-dark transition-colors border-b border-transparent hover:border-gold/40 pb-0.5"
              >
                اكتشف المزيد
              </a>
            </motion.div>

            {/* Frame number — cinema detail */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-12 text-[10px] text-ink-muted/50 tabular-nums tracking-widest font-sans"
            >
              001 / SCENE
            </motion.p>
          </div>

          {/* Logo — monumental, framed */}
          <motion.div
            style={{ scale: logoScale }}
            className="order-1 lg:order-2 relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer frame inspired by logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.1 }}
                className="relative p-8 sm:p-12 lg:p-16"
              >
                <div className="absolute top-0 end-0 w-16 h-16 border-t-2 border-e-2 border-gold/40" />
                <div className="absolute bottom-0 start-0 w-16 h-16 border-b-2 border-s-2 border-gold/40" />
                <div className="absolute top-0 start-0 w-8 h-8 border-t border-s border-gold/20" />

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.1, delay: 0.2, type: 'spring', stiffness: 120 }}
                >
                  <Logo size="hero" />
                </motion.div>
              </motion.div>

              {/* Orbiting thin ring */}
              <motion.div
                className="absolute inset-0 border border-gold/10 rounded-full pointer-events-none"
                style={{ margin: '-12%' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue — minimal line */}
      <motion.div
        className="absolute bottom-[4vh] start-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-transparent via-gold/40 to-transparent"
          animate={{ scaleY: [0.6, 1, 0.6], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}
