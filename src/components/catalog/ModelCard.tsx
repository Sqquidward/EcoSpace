import { useState } from 'react'
import { Bed, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'
import type { HouseModel } from '@/types'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80'

interface ModelCardProps {
  model: HouseModel
  onSelect: (model: HouseModel) => void
}

export function ModelCard({ model, onSelect }: ModelCardProps) {
  const [imageSrc, setImageSrc] = useState(model.image)

  return (
    <article className="group surface-card depth-interactive flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-card-muted">
        <img
          src={imageSrc}
          alt={model.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={() => setImageSrc(FALLBACK_IMAGE)}
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-medium text-foreground">{model.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {model.description}
        </p>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Maximize2 className="h-4 w-4 text-primary" />
            {model.area} м²
          </span>
          <span className="flex items-center gap-1.5">
            <Bed className="h-4 w-4 text-primary" />
            {model.bedrooms} спальни
          </span>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">от</p>
            <p className="font-serif text-xl font-medium text-foreground">
              {formatPrice(model.basePrice)}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSelect(model)}
            className="shrink-0"
          >
            Выбрать
          </Button>
        </div>
      </div>
    </article>
  )
}
