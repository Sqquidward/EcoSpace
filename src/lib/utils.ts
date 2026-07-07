import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value)
}

export function scrollToSection(id: string) {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

/** Нормализует строку до цифр с кодом страны 7 */
export function normalizePhoneDigits(value: string): string {
  let digits = value.replace(/\D/g, '')

  if (!digits) return ''

  if (digits.startsWith('8')) {
    digits = `7${digits.slice(1)}`
  } else if (!digits.startsWith('7')) {
    digits = `7${digits}`
  }

  return digits.slice(0, 11)
}

/** Форматирует нормализованные цифры в +7 (999) 123-45-67 */
export function formatPhoneFromDigits(digits: string): string {
  if (!digits) return ''

  const national = digits.startsWith('7') ? digits.slice(1) : digits

  let result = '+7'
  if (national.length > 0) result += ` (${national.slice(0, 3)}`
  if (national.length >= 3) result += ')'
  if (national.length > 3) result += ` ${national.slice(3, 6)}`
  if (national.length > 6) result += `-${national.slice(6, 8)}`
  if (national.length > 8) result += `-${national.slice(8, 10)}`

  return result
}

export function isCompleteRussianPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '')
  return digits.length === 11 && digits.startsWith('7')
}
