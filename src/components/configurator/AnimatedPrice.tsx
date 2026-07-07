import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import { formatPrice, cn } from '@/lib/utils'

interface AnimatedPriceProps {
  value: number
  className?: string
  glow?: boolean
}

export function AnimatedPrice({ value, className, glow = false }: AnimatedPriceProps) {
  const motionValue = useMotionValue(value)
  const rounded = useTransform(motionValue, (latest) => Math.round(latest))
  const display = useTransform(rounded, (latest) => formatPrice(latest))
  const [isUpdating, setIsUpdating] = useState(false)
  const prevValue = useRef(value)

  useEffect(() => {
    const hasChanged = prevValue.current !== value
    if (hasChanged) {
      setIsUpdating(true)
      prevValue.current = value
    }

    const controls = animate(motionValue, value, {
      type: 'spring',
      stiffness: 90,
      damping: 20,
      mass: 0.9,
      onComplete: () => setIsUpdating(false),
    })

    return controls.stop
  }, [value, motionValue])

  return (
    <motion.span
      className={cn('relative inline-block tabular-nums', className)}
      animate={
        glow && isUpdating
          ? { scale: [1, 1.05, 1], filter: ['brightness(1)', 'brightness(1.25)', 'brightness(1)'] }
          : { scale: 1, filter: 'brightness(1)' }
      }
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={
        glow
          ? { textShadow: '0 0 48px rgba(244, 241, 234, 0.45), 0 0 80px rgba(244, 241, 234, 0.15)' }
          : undefined
      }
    >
      {glow && isUpdating && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-lg bg-white/20 blur-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 0.6, 0], scale: [0.8, 1.2, 1] }}
          transition={{ duration: 0.55 }}
        />
      )}
      <motion.span>{display}</motion.span>
    </motion.span>
  )
}
