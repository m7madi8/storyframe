import { motion } from 'framer-motion'
import { AnimatedSection, StaggerContainer, StaggerItem } from './ui/AnimatedSection'
import { SectionHeading } from './ui/SectionHeading'

const reasons = [
  {
    title: 'تجربة مختلفة عن ألبومات الصور',
    description: 'ليس تمرير صور عادي… بل رحلة سردية تفاعلية',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    title: 'إحساس سينمائي عاطفي',
    description: 'موسيقى، انتقالات، وسرد يثير المشاعر',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
  },
  {
    title: 'مناسب للهدايا',
    description: 'هدية فريدة لأعياد الميلاد والزفاف والمناسبات',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    title: 'تصميم حديث وفاخر',
    description: 'جمالية بسيطة وأنيقة تليق بذكرياتك الثمينة',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
]

export function WhyStoryFrame() {
  return (
    <AnimatedSection id="why" className="section-padding py-24 sm:py-32 lg:py-40 bg-white relative overflow-hidden">
      <motion.div
        className="absolute -right-32 bottom-0 w-80 h-80 rounded-full bg-gold/5 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading label="لماذا StoryFrame" title="لأن ذكرياتك تستحق الأفضل" />

        <StaggerContainer className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {reasons.map((reason) => (
            <StaggerItem key={reason.title}>
              <motion.div
                className="group flex gap-5 p-7 sm:p-8 rounded-3xl bg-cream border border-sand/60 hover:bg-white hover:border-gold/30 transition-colors duration-500"
                whileHover={{ x: -6, boxShadow: '0 12px 40px rgba(26,26,26,0.06)' }}
              >
                <motion.div
                  className="shrink-0 w-12 h-12 rounded-2xl bg-beige flex items-center justify-center text-gold-dark group-hover:bg-gold/15 group-hover:scale-110 transition-all duration-300"
                >
                  {reason.icon}
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold text-ink mb-2 group-hover:text-gold-dark transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-ink-soft text-sm sm:text-base leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  )
}
