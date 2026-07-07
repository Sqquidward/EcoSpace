import { ConfigPanel } from '@/components/configurator/ConfigPanel'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { ConfigState } from '@/types'
import { cn } from '@/lib/utils'

interface ConfigMobileProps {
  config: ConfigState
  onChange: (updates: Partial<ConfigState>) => void
  variant?: 'light' | 'dark'
}

export function ConfigMobile({
  config,
  onChange,
  variant = 'light',
}: ConfigMobileProps) {
  const isDark = variant === 'dark'

  return (
    <Tabs defaultValue="area" className="w-full">
      <TabsList
        className={cn(
          'grid h-auto w-full grid-cols-4',
          isDark && 'border border-white/10 bg-white/[0.06] text-white/50',
        )}
      >
        <TabsTrigger
          value="area"
          className={cn(
            isDark &&
              'data-[state=active]:bg-white/15 data-[state=active]:text-white data-[state=active]:shadow-none',
          )}
        >
          Площадь
        </TabsTrigger>
        <TabsTrigger
          value="floors"
          className={cn(
            isDark &&
              'data-[state=active]:bg-white/15 data-[state=active]:text-white data-[state=active]:shadow-none',
          )}
        >
          Этажи
        </TabsTrigger>
        <TabsTrigger
          value="facade"
          className={cn(
            isDark &&
              'data-[state=active]:bg-white/15 data-[state=active]:text-white data-[state=active]:shadow-none',
          )}
        >
          Фасад
        </TabsTrigger>
        <TabsTrigger
          value="options"
          className={cn(
            isDark &&
              'data-[state=active]:bg-white/15 data-[state=active]:text-white data-[state=active]:shadow-none',
          )}
        >
          Опции
        </TabsTrigger>
      </TabsList>

      <TabsContent value="area">
        <ConfigPanel config={config} onChange={onChange} section="area" variant={variant} />
      </TabsContent>

      <TabsContent value="floors">
        <ConfigPanel config={config} onChange={onChange} section="floors" variant={variant} />
      </TabsContent>

      <TabsContent value="facade">
        <ConfigPanel config={config} onChange={onChange} section="facade" variant={variant} />
      </TabsContent>

      <TabsContent value="options">
        <ConfigPanel config={config} onChange={onChange} section="options" variant={variant} />
      </TabsContent>
    </Tabs>
  )
}
