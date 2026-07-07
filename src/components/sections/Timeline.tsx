import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import {
  fadeUpVariants,
  staggerContainerVariants,
  useScrollReveal,
} from '@/hooks/useScrollReveal'
import type { TimelineStep } from '@/types'

const steps: TimelineStep[] = [
  {
    id: 1,
    title: 'Консультация',
    description:
      'Знакомимся с вашими потребностями, подбираем участок и определяем оптимальную модель.',
    duration: '1–3 дня',
  },
  {
    id: 2,
    title: 'Проектирование',
    description:
      'Разрабатываем индивидуальный проект с 3D-визуализацией и детальной сметой.',
    duration: '2–4 недели',
  },
  {
    id: 3,
    title: 'Производство',
    description:
      'Изготавливаем модули на заводе с контролем качества на каждом этапе.',
    duration: '4–6 недель',
  },
  {
    id: 4,
    title: 'Монтаж и заселение',
    description:
      'Собираем дом на участке, подключаем инженерные системы и передаём ключи.',
    duration: '7–14 дней',
  },
]

function TimelineCard({ step }: { step: TimelineStep }) {
  const { ref, controls } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={fadeUpVariants}
      className="relative flex flex-col"
    >
      <div className="mb-4 flex items-center gap-4 lg:flex-col lg:items-start">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card font-serif text-lg font-medium text-primary depth-sm">
          {step.id}
        </div>
        <div
          className="hidden h-0.5 flex-1 bg-primary/20 lg:block lg:h-16 lg:w-0.5 lg:flex-none"
          aria-hidden="true"
        />
      </div>
      <h3 className="font-serif text-xl font-medium text-foreground">{step.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{step.description}</p>
      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-primary">
        {step.duration}
      </p>
    </motion.div>
  )
}

export function Timeline() {
  const { ref, controls } = useScrollReveal()

  return (
    <SectionWrapper id="timeline" className="surface-section">
      <RevealOnScroll>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Процесс
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium text-foreground md:text-4xl">
            От первого клика до заселения
          </h2>
          <p className="mt-4 text-muted">
            Прозрачный процесс с фиксированными сроками на каждом этапе.
          </p>
        </div>
      </RevealOnScroll>

      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={staggerContainerVariants}
        className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4"
      >
        {steps.map((step) => (
          <TimelineCard key={step.id} step={step} />
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
