import { motion, useReducedMotion } from 'motion/react'
import type { Variants } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Container from '../layout/Container'
import Button from '../ui/Button'

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  const stagger: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.15, delayChildren: 0.2 },
    },
  }

  const fadeUp: Variants = shouldReduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
      }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-navy via-navy-light to-blue">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating glass decorations */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="absolute top-1/4 right-[10%] w-64 h-64 rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' as const }}
          />
          <motion.div
            className="absolute bottom-1/4 left-[5%] w-40 h-40 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 rotate-12"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' as const }}
          />
          <motion.div
            className="absolute top-1/3 left-[20%] w-20 h-20 rounded-xl bg-blue/20 backdrop-blur-sm border border-white/10"
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' as const }}
          />
        </>
      )}

      <Container className="relative z-10 py-32 sm:py-40">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-medium uppercase tracking-widest text-blue-light mb-6"
          >
            Leadership Development That Drives Results
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6"
          >
            Transform Your Organization's{' '}
            <span className="text-blue-light">Leadership Pipeline</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl mb-10"
          >
            LMI partners with government agencies, corporations, and nonprofits to build
            resilient leaders who drive measurable, sustainable organizational
            transformation.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <Button href="#contact" variant="primary" size="lg">
              Let's Talk
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button href="#approach" variant="ghost" size="lg">
              See Our Approach
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
