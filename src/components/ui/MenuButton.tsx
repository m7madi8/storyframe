import { motion } from 'framer-motion'

interface MenuButtonProps {
  isOpen: boolean
  onClick: () => void
}

export function MenuButton({ isOpen, onClick }: MenuButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
      aria-expanded={isOpen}
      className="relative md:hidden w-10 h-10 flex items-center justify-center text-ink"
      whileTap={{ scale: 0.9 }}
    >
      <div className="w-6 h-4 relative flex flex-col justify-between">
        <motion.span
          className="block h-[1.5px] w-full rounded-full bg-current origin-center"
          animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="block h-[1.5px] w-full rounded-full bg-current"
          animate={isOpen ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        />
        <motion.span
          className="block h-[1.5px] w-2/3 rounded-full bg-current origin-center ms-auto"
          animate={
            isOpen
              ? { rotate: -45, y: -7, width: '100%' }
              : { rotate: 0, y: 0, width: '66%' }
          }
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.button>
  )
}
