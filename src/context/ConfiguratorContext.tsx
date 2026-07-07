import { createContext, useContext, useState, type ReactNode } from 'react'
import type { ConfigState } from '@/types'
import { defaultConfigState } from '@/hooks/useConfigurator'

interface ConfiguratorContextValue {
  config: ConfigState
  setConfig: React.Dispatch<React.SetStateAction<ConfigState>>
  applyModel: (area: number) => void
}

const ConfiguratorContext = createContext<ConfiguratorContextValue | null>(null)

export function ConfiguratorProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<ConfigState>(defaultConfigState)

  const applyModel = (area: number) => {
    setConfig((prev) => ({ ...prev, area }))
  }

  return (
    <ConfiguratorContext.Provider value={{ config, setConfig, applyModel }}>
      {children}
    </ConfiguratorContext.Provider>
  )
}

export function useConfiguratorContext() {
  const context = useContext(ConfiguratorContext)
  if (!context) {
    throw new Error('useConfiguratorContext must be used within ConfiguratorProvider')
  }
  return context
}
