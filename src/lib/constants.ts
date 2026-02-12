import {
  Users,
  TrendingDown,
  Boxes,
  ShieldAlert,
  Target,
  BarChart3,
  Scaling,
  Repeat,
  Search,
  PenTool,
  GraduationCap,
  LineChart,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const NAV_LINKS = [
  { label: 'Challenges', href: '#challenges' },
  { label: 'Approach', href: '#approach' },
  { label: 'Process', href: '#process' },
  { label: 'Impact', href: '#impact' },
  { label: 'About', href: '#about' },
]

export interface PainPoint {
  icon: LucideIcon
  title: string
  description: string
}

export const PAIN_POINTS: PainPoint[] = [
  {
    icon: Users,
    title: 'Leadership Vacuum',
    description:
      'Retiring leaders and rapid growth are creating critical gaps in institutional knowledge and leadership capacity across organizations.',
  },
  {
    icon: TrendingDown,
    title: 'Workforce Development',
    description:
      'Building the capabilities of your workforce demands intentional development programs that go beyond standard training checklists.',
  },
  {
    icon: Boxes,
    title: 'Siloed Operations',
    description:
      'Cross-departmental collaboration breaks down when leaders lack the skills to bridge organizational divides and align teams toward shared goals.',
  },
  {
    icon: ShieldAlert,
    title: 'Change Under Pressure',
    description:
      'Delivering on your mission while navigating evolving regulations, market shifts, and stakeholder expectations demands adaptive, resilient leadership.',
  },
]

export interface Benefit {
  icon: LucideIcon
  title: string
  description: string
}

export const BENEFITS: Benefit[] = [
  {
    icon: Target,
    title: 'Mission-Aligned Programs',
    description:
      'Custom development programs mapped directly to your organization\'s strategic plan, mission, and operational priorities.',
  },
  {
    icon: BarChart3,
    title: 'Measurable Outcomes',
    description:
      'Evidence-based methodologies with built-in metrics so you can demonstrate ROI to leadership and stakeholders.',
  },
  {
    icon: Scaling,
    title: 'Scalable Delivery',
    description:
      'From cohorts of 20 to enterprise-wide transformation — our programs scale to meet your organizational scope.',
  },
  {
    icon: Repeat,
    title: 'Lasting Change',
    description:
      'Post-program sustainment ensures behavioral shifts become embedded in your organizational culture.',
  },
]

export interface ProcessStep {
  icon: LucideIcon
  number: string
  title: string
  description: string
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: Search,
    number: '01',
    title: 'Discovery & Assessment',
    description:
      'Stakeholder interviews, climate surveys, and organizational diagnostics to understand your unique landscape.',
  },
  {
    icon: PenTool,
    number: '02',
    title: 'Custom Strategy Design',
    description:
      'A tailored development program architected around your organization\'s mission, values, and strategic objectives.',
  },
  {
    icon: GraduationCap,
    number: '03',
    title: 'Leadership Development',
    description:
      'Interactive workshops, executive coaching, and experiential learning designed for your operating environment.',
  },
  {
    icon: LineChart,
    number: '04',
    title: 'Measurement & Sustainment',
    description:
      'We track behavioral change, organizational metrics, and ROI to ensure lasting transformation.',
  },
]

export interface Stat {
  value: number
  suffix: string
  label: string
}

export const STATS: Stat[] = [
  { value: 15, suffix: '+', label: 'Years of Service' },
  { value: 50, suffix: '+', label: 'Organizations Served' },
  { value: 5000, suffix: '+', label: 'Leaders Developed' },
  { value: 97, suffix: '%', label: 'Client Satisfaction' },
]

export interface Testimonial {
  quote: string
  name: string
  title: string
  agency: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'LMI transformed the way our leadership team operates. The program was tailored precisely to the challenges we face in the public sector, and the results speak for themselves.',
    name: 'Director of Human Capital',
    title: 'Senior Executive',
    agency: 'Federal Agency',
  },
  {
    quote:
      'We needed a partner who could develop our emerging leaders without disrupting day-to-day operations. LMI delivered a program that fit our culture and produced real, measurable growth across the organization.',
    name: 'VP of People & Culture',
    title: 'Executive Leadership',
    agency: 'National Nonprofit',
  },
  {
    quote:
      'What sets LMI apart is their ability to understand our business context. They didn\'t offer a generic program — they built something around our industry, our people, and our strategic goals.',
    name: 'Chief Operating Officer',
    title: 'C-Suite',
    agency: 'Mid-Market Corporation',
  },
]

export const FOOTER_SERVICES = [
  'Leadership Development',
  'Executive Coaching',
  'Organizational Assessment',
  'Change Management',
  'Strategic Planning',
  'Team Building',
]

export const FOOTER_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Process', href: '#process' },
  { label: 'Impact', href: '#impact' },
  { label: 'Contact', href: '#contact' },
]
