import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { isCompleteRussianPhone } from '@/lib/utils'
import { PhoneInput } from '@/components/shared/PhoneInput'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import { toast } from '@/hooks/use-toast'
import type { ContactMethod } from '@/types'

const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Введите имя (минимум 2 символа)')
    .max(50, 'Имя слишком длинное'),
  phone: z
    .string()
    .min(1, 'Введите номер телефона')
    .refine(isCompleteRussianPhone, 'Введите полный номер: +7 (999) 123-45-67'),
  contactMethod: z.enum(['telegram', 'whatsapp', 'call']),
})

type LeadFormValues = z.infer<typeof leadFormSchema>

export function LeadForm() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      contactMethod: 'telegram',
    },
  })

  const contactMethod = watch('contactMethod')
  const phone = watch('phone')

  const handlePhoneChange = (formatted: string) => {
    setValue('phone', formatted, {
      shouldValidate: true,
      shouldDirty: true,
    })
  }

  const onSubmit = (data: LeadFormValues) => {
    void data
    toast({
      title: 'Заявка принята',
      description: 'Мы свяжемся с вами в ближайшее время для согласования экскурсии.',
    })
    reset()
  }

  return (
    <SectionWrapper id="contact">
      <div className="mx-auto max-w-3xl">
        <RevealOnScroll>
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
              Экскурсия
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium text-foreground md:text-4xl">
              Приглашаем на приватную экскурсию в выставочный дом EcoSpace
            </h2>
            <p className="mt-4 text-muted">
              Оставьте заявку, и мы организуем персональный визит в удобное для вас время.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="surface-elevated mt-12 p-8 md:p-10"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Имя</Label>
                <Input
                  id="name"
                  placeholder="Александр"
                  {...register('name')}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="text-xs text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Телефон</Label>
                <PhoneInput
                  id="phone"
                  value={phone}
                  onChange={handlePhoneChange}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <Label>Предпочитаемый способ связи</Label>
              <Select
                value={contactMethod}
                onValueChange={(value: ContactMethod) =>
                  setValue('contactMethod', value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите способ связи" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="telegram">Telegram</SelectItem>
                  <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  <SelectItem value="call">Звонок</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              size="lg"
              className="mt-8 w-full"
              disabled={isSubmitting}
            >
              Записаться на экскурсию
            </Button>
          </form>
        </RevealOnScroll>
      </div>
    </SectionWrapper>
  )
}
