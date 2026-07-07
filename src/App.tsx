import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Philosophy } from '@/components/sections/Philosophy'
import { Catalog } from '@/components/sections/Catalog'
import { Configurator } from '@/components/sections/Configurator'
import { Timeline } from '@/components/sections/Timeline'
import { LeadForm } from '@/components/sections/LeadForm'
import { Toaster } from '@/components/ui/toaster'
import { ConfiguratorProvider } from '@/context/ConfiguratorContext'

function App() {
  return (
    <ConfiguratorProvider>
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Catalog />
        <Configurator />
        <Timeline />
        <LeadForm />
      </main>
      <Footer />
      <Toaster />
    </ConfiguratorProvider>
  )
}

export default App
