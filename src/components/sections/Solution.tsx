import Container from '../layout/Container'
import Section from '../layout/Section'
import FadeInWhenVisible from '../animation/FadeInWhenVisible'
import { BENEFITS } from '../../lib/constants'

export default function Solution() {
  return (
    <Section id="approach" background="slate">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text column */}
          <FadeInWhenVisible direction="left">
            <p className="text-sm font-medium uppercase tracking-widest text-blue mb-4">
              Our Approach
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-6">
              Purpose-Built Leadership Development{' '}
              <span className="text-navy">for Complex Organizations</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Whether you're navigating government budget cycles, corporate growth
              targets, or nonprofit mission demands, we design programs within your
              operating realities — not despite them.
            </p>
          </FadeInWhenVisible>

          {/* Benefits grid */}
          <FadeInWhenVisible direction="right">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {BENEFITS.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl bg-white p-6 shadow-glass border border-slate-100 hover:shadow-glass-lg transition-shadow duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                    <benefit.icon className="w-5 h-5 text-blue" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1.5">{benefit.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeInWhenVisible>
        </div>

      </Container>
    </Section>
  )
}
