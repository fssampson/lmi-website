import type { ReactNode, ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  href?: string
  className?: string
}

const variantClasses = {
  primary:
    'bg-blue text-white font-semibold shadow-navy hover:bg-navy transition-colors duration-200',
  secondary:
    'bg-navy text-white font-semibold shadow-navy hover:bg-navy-dark transition-colors duration-200',
  ghost:
    'bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-colors duration-200',
  outline:
    'bg-transparent border-2 border-blue text-blue font-semibold hover:bg-blue hover:text-white transition-colors duration-200',
}

const sizeClasses = {
  sm: 'px-5 py-2.5 text-sm rounded-lg',
  md: 'px-7 py-3 text-base rounded-xl',
  lg: 'px-8 py-3.5 text-base rounded-xl',
}

export default function Button({
  variant = 'primary',
  size = 'lg',
  children,
  href,
  className = '',
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
