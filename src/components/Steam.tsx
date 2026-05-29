type SteamProps = { className?: string }

const PUFFS = [
  { left: '12%', size: 70, dur: 7, delay: 0 },
  { left: '28%', size: 50, dur: 8.5, delay: 1.4 },
  { left: '46%', size: 90, dur: 6.5, delay: 0.7 },
  { left: '63%', size: 60, dur: 9, delay: 2.1 },
  { left: '80%', size: 75, dur: 7.5, delay: 1 },
  { left: '92%', size: 45, dur: 8, delay: 2.6 },
]

/** Vapor cálido ascendente — refuerza la sensación de "video" en el hero */
export default function Steam({ className = '' }: SteamProps) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-2/3 overflow-hidden ${className}`} aria-hidden="true">
      {PUFFS.map((p, i) => (
        <span
          key={i}
          className="steam absolute bottom-0 rounded-full bg-[radial-gradient(circle,rgba(246,239,226,0.5),transparent_70%)] blur-xl"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size,
              '--dur': `${p.dur}s`,
              '--delay': `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
