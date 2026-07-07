import { useMemo } from 'react'
import configuratorData from '@/data/configurator.json'
import type {
  ConfigResult,
  ConfigState,
  ConfiguratorData,
  FacadeType,
  FloorType,
} from '@/types'

const data = configuratorData as ConfiguratorData

export const defaultConfigState: ConfigState = {
  area: data.areaDefault,
  floors: 'single',
  facade: 'yakisugi',
  options: [],
}

export function useConfigurator(state: ConfigState): ConfigResult {
  return useMemo(() => calculateConfig(state), [state])
}

export function calculateConfig(state: ConfigState): ConfigResult {
  const floor = data.floors.find((f) => f.id === state.floors)
  const facade = data.facades.find((f) => f.id === state.facade)

  const pricePerSqm = floor?.pricePerSqm ?? data.floors[0].pricePerSqm
  const basePrice = state.area * pricePerSqm
  const facadeCost = facade?.price ?? 0

  const selectedOptions = data.options.filter((option) =>
    state.options.includes(option.id),
  )
  const optionsCost = selectedOptions.reduce((sum, option) => sum + option.price, 0)

  const floorDaysAdd = floor?.daysAdd ?? 0
  const optionsDaysAdd = selectedOptions.reduce(
    (sum, option) => sum + option.daysAdd,
    0,
  )

  return {
    totalPrice: basePrice + facadeCost + optionsCost,
    installDays: data.baseInstallDays + floorDaysAdd + optionsDaysAdd,
    basePrice,
    facadeCost,
    optionsCost,
  }
}

export function getConfiguratorData(): ConfiguratorData {
  return data
}

export function getFloorLabel(floor: FloorType): string {
  return data.floors.find((f) => f.id === floor)?.label ?? floor
}

export function getFacadeLabel(facade: FacadeType): string {
  return data.facades.find((f) => f.id === facade)?.label ?? facade
}
