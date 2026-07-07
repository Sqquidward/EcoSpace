import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionWrapperProps {
  id?: string
  children: ReactNode
  className?: string
  containerClassName?: string
}

export function SectionWrapper({
  id,
  children,
  className,
  containerClassName,
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn('section-padding', className)}>
      <div className={cn('container-narrow', containerClassName)}>{children}</div>
    </section>
  )
}
