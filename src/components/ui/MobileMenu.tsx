import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from './Logo'
import { Button } from './Button'
import { SocialLinks } from './SocialLinks'
import { siteConfig } from '../../config/site'

const navLinks = [
  { label: 'ما هو StoryFrame', href: '#about', num: '01' },
  { label: 'الباقات', href: '#pricing', num: '02' },
  { label: 'لماذا StoryFrame', href: '#why', num: '03' },
]

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const panelVariants = {
  closed: { x: '-100%' },
  open: { x: 0 },
}

const ease = [0.22, 1, 0.36, 1] as const

const itemVariants = {
  closed: { opacity: 0, x: -20 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.15 + i * 0.07, duration: 0.45, ease },
  }),
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] md:hidden"
            onClick={onClose}
          >
            <div className="absolute inset-y-0 start-0 w-1/2 bg-black/30 backdrop-blur-[2px]" />
          </motion.div>

          <motion.aside
            initial="closed"
            animate="open"
            exit="closed"
            variants={panelVariants}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 end-0 z-[70] w-1/2 min-w-[200px] max-w-[280px] md:hidden flex flex-col bg-white shadow-2xl shadow-ink/15"
          >
            <div className="absolute top-0 bottom-0 end-0 w-px gold-gradient opacity-60" />

            <div className="flex items-center justify-between p-5 border-b border-sand/60">
              <Logo size="sm" />
              <motion.button
                type="button"
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center text-ink-soft hover:text-ink"
                whileTap={{ scale: 0.9 }}
                aria-label="إغلاق"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6">
              <p className="text-[10px] font-medium tracking-[0.25em] text-gold-dark uppercase mb-5">
                التنقل
              </p>
              <ul className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    custom={i}
                    variants={itemVariants}
                    initial="closed"
                    animate="open"
                  >
                    <a
                      href={link.href}
                      onClick={onClose}
                      className="group flex items-center gap-3 py-3.5 border-b border-sand/40 last:border-0"
                    >
                      <span className="text-[10px] font-medium text-gold/60 tabular-nums">
                        {link.num}
                      </span>
                      <span className="text-sm font-display font-medium text-ink group-hover:text-gold-dark transition-colors leading-snug">
                        {link.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <Button href="#pricing" className="w-full text-sm" onClick={onClose}>
                  ابدأ الآن
                </Button>
              </motion.div>
            </nav>

            <div className="p-5 border-t border-sand/60 bg-cream/50 space-y-5">
              <div>
                <p className="text-[10px] font-medium tracking-[0.25em] text-gold-dark uppercase mb-3">
                  تواصل معنا
                </p>
                <SocialLinks variant="menu" iconSize="sm" />
              </div>

              <div className="pt-4 border-t border-sand/50">
                <p className="text-[10px] text-ink-muted mb-1">تطوير</p>
                <a
                  href={siteConfig.developer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-ink-soft hover:text-gold-dark transition-colors tracking-wide"
                >
                  {siteConfig.developer.name}
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
