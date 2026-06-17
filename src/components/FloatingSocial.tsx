import { motion } from 'framer-motion'
import { SocialLinks } from './ui/SocialLinks'

export function FloatingSocial() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed bottom-6 start-6 z-40 lg:hidden"
    >
      <SocialLinks variant="menu" iconSize="sm" className="flex-col !gap-2" />
    </motion.div>
  )
}
