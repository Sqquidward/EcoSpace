import { motion } from 'framer-motion'
import { Home, Leaf, TreePine, Zap } from 'lucide-react'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import {
  fadeUpVariants,
  staggerContainerVariants,
  useScrollReveal,
} from '@/hooks/useScrollReveal'
import type { PhilosophyItem } from '@/types'
import { cn } from '@/lib/utils'

const items: PhilosophyItem[] = [
  {
    id: 'clt',
    title: 'CLT-панели высшего сорта',
    description:
      'Клеёный брус из отборной древесины обеспечивает прочность, теплоизоляцию и экологичность. Каждая панель проходит многоступенчатый контроль качества.',
    icon: 'tree',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80',
    tag: 'Материалы',
  },
  {
    id: 'energy',
    title: 'Энергоэффективность класса А++',
    description:
      'Минимальные теплопотери, рекуперация воздуха и умное управление климатом круглый год.',
    icon: 'zap',
    tag: 'Климат',
  },
  {
    id: 'smart',
    title: 'Умный дом в базовой комплектации',
    description:
      'Освещение, климат, безопасность и энергопотребление — под полным контролем с телефона.',
    icon: 'home',
    tag: 'Технологии',
  },
  {
    id: 'landscape',
    title: 'Монтаж без вреда для ландшафта',
    description:
      'Модульная технология позволяет собрать дом за дни, сохраняя природный ландшафт участка.',
    icon: 'leaf',
    tag: 'Монтаж',
  },
]

const iconMap = {
  tree: TreePine,
  zap: Zap,
  home: Home,
  leaf: Leaf,
}

const featuredItem = items.find((item) => item.featured)!
const secondaryItems = items.filter((item) => !item.featured)

function FeaturedCard({ item }: { item: PhilosophyItem }) {
  const Icon = iconMap[item.icon]
  const { ref, controls } = useScrollReveal()

  return (
    <motion.article
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={fadeUpVariants}
      className="group relative min-h-[28rem] overflow-hidden rounded-lg md:min-h-[32rem] lg:min-h-0 lg:h-full"
    >
      <img
        src={item.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-primary/10" />
      <div className="grain-overlay grain-subtle" aria-hidden="true" />

      <div className="relative flex h-full flex-col justify-end p-8 md:p-10 lg:p-12">
        {item.tag && (
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            {item.tag}
          </p>
        )}
        <div className="mb-6 inline-flex w-fit rounded-md bg-white/10 p-3 text-white backdrop-blur-sm">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="max-w-lg font-serif text-3xl font-medium leading-tight text-white md:text-4xl">
          {item.title}
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 md:text-base">
          {item.description}
        </p>
        <p className="mt-8 font-serif text-5xl font-medium text-white/20 md:text-6xl">
          01
        </p>
      </div>
    </motion.article>
  )
}

function SecondaryCard({
  item,
  index,
}: {
  item: PhilosophyItem
  index: number
}) {
  const Icon = iconMap[item.icon]
  const { ref, controls } = useScrollReveal()

  return (
    <motion.article
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={fadeUpVariants}
      className={cn(
        'group flex gap-5 border-t border-border py-8 transition-colors first:border-t-0 lg:first:border-t lg:py-0 lg:pb-8',
        index === secondaryItems.length - 1 && 'lg:pb-0',
      )}
    >
      <div className="flex shrink-0 flex-col items-center gap-3">
        <div className="inline-flex rounded-md bg-primary/5 p-2.5 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="h-5 w-5" />
        </div>
        <span className="hidden font-serif text-2xl font-medium text-primary/15 lg:block">
          {String(index + 2).padStart(2, '0')}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        {item.tag && (
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
            {item.tag}
          </p>
        )}
        <h3 className="mt-1 font-serif text-xl font-medium text-foreground md:text-2xl">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
      </div>
    </motion.article>
  )
}

export function Philosophy() {
  const { ref, controls } = useScrollReveal()

  return (
    <SectionWrapper id="philosophy">
      <div className="lg:grid lg:grid-cols-12 lg:gap-16">
        <RevealOnScroll className="lg:col-span-4 lg:pt-4">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Почему EcoSpace
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl lg:text-[2.75rem]">
            Философия и&nbsp;технологии
          </h2>
          <p className="mt-6 max-w-sm text-muted leading-relaxed">
            Мы объединяем скандинавский минимализм, передовые материалы и безупречное
            мастерство, чтобы создавать дома в гармонии с природой.
          </p>
          <div className="mt-10 hidden h-px w-16 bg-primary/30 lg:block" aria-hidden="true" />
        </RevealOnScroll>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={staggerContainerVariants}
          className="mt-12 lg:col-span-8 lg:mt-0 lg:grid lg:grid-cols-12 lg:gap-6"
        >
          <div className="lg:col-span-7">
            <FeaturedCard item={featuredItem} />
          </div>

          <div className="mt-8 flex flex-col justify-center lg:col-span-5 lg:mt-0 lg:pl-2">
            {secondaryItems.map((item, index) => (
              <SecondaryCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
