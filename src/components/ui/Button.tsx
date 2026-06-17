import { motion } from 'framer-motion'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'md' | 'lg'
  className?: string
  href?: string
  onClick?: () => void
  showArrow?: boolean
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  onClick,
  showArrow = true,
}: ButtonProps) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 font-medium rounded-full overflow-hidden cursor-pointer'

  const variants = {
    primary: 'btn-primary text-ink shadow-lg shadow-gold/20',
    secondary: 'btn-secondary text-ink',
    outline: 'btn-outline text-ink',
    ghost: 'text-ink-soft hover:text-gold-dark hover:bg-gold/5',
  }

  const sizes = {
    md: 'px-7 py-3.5 text-sm sm:text-base',
    lg: 'px-9 py-4 text-base sm:text-lg',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  const content = (
    <>
      {variant === 'primary' && (
        <motion.span
          className="absolute inset-0 btn-shimmer pointer-events-none"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      )}

      <span className="relative z-10">{children}</span>

      {showArrow && variant !== 'ghost' && (
        <motion.svg
          className="relative z-10 w-4 h-4 rotate-180 opacity-70 group-hover:opacity-100"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </motion.svg>
      )}
    </>
  )

  const motionProps = {
    className: classes,
    whileHover: { scale: 1.03, y: -2 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring' as const, stiffness: 400, damping: 20 },
  }

  if (href) {
    return (
      <motion.a href={href} onClick={onClick} {...motionProps}>
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" onClick={onClick} {...motionProps}>
      {content}
    </motion.button>
  )
}
