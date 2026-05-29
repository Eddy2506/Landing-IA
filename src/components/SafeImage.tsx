import { useState } from 'react'

const FALLBACK =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
      <rect fill="#f3ede4" width="800" height="1000"/>
      <circle cx="400" cy="480" r="120" fill="#e8c4ad"/>
      <ellipse cx="400" cy="320" rx="100" ry="24" fill="#d4a574"/>
    </svg>`,
  )

type SafeImageProps = {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
}

export default function SafeImage({ src, alt, className = '', loading = 'lazy' }: SafeImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-[var(--color-paper-warm)] ${className}`}>
      {!loaded && !error && (
        <div className="absolute inset-0 animate-pulse bg-[var(--color-paper-warm)]" aria-hidden="true" />
      )}
      <img
        src={error ? FALLBACK : src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true)
          setLoaded(true)
        }}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
