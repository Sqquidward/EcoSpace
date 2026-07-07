import modelsData from '@/data/models.json'
import { ModelCard } from '@/components/catalog/ModelCard'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import { useConfiguratorContext } from '@/context/ConfiguratorContext'
import type { HouseModel } from '@/types'
import { scrollToSection } from '@/lib/utils'

const models = modelsData as HouseModel[]

export function Catalog() {
  const { applyModel } = useConfiguratorContext()

  const handleSelect = (model: HouseModel) => {
    applyModel(model.area)
    scrollToSection('configurator')
  }

  return (
    <SectionWrapper id="catalog" className="surface-section">
      <RevealOnScroll>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Каталог
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium text-foreground md:text-4xl">
            Популярные модели
          </h2>
          <p className="mt-4 text-muted">
            Три архитектурных решения, адаптированных под разные сценарии жизни —
            от уютного ретрита до семейной резиденции.
          </p>
        </div>
      </RevealOnScroll>

      <div className="mt-16 hidden gap-8 lg:grid lg:grid-cols-3">
        {models.map((model) => (
          <ModelCard key={model.id} model={model} onSelect={handleSelect} />
        ))}
      </div>

      <div className="mt-16 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {models.map((model) => (
          <div key={model.id} className="w-[85vw] shrink-0 snap-center sm:w-[70vw]">
            <ModelCard model={model} onSelect={handleSelect} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
