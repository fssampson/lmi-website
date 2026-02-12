import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  background?: 'white' | 'slate' | 'navy' | 'gradient'
}

const bgClasses: Record<string, string> = {
  white: 'bg-white',
  slate: 'bg-slate-50',
  navy: 'bg-navy text-white',
  gradient: 'bg-gradient-to-br from-navy via-navy-light to-blue text-white',
}

export default function Section({
  id,
  children,
  className = '',
  background = 'white',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-20 sm:py-24 lg:py-32 ${bgClasses[background]} ${className}`}
    >
      {children}
    </section>
  )
}
