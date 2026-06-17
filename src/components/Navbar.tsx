import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Logo } from './ui/Logo'
import { MenuButton } from './ui/MenuButton'
import { MobileMenu } from './ui/MobileMenu'
import { SocialLinks } from './ui/SocialLinks'
import { Button } from './ui/Button'

const navLinks = [
  { label: 'ما هو StoryFrame', href: '#about' },
  { label: 'الباقات', href: '#pricing' },
  { label: 'لماذا StoryFrame', href: '#why' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? 'bg-white/75 backdrop-blur-xl py-3'
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <nav className="section-padding flex items-center justify-between max-w-7xl mx-auto">
          <a href="#" className="flex items-center gap-3" onClick={closeMenu}>
            <Logo size="sm" />
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-ink-soft hover:text-gold-dark transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <SocialLinks className="hidden lg:flex" iconSize="sm" />

            <div className="hidden sm:block">
              <Button href="#pricing" size="md" className="!px-5 !py-2.5 !text-sm">
                ابدأ الآن
              </Button>
            </div>

            <MenuButton isOpen={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
          </div>
        </nav>
      </motion.header>

      <MobileMenu isOpen={menuOpen} onClose={closeMenu} />
    </>
  )
}
