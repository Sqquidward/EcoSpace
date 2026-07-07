import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  variant?: 'light' | 'dark'
}

export function Logo({ className, variant = 'dark' }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="6" fill={variant === 'light' ? '#F4F1EA' : '#1A3323'} />
        <path
          d="M8 22V14L16 8L24 14V22H8Z"
          stroke={variant === 'light' ? '#1A3323' : '#F4F1EA'}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M13 22V17H19V22"
          stroke={variant === 'light' ? '#1A3323' : '#F4F1EA'}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          'font-serif text-xl font-semibold tracking-wide',
          variant === 'light' ? 'text-white' : 'text-foreground',
        )}
      >
        EcoSpace
      </span>
    </div>
  )
}
