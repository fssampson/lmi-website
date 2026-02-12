import Container from '../layout/Container'
import Section from '../layout/Section'
import FadeInWhenVisible from '../animation/FadeInWhenVisible'
import StaggerChildren from '../animation/StaggerChildren'
import { PROCESS_STEPS } from '../../lib/constants'

export default function Process() {
  return (
    <Section id="process" background="white">
      <Container>
        <FadeInWhenVisible>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-blue mb-4">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              A Proven Path to{' '}
              <span className="text-navy">Organizational Transformation</span>
            </h2>
          </div>
        </FadeInWhenVisible>

        {/* Desktop: horizontal timeline */}
        <StaggerChildren className="hidden lg:grid grid-cols-4 gap-0">
          {PROCESS_STEPS.map((step, i) => (
            <div key={step.number} className="relative px-6">
              {/* Connector line */}
              {i < PROCESS_STEPS.length - 1 && (
                <div className="absolute top-8 left-[calc(50%+2rem)] right-0 h-[2px] bg-blue-100" />
              )}

              <div className="relative flex flex-col items-center text-center">
                {/* Number badge */}
                <div className="w-16 h-16 rounded-2xl bg-navy flex items-center justify-center mb-6 shadow-navy relative z-10">
                  <span className="text-xl font-bold text-white">{step.number}</span>
                </div>

                <step.icon className="w-6 h-6 text-blue mb-3" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </StaggerChildren>

        {/* Mobile: vertical timeline */}
        <StaggerChildren className="lg:hidden space-y-0">
          {PROCESS_STEPS.map((step, i) => (
            <div key={step.number} className="relative flex gap-6 pb-10">
              {/* Vertical line */}
              {i < PROCESS_STEPS.length - 1 && (
                <div className="absolute left-8 top-16 bottom-0 w-[2px] bg-blue-100" />
              )}

              {/* Number badge */}
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-navy flex items-center justify-center shadow-navy relative z-10">
                <span className="text-xl font-bold text-white">{step.number}</span>
              </div>

              <div className="pt-2">
                <div className="flex items-center gap-2 mb-2">
                  <step.icon className="w-5 h-5 text-blue" />
                  <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                </div>
                <p className="text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  )
}
