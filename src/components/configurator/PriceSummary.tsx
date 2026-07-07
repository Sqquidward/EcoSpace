import { FileDown } from 'lucide-react'
import { AnimatedPrice } from '@/components/configurator/AnimatedPrice'
import { Button } from '@/components/ui/button'
import type { ConfigResult } from '@/types'
import { toast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

interface PriceSummaryProps {
  result: ConfigResult
  compact?: boolean
  variant?: 'light' | 'dark'
}

export function PriceSummary({
  result,
  compact = false,
  variant = 'light',
}: PriceSummaryProps) {
  const isDark = variant === 'dark'

  const handlePdf = () => {
    toast({
      title: 'Смета формируется',
      description: 'Мы отправим детальную смету на вашу почту в течение 24 часов.',
    })
  }

  if (compact) {
    return (
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className={cn('text-xs', isDark ? 'text-white/50' : 'text-muted')}>Итого</p>
          <AnimatedPrice
            value={result.totalPrice}
            glow={isDark}
            className={cn(
              'font-serif text-xl font-medium',
              isDark ? 'text-white' : 'text-foreground',
            )}
          />
        </div>
        <Button
          size="sm"
          onClick={handlePdf}
          className={isDark ? 'border-white/20 bg-white/10 text-white hover:bg-white hover:text-primary' : undefined}
        >
          Смета PDF
        </Button>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'rounded-xl p-8',
        isDark
          ? 'glass-dark ring-1 ring-white/5'
          : 'surface-elevated',
      )}
    >
      <p
        className={cn(
          'text-sm font-medium uppercase tracking-[0.15em]',
          isDark ? 'text-white/50' : 'text-muted',
        )}
      >
        Ваша конфигурация
      </p>

      <div className="mt-6">
        <p className={cn('text-sm', isDark ? 'text-white/60' : 'text-muted')}>
          Ориентировочная стоимость
        </p>
        <AnimatedPrice
          value={result.totalPrice}
          glow={isDark}
          className={cn(
            'mt-1 block font-serif text-4xl font-medium md:text-5xl',
            isDark ? 'text-white' : 'text-primary',
          )}
        />
      </div>

      <div
        className={cn(
          'mt-6 space-y-2 border-t pt-6 text-sm',
          isDark ? 'border-white/10' : 'border-border',
        )}
      >
        <div className={cn('flex justify-between', isDark ? 'text-white/60' : 'text-muted')}>
          <span>Базовая стоимость</span>
          <span>{result.basePrice.toLocaleString('ru-RU')} ₽</span>
        </div>
        {result.facadeCost > 0 && (
          <div className={cn('flex justify-between', isDark ? 'text-white/60' : 'text-muted')}>
            <span>Фасад</span>
            <span>+{result.facadeCost.toLocaleString('ru-RU')} ₽</span>
          </div>
        )}
        {result.optionsCost > 0 && (
          <div className={cn('flex justify-between', isDark ? 'text-white/60' : 'text-muted')}>
            <span>Опции</span>
            <span>+{result.optionsCost.toLocaleString('ru-RU')} ₽</span>
          </div>
        )}
      </div>

      <div
        className={cn(
          'mt-6 rounded-lg px-4 py-3',
          isDark ? 'glass-dark-subtle' : 'bg-card-muted',
        )}
      >
        <p className={cn('text-sm', isDark ? 'text-white/60' : 'text-muted')}>Срок монтажа</p>
        <p
          className={cn(
            'font-serif text-2xl font-medium',
            isDark ? 'text-white' : 'text-foreground',
          )}
        >
          {result.installDays} дней
        </p>
      </div>

      <Button
        size="lg"
        className={cn(
          'mt-8 w-full',
          isDark && 'border-white/20 bg-white/10 text-white hover:bg-white hover:text-primary',
        )}
        onClick={handlePdf}
      >
        <FileDown className="h-4 w-4" />
        Получить детальную смету PDF
      </Button>
    </div>
  )
}
