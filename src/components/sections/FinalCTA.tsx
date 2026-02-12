import { motion, useReducedMotion } from 'motion/react'
import Container from '../layout/Container'
import ContactForm from '../ui/ContactForm'
import FadeInWhenVisible from '../animation/FadeInWhenVisible'

export default function FinalCTA() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 lg:py-32 bg-gradient-to-br from-navy via-navy-light to-blue overflow-hidden"
    >
      {/* Background decorations */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="absolute top-10 right-[15%] w-48 h-48 rounded-full bg-white/5 border border-white/10"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' as const }}
          />
          <motion.div
            className="absolute bottom-10 left-[10%] w-32 h-32 rounded-2xl bg-white/5 border border-white/10 rotate-12"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' as const }}
          />
        </>
      )}

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: CTA text */}
          <FadeInWhenVisible direction="left">
            <p className="text-sm font-medium uppercase tracking-widest text-blue-light mb-4">
              Get Started
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
              Ready to Build Your Organization's Next Generation of Leaders?
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Schedule a confidential conversation about your organization's leadership
              development needs. We'll share relevant case studies and explore how we can
              support your mission.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-white/50">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                No obligation
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                Response within 24 hours
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                Confidential
              </span>
            </div>
          </FadeInWhenVisible>

          {/* Right: Contact form */}
          <FadeInWhenVisible direction="right" delay={0.2}>
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-8 shadow-glass-lg">
              <ContactForm />
            </div>
          </FadeInWhenVisible>
        </div>
      </Container>
    </section>
  )
}
