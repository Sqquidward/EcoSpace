import { Mail, Phone, Send, Share2 } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { scrollToSection } from '@/lib/utils'

const socialLinks = [
  { icon: Share2, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Send, label: 'Telegram', href: 'https://t.me' },
]

export function Footer() {
  return (
    <footer className="border-t border-border surface-section">
      <div className="container-narrow py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Архитектурное бюро модульных эко-домов премиум-класса.
              Скандинавский минимализм, передовые технологии и безупречное качество.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Контакты
            </h4>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+74956534012" className="transition-colors hover:text-primary">
                  +7 (495) 653-40-12
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href="mailto:hello@ecospace.ru"
                  className="transition-colors hover:text-primary"
                >
                  hello@ecospace.ru
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Навигация
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              {[
                { label: 'Проекты', id: 'catalog' },
                { label: 'Конфигуратор', id: 'configurator' },
                { label: 'Экскурсия', id: 'contact' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="transition-colors hover:text-primary"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} EcoSpace. Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-full border border-border p-2 text-muted transition-all hover:border-primary hover:text-primary depth-sm"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
