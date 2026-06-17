import { motion } from 'framer-motion'
import { Logo } from './ui/Logo'
import { SocialLinks } from './ui/SocialLinks'
import { siteConfig } from '../config/site'

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="section-padding py-12 border-t border-sand/70 bg-cream"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 mb-8">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Logo size="sm" />
          </motion.div>

          <SocialLinks />
        </div>

        <div className="h-px w-full bg-sand/60 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
          <p className="text-sm text-ink-muted">
            © {new Date().getFullYear()} StoryFrame. جميع الحقوق محفوظة.
          </p>

          <p className="text-xs text-ink-muted">
            تطوير{' '}
            <a
              href={siteConfig.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-soft hover:text-gold-dark transition-colors tracking-wide"
            >
              {siteConfig.developer.name}
            </a>
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
