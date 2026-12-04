import Image from 'next/image'

import type { Media } from '@/payload-types'

/** Barvy dřevin pro náhled, dokud u realizace nejsou fotky. */
const BARVY: Record<string, [string, string]> = {
  dub: ['#B8894F', '#A2743D'],
  orech: ['#5B3B28', '#4A2F1F'],
  jasan: ['#D6C29C', '#C6AF85'],
  jilm: ['#8E6A45', '#7B5937'],
}

type Props = {
  media: Media | null
  drevo?: string | null
  sizes: string
  className?: string
  priority?: boolean
}

export function DrevoNahled({ media, drevo, sizes, className = '', priority }: Props) {
  if (media?.url) {
    return (
      <div className={`relative overflow-hidden bg-pila ${className}`}>
        <Image
          src={media.sizes?.card?.url || media.url}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{
            objectPosition:
              media.focalX != null && media.focalY != null ? `${media.focalX}% ${media.focalY}%` : undefined,
          }}
        />
      </div>
    )
  }
  const [a, b] = BARVY[drevo ?? ''] ?? BARVY.dub
  return (
    <div
      className={`drevo ${className}`}
      style={{ ['--drevo-a' as string]: a, ['--drevo-b' as string]: b }}
      role="img"
      aria-label="Fotka bude doplněna"
    />
  )
}
