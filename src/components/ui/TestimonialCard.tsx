import { Quote } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  name: string
  title: string
  agency: string
}

export default function TestimonialCard({
  quote,
  name,
  title,
  agency,
}: TestimonialCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-glass border border-slate-100">
      <Quote className="h-8 w-8 text-blue/30 mb-4" />
      <p className="text-slate-600 leading-relaxed mb-6">{quote}</p>
      <div className="border-t border-slate-100 pt-4">
        <p className="font-semibold text-slate-800">{name}</p>
        <p className="text-sm text-slate-500">
          {title} — {agency}
        </p>
      </div>
    </div>
  )
}
