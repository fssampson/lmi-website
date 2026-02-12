import Container from '../layout/Container'
import Section from '../layout/Section'
import StatCard from '../ui/StatCard'
import TestimonialCard from '../ui/TestimonialCard'
import FadeInWhenVisible from '../animation/FadeInWhenVisible'
import StaggerChildren from '../animation/StaggerChildren'
import { STATS, TESTIMONIALS } from '../../lib/constants'

export default function SocialProof() {
  return (
    <Section id="impact" background="slate">
      <Container>
        <FadeInWhenVisible>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-blue mb-4">
              Impact
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Trusted by Government Agencies{' '}
              <span className="text-navy">Nationwide</span>
            </h2>
          </div>
        </FadeInWhenVisible>

        {/* Stats row */}
        <FadeInWhenVisible>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {STATS.map((stat) => (
              <StatCard
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </FadeInWhenVisible>

        {/* Testimonials */}
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              quote={testimonial.quote}
              name={testimonial.name}
              title={testimonial.title}
              agency={testimonial.agency}
            />
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  )
}
