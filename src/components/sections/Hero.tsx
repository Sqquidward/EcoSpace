import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion'
import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { scrollToSection } from '@/lib/utils'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80'

const STATS = [
  { value: '45', unit: 'дней', label: 'до заселения' },
  { value: '0', unit: 'CO₂', label: 'углеродный след' },
  { value: 'А++', unit: '', label: 'энергоэффективность' },
] as const

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.6])
  const scrollLineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 origin-center"
        style={{ y: imageY, scale: imageScale }}
      >
        <img
          src={HERO_IMAGE}
          alt="Модульный эко-дом EcoSpace в скандинавском лесу"
          className="h-[125%] w-full object-cover"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-background"
        style={{ opacity: overlayOpacity }}
      />

      <div className="grain-overlay grain-strong" aria-hidden="true" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full pb-20 pt-28 md:pb-28 md:pt-36"
      >
        <motion.div
          className="container-narrow"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeVariants}
            className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-white/60 md:mb-8 md:text-sm"
          >
            Архитектурное бюро · EcoSpace
          </motion.p>

          <h1 className="text-white">
            <motion.span
              variants={lineVariants}
              className="hero-headline block font-serif font-medium"
            >
              Архитектура
            </motion.span>
            <motion.span
              variants={lineVariants}
              className="hero-headline-accent mt-1 block font-serif font-normal italic text-white/85 md:mt-2"
            >
              растворённая в природе
            </motion.span>
          </h1>

          <motion.p
            variants={fadeVariants}
            className="mt-8 max-w-xl text-base leading-relaxed text-white/75 md:mt-10 md:text-lg"
          >
            Модульные эко-дома премиум-класса с готовыми решениями и безупречной
            отделкой
          </motion.p>

          <motion.div
            variants={fadeVariants}
            className="mt-10 flex flex-wrap gap-8 border-t border-white/15 pt-8 md:mt-12 md:gap-12"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="min-w-[5rem]">
                <p className="font-serif text-3xl font-medium text-white md:text-4xl">
                  {stat.value}
                  {stat.unit && (
                    <span className="ml-1 text-lg font-sans font-normal text-white/70 md:text-xl">
                      {stat.unit}
                    </span>
                  )}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeVariants}
            className="mt-10 flex flex-col gap-4 sm:flex-row md:mt-12"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('configurator')}
              className="bg-primary text-primary-foreground depth-primary hover:bg-primary/90"
            >
              Сконфигурировать дом
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('catalog')}
              className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-primary"
            >
              Смотреть проекты
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center gap-4 px-6 pb-8 md:px-12">
        <motion.div
          style={{ scaleX: scrollLineScale }}
          className="h-px flex-1 origin-left bg-white/40"
          aria-hidden="true"
        />
        <motion.button
          type="button"
          onClick={() => scrollToSection('philosophy')}
          style={{ opacity: contentOpacity }}
          className="shrink-0 text-white/50 transition-colors hover:text-white"
          aria-label="Прокрутить вниз"
        >
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </motion.button>
      </div>
    </section>
  )
}
