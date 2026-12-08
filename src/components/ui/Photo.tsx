const files = import.meta.glob<string>('@/assets/photos/*.webp', {
  eager: true,
  import: 'default',
})

const url = (name: string, width: number) => files[`/src/assets/photos/${name}-${width}.webp`]

interface PhotoProps {
  name: string
  alt: string
  sizes?: string
  className?: string
  priority?: boolean
}

export function Photo({ name, alt, sizes = '100vw', className, priority }: PhotoProps) {
  return (
    <img
      className={className}
      src={url(name, 1600)}
      srcSet={`${url(name, 800)} 800w, ${url(name, 1600)} 1600w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  )
}
