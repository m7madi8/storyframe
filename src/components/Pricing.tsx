import { motion } from 'framer-motion'
import { AnimatedSection } from './ui/AnimatedSection'
import { SectionHeading } from './ui/SectionHeading'
import { PricingCard } from './pricing/PricingCard'

const tiers = [
  {
    title: 'بدون برواز',
    features: [
      'تحويل الذكريات إلى قصة تفاعلية',
      'صفحة ويب خاصة',
      'سكرول سينمائي',
      'رابط مشاركة',
    ],
    cta: 'ابدأ الآن',
    coverImage: '/pricing/without-frame.jpg',
    coverFallback: 'from-beige via-sand/60 to-cream',
    accent: 'light' as const,
  },
  {
    title: 'مع برواز',
    features: [
      'كل ميزات الباقة الأولى',
      'إطار رقمي أو أكريليك',
      'QR Code للقصة',
    ],
    cta: 'اطلب الآن',
    coverImage: '/pricing/with-frame.jpg',
    coverFallback: 'from-gold-light/40 via-beige to-cream',
    accent: 'gold' as const,
    featured: true,
  },
  {
    title: 'تصميم مخصص مع برواز',
    features: [
      'تجربة مخصصة بالكامل',
      'تصميم قصة حسب العميل',
      'ستايل خاص (رومانسي / عائلي / سفر)',
      'إطار مخصص',
      'تجربة VIP',
    ],
    cta: 'تواصل معنا',
    coverImage: '/pricing/custom-frame.jpg',
    coverFallback: 'from-warm/50 via-beige to-cream',
    accent: 'bronze' as const,
  },
]

export function Pricing() {
  return (
    <AnimatedSection
      id="pricing"
      className="section-padding py-24 sm:py-32 lg:py-40 bg-beige/40 relative overflow-hidden"
    >
      <motion.div
        className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-gold/8 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="الباقات"
          title="اختر التجربة التي تناسب قصتك"
          subtitle="باقات فاخرة مصممة لتحويل ذكرياتك إلى تجربة لا تُنسى"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {tiers.map((tier, index) => (
            <PricingCard key={tier.title} {...tier} index={index} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
