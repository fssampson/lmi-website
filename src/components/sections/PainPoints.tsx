import Container from '../layout/Container'
import Section from '../layout/Section'
import GlassCard from '../ui/GlassCard'
import FadeInWhenVisible from '../animation/FadeInWhenVisible'
import StaggerChildren from '../animation/StaggerChildren'
import { PAIN_POINTS } from '../../lib/constants'

export default function PainPoints() {
  return (
    <Section id="challenges" background="white">
      <Container>
        <FadeInWhenVisible>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-blue mb-4">
              The Challenge
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Today's Organizations Face Unprecedented{' '}
              <span className="text-navy">Leadership Demands</span>
            </h2>
          </div>
        </FadeInWhenVisible>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PAIN_POINTS.map((point) => (
            <GlassCard
              key={point.title}
              dark
              intensity="medium"
              className="p-6 sm:p-8 hover:shadow-glass-lg transition-shadow duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <point.icon className="w-6 h-6 text-blue" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {point.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  )
}
