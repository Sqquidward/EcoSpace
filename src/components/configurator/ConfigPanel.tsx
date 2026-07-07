import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { getConfiguratorData } from '@/hooks/useConfigurator'
import type { ConfigState, FacadeType, FloorType } from '@/types'
import { cn } from '@/lib/utils'

type ConfigSection = 'area' | 'floors' | 'facade' | 'options'

interface ConfigPanelProps {
  config: ConfigState
  onChange: (updates: Partial<ConfigState>) => void
  section?: ConfigSection | 'all'
  variant?: 'light' | 'dark'
}

const data = getConfiguratorData()

export function ConfigPanel({
  config,
  onChange,
  section = 'all',
  variant = 'light',
}: ConfigPanelProps) {
  const isDark = variant === 'dark'
  const show = (s: ConfigSection) => section === 'all' || section === s

  const toggleOption = (optionId: string) => {
    const options = config.options.includes(optionId)
      ? config.options.filter((id) => id !== optionId)
      : [...config.options, optionId]
    onChange({ options })
  }

  const selectedBtn = isDark
    ? 'border-white/30 bg-white/15 text-white shadow-[0_0_24px_rgba(255,255,255,0.08)]'
    : 'border-primary bg-primary text-primary-foreground shadow-sm'

  const defaultBtn = isDark
    ? 'border-white/10 bg-white/[0.04] text-white/80 hover:border-white/25 hover:bg-white/[0.08]'
    : 'border-black/10 bg-card text-foreground hover:border-primary/30'

  const selectedFacade = isDark
    ? 'border-white/30 bg-white/10'
    : 'border-primary bg-primary/5'

  const optionCard = isDark
    ? 'border-white/10 bg-white/[0.04] hover:border-white/25'
    : 'border-black/10 bg-card hover:border-primary/30'

  return (
    <div className="space-y-10">
      {show('area') && (
        <div>
          <div className="mb-4 flex items-end justify-between">
            <Label
              className={cn(
                'text-base font-medium',
                isDark ? 'text-white/90' : 'text-foreground',
              )}
            >
              Площадь дома
            </Label>
            <span
              className={cn(
                'font-serif text-2xl font-medium',
                isDark ? 'text-white' : 'text-primary',
              )}
            >
              {config.area} м²
            </span>
          </div>
          <Slider
            variant={isDark ? 'dark' : 'default'}
            min={data.areaMin}
            max={data.areaMax}
            step={5}
            value={[config.area]}
            onValueChange={([value]) => onChange({ area: value })}
          />
          <div
            className={cn(
              'mt-2 flex justify-between text-xs',
              isDark ? 'text-white/40' : 'text-muted',
            )}
          >
            <span>{data.areaMin} м²</span>
            <span>{data.areaMax} м²</span>
          </div>
        </div>
      )}

      {show('floors') && (
        <div>
          <Label
            className={cn(
              'mb-4 block text-base font-medium',
              isDark ? 'text-white/90' : 'text-foreground',
            )}
          >
            Этажность
          </Label>
          <div className="grid gap-3 sm:grid-cols-3">
            {data.floors.map((floor) => (
              <button
                key={floor.id}
                type="button"
                onClick={() => onChange({ floors: floor.id as FloorType })}
                className={cn(
                  'rounded-lg border px-4 py-3 text-left text-sm transition-all duration-300',
                  config.floors === floor.id ? selectedBtn : defaultBtn,
                )}
              >
                {floor.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {show('facade') && (
        <div>
          <Label
            className={cn(
              'mb-4 block text-base font-medium',
              isDark ? 'text-white/90' : 'text-foreground',
            )}
          >
            Материал фасадной отделки
          </Label>
          <div className="space-y-3">
            {data.facades.map((facade) => (
              <button
                key={facade.id}
                type="button"
                onClick={() => onChange({ facade: facade.id as FacadeType })}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-all duration-300',
                  config.facade === facade.id ? selectedFacade : defaultBtn,
                )}
              >
                <span>{facade.label}</span>
                <span className={isDark ? 'text-white/50' : 'text-muted'}>
                  {facade.price === 0
                    ? 'Включено'
                    : `+${facade.price.toLocaleString('ru-RU')} ₽`}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {show('options') && (
        <div>
          <Label
            className={cn(
              'mb-4 block text-base font-medium',
              isDark ? 'text-white/90' : 'text-foreground',
            )}
          >
            Дополнительные опции
          </Label>
          <div className="space-y-4">
            {data.options.map((option) => (
              <label
                key={option.id}
                htmlFor={option.id}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
                  optionCard,
                )}
              >
                <Checkbox
                  id={option.id}
                  checked={config.options.includes(option.id)}
                  onCheckedChange={() => toggleOption(option.id)}
                  className={isDark ? 'border-white/30 data-[state=checked]:bg-white data-[state=checked]:text-primary' : undefined}
                />
                <div className="flex-1">
                  <p
                    className={cn(
                      'text-sm font-medium',
                      isDark ? 'text-white/90' : 'text-foreground',
                    )}
                  >
                    {option.label}
                  </p>
                  <p className={cn('mt-1 text-xs', isDark ? 'text-white/45' : 'text-muted')}>
                    +{option.price.toLocaleString('ru-RU')} ₽ · +{option.daysAdd} дн.
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
