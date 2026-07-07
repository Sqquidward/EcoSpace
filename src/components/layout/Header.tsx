import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/shared/Logo'
import { cn, scrollToSection } from '@/lib/utils'
import { useScrolled } from '@/hooks/useScrollReveal'

const navItems = [
  { label: 'Философия', href: 'philosophy' },
  { label: 'Проекты', href: 'catalog' },
  { label: 'Конфигуратор', href: 'configurator' },
  { label: 'Процесс', href: 'timeline' },
  { label: 'Контакты', href: 'contact' },
]

export function Header() {
  const scrolled = useScrolled()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (id: string) => {
    scrollToSection(id)
    setMobileOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-border bg-background/80 py-3 backdrop-blur-md depth-sm'
          : 'bg-transparent py-5',
      )}
    >
      <div className="container-narrow flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="cursor-pointer"
          aria-label="На главную"
        >
          <Logo variant={scrolled ? 'dark' : 'light'} />
        </button>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNav(item.href)}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                scrolled ? 'text-muted' : 'text-white/80 hover:text-white',
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            onClick={() => handleNav('configurator')}
            className={cn(
              !scrolled && 'border-white/30 bg-white/10 text-white hover:bg-white hover:text-primary',
            )}
          >
            Рассчитать стоимость
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            'rounded-md p-2 lg:hidden',
            scrolled ? 'text-foreground' : 'text-white',
          )}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md depth-sm lg:hidden">
          <nav className="container-narrow flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNav(item.href)}
                className="rounded-md px-2 py-3 text-left text-sm font-medium text-foreground transition-colors hover:bg-primary/5"
              >
                {item.label}
              </button>
            ))}
            <Button
              className="mt-2 w-full"
              onClick={() => handleNav('configurator')}
            >
              Рассчитать стоимость
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
