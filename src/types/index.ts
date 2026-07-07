export type FloorType = 'single' | 'double' | 'rooftop'
export type FacadeType = 'yakisugi' | 'thermowood' | 'fiber'
export type ContactMethod = 'telegram' | 'whatsapp' | 'call'

export interface HouseModel {
  id: string
  name: string
  area: number
  bedrooms: number
  basePrice: number
  image: string
  description: string
}

export interface ConfigOption {
  id: string
  label: string
  price: number
  daysAdd: number
}

export interface FacadeOption {
  id: FacadeType
  label: string
  price: number
}

export interface FloorOption {
  id: FloorType
  label: string
  pricePerSqm: number
  daysAdd: number
}

export interface ConfiguratorData {
  areaMin: number
  areaMax: number
  areaDefault: number
  baseInstallDays: number
  floors: FloorOption[]
  facades: FacadeOption[]
  options: ConfigOption[]
}

export interface ConfigState {
  area: number
  floors: FloorType
  facade: FacadeType
  options: string[]
}

export interface ConfigResult {
  totalPrice: number
  installDays: number
  basePrice: number
  facadeCost: number
  optionsCost: number
}

export interface TimelineStep {
  id: number
  title: string
  description: string
  duration: string
}

export interface PhilosophyItem {
  id: string
  title: string
  description: string
  icon: 'tree' | 'zap' | 'home' | 'leaf'
  featured?: boolean
  image?: string
  tag?: string
}

export interface LeadFormData {
  name: string
  phone: string
  contactMethod: ContactMethod
}
