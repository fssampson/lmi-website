import { Shield, Award, Users, BookOpen } from 'lucide-react'
import Container from '../layout/Container'
import Section from '../layout/Section'
import FadeInWhenVisible from '../animation/FadeInWhenVisible'

const credentials = [
  {
    icon: Shield,
    title: 'Cleared Environment Experience',
    description: 'Our team has prior experience supporting work in classified and security-sensitive environments.',
  },
  {
    icon: Award,
    title: 'Proven Methodology',
    description: 'Evidence-based frameworks refined through hundreds of engagements across government, corporate, and nonprofit sectors.',
  },
  {
    icon: Users,
    title: 'Cross-Sector Expertise',
    description: 'Our consultants bring leadership experience from government, Fortune 500 companies, and mission-driven organizations.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: 'We stay ahead of workforce trends across public administration, organizational science, and industry best practices.',
  },
]

export default function About() {
  return (
    <Section id="about" background="white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: visual / abstract */}
          <FadeInWhenVisible direction="left">
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto lg:mx-0 rounded-3xl bg-gradient-to-br from-navy via-navy-light to-blue p-8 sm:p-12 flex items-center justify-center">
                {/* Decorative glass layers */}
                <div className="relative w-full h-full">
                  <div className="absolute inset-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20" />
                  <div className="absolute inset-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15" />
                  <div className="absolute inset-12 rounded-lg bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl sm:text-6xl font-bold text-white mb-2">LMI</div>
                      <div className="text-sm font-medium text-white/60 uppercase tracking-widest">
                        Est. 2018
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInWhenVisible>

          {/* Right: text content */}
          <FadeInWhenVisible direction="right">
            <p className="text-sm font-medium uppercase tracking-widest text-blue mb-4">
              Who We Are
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-6">
              Your Partner in{' '}
              <span className="text-navy">Organizational Excellence</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Leadership Management International, LLC was founded on a single conviction:
              every organization — whether a federal agency, a growing company, or a
              mission-driven nonprofit — deserves world-class leadership development designed
              for their unique environment. We bring cross-sector expertise, rigorous
              methodology, and a relentless focus on measurable outcomes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {credentials.map((cred) => (
                <div key={cred.title} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <cred.icon className="w-5 h-5 text-blue" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">{cred.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {cred.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeInWhenVisible>
        </div>
      </Container>
    </Section>
  )
}
