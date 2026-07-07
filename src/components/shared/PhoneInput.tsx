import { useEffect, useRef } from 'react'
import { Input } from '@/components/ui/input'
import { formatPhoneFromDigits, normalizePhoneDigits } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface PhoneInputProps {
  id?: string
  value: string
  onChange: (formatted: string) => void
  placeholder?: string
  className?: string
  'aria-invalid'?: boolean
}

export function PhoneInput({
  id,
  value,
  onChange,
  placeholder = '+7 (999) 123-45-67',
  className,
  'aria-invalid': ariaInvalid,
}: PhoneInputProps) {
  const digitsRef = useRef(normalizePhoneDigits(value))

  useEffect(() => {
    const normalized = normalizePhoneDigits(value)
    if (normalized !== digitsRef.current) {
      digitsRef.current = normalized
    }
  }, [value])

  const updateDigits = (digits: string) => {
    digitsRef.current = digits
    onChange(formatPhoneFromDigits(digits))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault()
      updateDigits(digitsRef.current.slice(0, -1))
      return
    }

    if (e.key === 'Delete') {
      e.preventDefault()
      updateDigits(digitsRef.current.slice(0, -1))
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const incoming = normalizePhoneDigits(e.target.value)
    const prev = digitsRef.current

    if (incoming.length > prev.length) {
      updateDigits(incoming)
      return
    }

    if (e.target.value === '' || incoming.length < prev.length) {
      updateDigits(incoming)
    }
  }

  return (
    <Input
      id={id}
      type="tel"
      inputMode="numeric"
      autoComplete="tel"
      placeholder={placeholder}
      value={value}
      onKeyDown={handleKeyDown}
      onChange={handleChange}
      aria-invalid={ariaInvalid}
      className={cn(className)}
    />
  )
}
