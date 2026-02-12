import AnimatedCounter from '../animation/AnimatedCounter'

interface StatCardProps {
  value: number
  suffix?: string
  prefix?: string
  label: string
}

export default function StatCard({ value, suffix = '', prefix = '', label }: StatCardProps) {
  return (
    <div className="text-center">
      <div className="text-4xl sm:text-5xl font-bold text-navy">
        <AnimatedCounter to={value} prefix={prefix} suffix={suffix} />
      </div>
      <p className="mt-2 text-sm font-medium uppercase tracking-wider text-slate-500">
        {label}
      </p>
    </div>
  )
}
