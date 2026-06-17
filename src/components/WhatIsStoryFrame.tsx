import { motion } from 'framer-motion'
import { AnimatedSection, FadeIn } from './ui/AnimatedSection'
import { SectionHeading } from './ui/SectionHeading'

export function WhatIsStoryFrame() {
  return (
    <AnimatedSection
      id="about"
      className="section-padding py-24 sm:py-32 lg:py-40 bg-white relative overflow-hidden"
    >
      <motion.div
        className="absolute -left-32 top-1/2 w-64 h-64 rounded-full bg-beige/60 blur-3xl pointer-events-none"
        animate={{ x: [0, 30, 0], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="ما هو StoryFrame"
          title="ليس ألبوم صور… بل فيلم لحياتك"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn direction="right">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-beige via-cream to-white border border-sand/70 shadow-xl shadow-ink/5 overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-gold/5 to-transparent"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />

                <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-10">
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="h-1 rounded-full bg-gold/25"
                        style={{ width: `${90 - i * 15}%` }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                      />
                    ))}
                  </div>
                  <motion.p
                    className="mt-6 text-sm text-gold-dark"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                  >
                    تجربة سكرول سينمائية
                  </motion.p>
                </div>

                <motion.div
                  className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-gold/30 rounded-tr-lg"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-gold/30 rounded-bl-lg" />
              </div>
            </motion.div>
          </FadeIn>

          <FadeIn direction="left" delay={0.15}>
            <motion.p
              className="text-xl sm:text-2xl lg:text-3xl text-ink leading-relaxed font-light text-balance"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              StoryFrame هو منتج رقمي يحوّل صورك وفيديوهاتك ورسائلك إلى قصة
              متسلسلة تُعرض بأسلوب سينمائي تفاعلي.
            </motion.p>

            <div className="mt-10 grid sm:grid-cols-3 gap-6">
              {[
                { value: 'صور', label: 'ذكريات بصرية' },
                { value: 'فيديو', label: 'لحظات حية' },
                { value: 'نص', label: 'رسائل عاطفية' },
              ].map((item, i) => (
                <motion.div
                  key={item.value}
                  className="text-center p-5 rounded-2xl bg-cream border border-sand/60"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}
                  whileHover={{ y: -6, borderColor: 'rgba(212, 175, 55, 0.4)' }}
                >
                  <p className="text-2xl font-semibold gold-text">{item.value}</p>
                  <p className="text-sm text-ink-muted mt-1">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </AnimatedSection>
  )
}
