import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUpVariants, useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'

interface RevealOnScrollProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function RevealOnScroll({
  children,
  className,
  delay = 0,
}: RevealOnScrollProps) {
  const { ref, controls } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: fadeUpVariants.hidden,
        visible: {
          ...fadeUpVariants.visible,
          transition: {
            ...(typeof fadeUpVariants.visible === 'object' &&
            fadeUpVariants.visible !== null &&
            'transition' in fadeUpVariants.visible
              ? fadeUpVariants.visible.transition
              : {}),
            delay,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
