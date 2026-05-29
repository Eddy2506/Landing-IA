type LogoProps = {
  className?: string
  /** color principal del trazo (olla) */
  stroke?: string
  /** color del acento (tapa / asa) */
  accent?: string
  animated?: boolean
}

export default function Logo({
  className = '',
  stroke = 'currentColor',
  accent = 'var(--color-clay)',
  animated = false,
}: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Sumaq"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* cuerpo de la olla */}
      <path
        d="M16 24h32M19 24c-3 6-3 22 3 28a18 18 0 0020 0c6-6 6-22 3-28"
        stroke={stroke}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'logo-draw' : ''}
      />
      {/* asas */}
      <path
        d="M16 28c-4 0-6 2-6 6M48 28c4 0 6 2 6 6"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* tapa / greca andina */}
      <path
        d="M22 16l5-4h10l5 4"
        stroke={accent}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* paso andino interior */}
      <path
        d="M24 38h6v-5h4v5h6"
        stroke={accent}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
    </svg>
  )
}
