import { ConfigMobile } from '@/components/configurator/ConfigMobile'
import { ConfigPanel } from '@/components/configurator/ConfigPanel'
import { PriceSummary } from '@/components/configurator/PriceSummary'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import { useConfiguratorContext } from '@/context/ConfiguratorContext'
import { useConfigurator } from '@/hooks/useConfigurator'

export function Configurator() {
  const { config, setConfig } = useConfiguratorContext()
  const result = useConfigurator(config)

  const handleChange = (updates: Partial<typeof config>) => {
    setConfig((prev) => ({ ...prev, ...updates }))
  }

  return (
    <SectionWrapper
      id="configurator"
      className="relative overflow-hidden bg-[#0f1f15] text-primary-foreground"
      containerClassName="relative z-10"
    >
      <div
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#2d5a3d]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#1a3323]/60 blur-3xl"
        aria-hidden="true"
      />
      <div className="grain-overlay grain-subtle" aria-hidden="true" />

      <RevealOnScroll>
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/50">
            Конфигуратор
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium text-white md:text-4xl lg:text-[2.75rem]">
            Соберите дом своей мечты
          </h2>
          <p className="mt-4 text-white/60">
            Настройте параметры и получите мгновенный расчёт стоимости и срока монтажа.
          </p>
        </div>
      </RevealOnScroll>

      <div className="mt-16 hidden gap-8 lg:grid lg:grid-cols-[1fr_400px]">
        <div className="glass-dark rounded-xl p-8 lg:p-10">
          <ConfigPanel config={config} onChange={handleChange} variant="dark" />
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <PriceSummary result={result} variant="dark" />
        </div>
      </div>

      <div className="mt-16 lg:hidden">
        <div className="glass-dark rounded-xl p-6">
          <ConfigMobile config={config} onChange={handleChange} variant="dark" />
        </div>
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 glass-dark p-4">
          <PriceSummary result={result} compact variant="dark" />
        </div>
        <div className="h-24" aria-hidden="true" />
      </div>
    </SectionWrapper>
  )
}
