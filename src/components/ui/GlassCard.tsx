import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  intensity?: 'light' | 'medium' | 'heavy'
  dark?: boolean
}

const intensityClasses = {
  light: 'backdrop-blur-sm bg-white/5 border border-white/10',
  medium: 'backdrop-blur-md bg-white/10 border border-white/20',
  heavy: 'backdrop-blur-lg bg-white/20 border border-white/30',
}

const darkIntensityClasses = {
  light: 'backdrop-blur-sm bg-navy/5 border border-navy/10',
  medium: 'backdrop-blur-md bg-navy/5 border border-navy/10',
  heavy: 'backdrop-blur-lg bg-navy/10 border border-navy/15',
}

export default function GlassCard({
  children,
  className = '',
  intensity = 'medium',
  dark = false,
}: GlassCardProps) {
  const classes = dark ? darkIntensityClasses[intensity] : intensityClasses[intensity]

  return (
    <div className={`rounded-2xl shadow-glass ${classes} ${className}`}>
      {children}
    </div>
  )
}
