import { useRef, useState, useEffect } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  AnimatePresence,
} from 'framer-motion'
import SafeImage from './components/SafeImage'
import Logo from './components/Logo'
import Tilt from './components/Tilt'
import Intro from './components/Intro'
import ScrollProgress from './components/ScrollProgress'
import CountUp from './components/CountUp'
import Steam from './components/Steam'

/* Imágenes propias de cerámica peruana (en /public/img) */
const IMG = {
  blackPot: '/img/olla1.png', // olla negra con quinua y ají
  terracotta: '/img/olla2.png', // ollas de barro terracota
  market: '/img/olla3.png', // puesto de artesanías
  cups: '/img/olla4.png', // vasos andinos pintados
  crafts: '/img/olla5.png', // textiles, toro de Pucará, aretes
  artisans: '/img/personas.png', // artesanos del taller
} as const

const PRODUCTS = [
  { id: 'olla-pachamanca', name: 'Olla Pachamanca', desc: 'Barro negro · 5 L', price: 'S/ 165', image: IMG.blackPot },
  { id: 'vasos-andinos', name: 'Vasos Andinos', desc: 'Set de 4 · pintados a mano', price: 'S/ 78', image: IMG.cups },
  { id: 'cantaros-barro', name: 'Cántaros de Barro', desc: 'Terracota · 3 piezas', price: 'S/ 112', image: IMG.terracotta },
  { id: 'tinaja-ahumada', name: 'Tinaja Ahumada', desc: 'Edición a leña', price: 'S/ 92', image: IMG.blackPot },
]

const LOOKBOOK = [
  { src: IMG.market, caption: 'En el mercado' },
  { src: IMG.artisans, caption: 'Manos que modelan' },
  { src: IMG.crafts, caption: 'Arte del Perú' },
  { src: IMG.cups, caption: 'Vasos ceremoniales' },
  { src: IMG.terracotta, caption: 'Barro de Chulucanas' },
]

const ease = [0.22, 1, 0.36, 1] as const

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}
const lineUp = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.85, ease } },
}

type IconProps = { className?: string }
const Icons = {
  hand: ({ className = '' }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V10m0 0V4.5a1.5 1.5 0 0 1 3 0V10m0 0V6.5a1.5 1.5 0 0 1 3 0V13c0 3.5-2 7-6 7s-6-2.5-7-6c-.4-1.3.8-2.2 1.8-1.4L8 14" />
    </svg>
  ),
  truck: ({ className = '' }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" />
    </svg>
  ),
  shield: ({ className = '' }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="M9.5 12l1.8 1.8L15 10" />
    </svg>
  ),
  bag: ({ className = '' }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8h12l-1 11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  ),
  plus: ({ className = '' }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 6v12M6 12h12" />
    </svg>
  ),
  check: ({ className = '' }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  ),
}

function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

function AndesStrip({ className = '' }: { className?: string }) {
  return <div className={`andes-strip h-6 w-full ${className}`} aria-hidden="true" />
}

function Nav({ cartCount }: { cartCount: number }) {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const links = [
    ['#coleccion', 'Piezas'],
    ['#taller', 'Taller'],
    ['#contacto', 'Contacto'],
  ]

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease, delay: 0.1 }}
      className={`fixed top-3 left-3 right-3 z-[60] mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-colors duration-300 md:top-5 md:left-8 md:right-8 md:px-6 ${
        scrolled
          ? 'border border-[var(--color-line-warm)] bg-[var(--color-espresso)]/85 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md'
          : 'border border-transparent'
      }`}
    >
      <a href="#" className="flex items-center gap-2.5 text-[var(--color-cream)]">
        <Logo className="h-9 w-9" stroke="var(--color-cream)" accent="var(--color-ochre)" />
        <span className="font-display text-2xl font-medium tracking-tight">Sumaq</span>
      </a>

      <nav className="hidden gap-8 text-sm text-[var(--color-cream)]/80 md:flex">
        {links.map(([href, label]) => (
          <a key={href} href={href} className="cursor-pointer transition-colors duration-200 hover:text-[var(--color-ochre)]">
            {label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <a
          href="#contacto"
          className="relative flex h-9 cursor-pointer items-center gap-2 rounded-full border border-[var(--color-line-warm)] px-3.5 text-sm font-medium text-[var(--color-cream)] transition-colors duration-200 hover:border-[var(--color-ochre)] hover:text-[var(--color-ochre)]"
          aria-label={`Carrito, ${cartCount} piezas`}
        >
          <Icons.bag className="h-4 w-4" />
          <span className="hidden sm:inline">Carrito</span>
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-cochineal)] px-1 text-[11px] font-bold text-[var(--color-cream)]"
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </a>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Menú"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-line-warm)] text-[var(--color-cream)] md:hidden"
        >
          <span className="text-lg leading-none">{open ? '×' : '≡'}</span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 right-0 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-[var(--color-line-warm)] bg-[var(--color-espresso)]/95 p-3 backdrop-blur-md md:hidden"
          >
            {links.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-[var(--color-cream)] transition-colors hover:bg-[var(--color-espresso-soft)]"
              >
                {label}
              </a>
            ))}
            <a
              href="#coleccion"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-xl bg-[var(--color-ochre)] px-4 py-3 text-center font-semibold text-[var(--color-espresso)]"
            >
              Comprar
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

function RotatingWord() {
  const words = ['cocinar', 'compartir', 'durar']
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600)
    return () => clearInterval(id)
  }, [words.length])
  return (
    <span className="relative inline-block min-w-[4.5ch] align-bottom italic text-[var(--color-ochre)]">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: 22, opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -22, opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease }}
          className="absolute left-0 top-0"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
      <span className="invisible">{words[0]}</span>
    </span>
  )
}

function Hero({ start }: { start: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 60])
  const fadeOut = useTransform(scrollYProgress, [0, 0.9], [1, 0])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const glow = useMotionTemplate`radial-gradient(680px circle at ${mx}px ${my}px, rgba(224,163,65,0.14), transparent 70%)`

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(e.clientX - r.left)
        my.set(e.clientY - r.top)
      }}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--color-espresso)] pb-12 pt-24 text-[var(--color-cream)] md:pb-16 md:pt-24"
    >
      {/* Imagen de fondo a pantalla completa con Ken Burns */}
      <motion.div style={{ y: yBg, scale: scaleBg }} className="pointer-events-none absolute inset-0 z-0">
        <SafeImage
          src={IMG.market}
          alt="Puesto de artesanías de cerámica peruana"
          className="ken-burns h-full w-full"
          loading="eager"
        />
      </motion.div>

      {/* Capas de contraste para que el texto siempre se lea */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(100deg,var(--color-espresso)_8%,rgba(28,18,12,0.86)_42%,rgba(28,18,12,0.5)_72%,rgba(28,18,12,0.66)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(0deg,var(--color-espresso)_2%,transparent_30%,transparent_70%,rgba(28,18,12,0.7)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_42%,var(--color-espresso)_96%)]" />
      <span className="light-sweep absolute -inset-y-10 left-0 z-[1] w-1/3 bg-[linear-gradient(90deg,transparent,rgba(246,239,226,0.05),transparent)]" />

      <Steam className="z-[2]" />
      <motion.div style={{ background: glow }} className="pointer-events-none absolute inset-0 z-[3]" />

      <motion.div
        style={{ opacity: fadeOut, y: yContent }}
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 md:grid-cols-12 md:gap-8 md:px-8"
      >
        <div className="md:col-span-7 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={start ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--color-ochre)]"
          >
            <span className="h-px w-8 bg-[var(--color-ochre)]" />
            Cerámica viva del Perú
          </motion.div>

          <motion.div variants={stagger} initial="hidden" animate={start ? 'show' : 'hidden'}>
            <h1 className="font-display font-medium leading-[0.98] tracking-tight text-[clamp(2.5rem,6.5vw,5rem)] [text-shadow:0_2px_30px_rgba(0,0,0,0.5)]">
              <span className="block overflow-hidden">
                <motion.span variants={lineUp} className="block">Ollas y platos</motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span variants={lineUp} className="block">de barro para</motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span variants={lineUp} className="block">
                  <RotatingWord />
                </motion.span>
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={start ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--color-cream)]/80 md:text-base"
          >
            Cerámica peruana moldeada a mano y cocida a leña. El barro que guarda el sabor del seco, la
            pachamanca y el domingo en familia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={start ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <a
              href="#coleccion"
              className="cursor-pointer rounded-full bg-[var(--color-ochre)] px-7 py-3.5 text-sm font-semibold text-[var(--color-espresso)] transition-colors duration-200 hover:bg-[var(--color-ochre-soft)]"
            >
              Ver la colección
            </a>
            <a
              href="#taller"
              className="cursor-pointer text-sm text-[var(--color-cream)]/80 underline decoration-[var(--color-clay)] underline-offset-4 transition-colors duration-200 hover:text-[var(--color-ochre)]"
            >
              Conoce el taller
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={start ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="mt-8 flex items-center gap-5 text-sm text-[var(--color-cream)]/65 sm:gap-6"
          >
            <div>
              <span className="font-display text-2xl text-[var(--color-cream)]">+2.4k</span> hogares
            </div>
            <span className="h-7 w-px bg-[var(--color-line-warm)]" />
            <div>
              <span className="font-display text-2xl text-[var(--color-cream)]">12</span> alfareros
            </div>
            <span className="h-7 w-px bg-[var(--color-line-warm)]" />
            <div className="font-display text-2xl text-[var(--color-cream)]">★ 4.9</div>
          </motion.div>
        </div>

        {/* Tarjeta de pieza protagonista (solo escritorio para encajar en móvil) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotateY: 16 }}
          animate={start ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
          transition={{ delay: 0.5, duration: 1, ease }}
          className="group relative hidden justify-self-center md:col-span-5 md:block lg:col-span-6"
          style={{ perspective: 1000 }}
        >
          <Tilt max={10} className="rounded-[1.8rem]">
            <div className="aspect-[4/5] h-[clamp(320px,54vh,500px)] overflow-hidden rounded-[1.8rem] border border-[var(--color-line-warm)] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.85)]">
              <SafeImage src={IMG.blackPot} alt="Olla de barro negro peruana" className="h-full w-full" loading="eager" />
            </div>
          </Tilt>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-5 bottom-8 z-20 rounded-2xl bg-[var(--color-cream)] px-4 py-3 text-[var(--color-ink)] shadow-xl"
          >
            <p className="text-[11px] text-[var(--color-ink-muted)]">Pieza estrella</p>
            <p className="font-display text-xl leading-none">Olla Pachamanca</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-3 top-6 z-20 flex items-center gap-2 rounded-full bg-[var(--color-teal)] px-4 py-2 text-sm font-medium text-[var(--color-cream)] shadow-xl"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ochre-soft)]" />
            Cocido a leña
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={start ? { opacity: 1 } : {}}
        transition={{ delay: 1.3 }}
        className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-cream)]/50">Desliza</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.7, repeat: Infinity }}
          className="block h-6 w-px bg-[var(--color-ochre)]"
        />
      </motion.div>
    </section>
  )
}

function Marquee() {
  const items = ['Hecho a mano', 'Cerámica de Chulucanas', 'Barro negro', 'Envíos a todo el Perú', 'Pintado a mano']
  return (
    <div className="overflow-hidden border-y border-[var(--color-line)] bg-[var(--color-cream-warm)] py-4">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        className="flex w-max gap-12 whitespace-nowrap"
      >
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-12 font-display text-xl italic text-[var(--color-ink-soft)]">
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-clay)]" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

function Features() {
  const items = [
    { Icon: Icons.hand, title: 'Hecho a mano', text: 'Cada pieza moldeada y pintada por alfareros de Chulucanas.' },
    { Icon: Icons.truck, title: 'Envíos a todo el Perú', text: 'Embalaje reforzado, entrega en 48–72 h con seguimiento.' },
    { Icon: Icons.shield, title: 'Garantía de 2 años', text: 'Si una pieza llega rota, te la reponemos sin preguntas.' },
  ]
  return (
    <section className="bg-[var(--color-cream)] py-14 md:py-20">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-5 sm:grid-cols-3 md:gap-7 md:px-8"
      >
        {items.map(({ Icon, title, text }) => (
          <motion.div
            key={title}
            variants={fade}
            className="group flex gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-cream-warm)]/40 p-5 transition-colors duration-300 hover:bg-[var(--color-cream-warm)]"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-espresso)] text-[var(--color-ochre)] transition-transform duration-300 group-hover:-rotate-6">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-display text-xl text-[var(--color-ink)]">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">{text}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

function ProductCard({
  product,
  index,
  onAdd,
}: {
  product: (typeof PRODUCTS)[0]
  index: number
  onAdd: () => void
}) {
  const [added, setAdded] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    onAdd()
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article variants={fade} className="group h-full">
      <Tilt max={7} className="h-full rounded-2xl">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-cream)] shadow-[0_10px_36px_-16px_rgba(37,24,15,0.18)] transition-shadow duration-300 group-hover:shadow-[0_26px_60px_-20px_rgba(37,24,15,0.28)]">
          <div className="relative overflow-hidden">
            <div className="aspect-[4/5]">
              <SafeImage src={product.image} alt={product.name} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.05]" />
            </div>
            <span className="absolute left-3 top-3 rounded-full bg-[var(--color-espresso)]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--color-cream)] backdrop-blur-sm">
              {String(index + 1).padStart(2, '0')}
            </span>
            <button
              onClick={handleAdd}
              aria-label={`Añadir ${product.name} al carrito`}
              className="absolute bottom-3 right-3 flex h-11 cursor-pointer items-center gap-1.5 overflow-hidden rounded-full bg-[var(--color-espresso)] pl-3.5 pr-3.5 text-sm font-semibold text-[var(--color-cream)] shadow-lg transition-all duration-300 hover:bg-[var(--color-clay-deep)] md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
            >
              {added ? (
                <Icons.check className="h-4 w-4 text-[var(--color-ochre)]" />
              ) : (
                <Icons.plus className="h-4 w-4" />
              )}
              <span>{added ? 'Añadido' : 'Añadir'}</span>
            </button>
          </div>
          <div className="flex flex-1 items-start justify-between gap-3 p-5">
            <div>
              <h3 className="font-display text-2xl leading-tight text-[var(--color-ink)]">{product.name}</h3>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{product.desc}</p>
            </div>
            <p className="shrink-0 font-display text-xl text-[var(--color-clay-deep)]">{product.price}</p>
          </div>
        </div>
      </Tilt>
    </motion.article>
  )
}

function Collection({ onAdd }: { onAdd: () => void }) {
  return (
    <section id="coleccion" className="bg-[var(--color-cream)] py-20 md:py-28" style={{ perspective: 1200 }}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <motion.p variants={fade} className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-clay)]">
              La tienda
            </motion.p>
            <motion.h2 variants={fade} className="mt-2 font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] text-[var(--color-ink)]">
              Barro que llega listo
              <br className="hidden md:block" /> para tu cocina
            </motion.h2>
          </div>
          <motion.p variants={fade} className="max-w-sm text-sm leading-relaxed text-[var(--color-ink-soft)]">
            Cada pieza es única, numerada y firmada en la base. Pasa el cursor: giran como en la mano del alfarero.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          variants={stagger}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onAdd={onAdd} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Craft() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yA = useTransform(scrollYProgress, [0, 1], [40, -40])
  const yB = useTransform(scrollYProgress, [0, 1], [-30, 50])

  return (
    <section id="taller" ref={ref} className="relative overflow-hidden bg-[var(--color-espresso)] py-20 text-[var(--color-cream)] md:py-28">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[50vmin] w-[50vmin] rounded-full bg-[radial-gradient(circle,rgba(31,138,125,0.18),transparent_70%)] blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="order-2 md:order-1" style={{ perspective: 1000 }}>
          <div className="grid grid-cols-5 gap-3">
            <motion.div variants={fade} style={{ y: yA }} className="col-span-3">
              <Tilt max={8} className="rounded-2xl">
                <div className="overflow-hidden rounded-2xl border border-[var(--color-line-warm)]">
                  <SafeImage src={IMG.artisans} alt="Artesanos del taller" className="aspect-[3/4]" />
                </div>
              </Tilt>
            </motion.div>
            <motion.div variants={fade} style={{ y: yB }} className="col-span-2 flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl border border-[var(--color-line-warm)]">
                <SafeImage src={IMG.blackPot} alt="Olla de barro al fuego" className="aspect-square" />
              </div>
              <div className="overflow-hidden rounded-xl border border-[var(--color-line-warm)]">
                <SafeImage src={IMG.terracotta} alt="Ollas de barro terminadas" className="aspect-[3/4]" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="order-1 md:order-2">
          <motion.p variants={fade} className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-ochre)]">
            El taller
          </motion.p>
          <motion.h2 variants={fade} className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08]">
            Doce años con las manos en el barro
          </motion.h2>
          <motion.p variants={fade} className="mt-5 text-base leading-relaxed text-[var(--color-cream)]/70">
            En Chulucanas seguimos la técnica del paleteado y el ahumado con hojas de mango. No buscamos la
            perfección de máquina: queremos que cada olla tenga su huella, su color de humo, su carácter.
          </motion.p>
          <motion.div variants={fade} className="mt-9 flex flex-wrap gap-8 border-t border-[var(--color-line-warm)] pt-8">
            {[
              { to: 48, suffix: ' h', label: 'secado al sol' },
              { to: 950, suffix: '°', label: 'cocción a leña' },
              { to: 100, suffix: '%', label: 'peruano' },
            ].map((s) => (
              <div key={s.label}>
                <CountUp to={s.to} suffix={s.suffix} className="font-display text-4xl text-[var(--color-ochre)]" />
                <p className="mt-1 text-sm text-[var(--color-cream)]/60">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Lookbook() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['1%', '-64%'])
  const smoothX = useSpring(x, { stiffness: 80, damping: 26 })

  return (
    <section ref={wrapRef} className="relative h-[210vh] bg-[var(--color-cream-warm)]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-8 w-full max-w-6xl px-5 md:mb-10 md:px-8">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-clay)]">
            Del taller a la mesa
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-2 font-display text-[clamp(2rem,5.5vw,3.5rem)] text-[var(--color-ink)]">
            Historias de barro
          </motion.h2>
        </div>

        <motion.div style={{ x: smoothX }} className="flex w-max gap-5 px-5 md:gap-7 md:px-8">
          {LOOKBOOK.map((item, i) => (
            <figure key={item.caption} className="group w-[min(74vw,300px)] shrink-0 md:w-[360px]">
              <div className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-cream)] shadow-[0_18px_50px_-18px_rgba(37,24,15,0.2)]">
                <SafeImage src={item.src} alt={item.caption} className="aspect-[3/4] transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between">
                <span className="text-sm text-[var(--color-ink-soft)]">{item.caption}</span>
                <span className="font-display text-lg text-[var(--color-ink-muted)]">0{i + 1}</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Testimonial() {
  return (
    <section className="andes-strip border-y border-[var(--color-line-warm)] py-20 md:py-28">
      <div className="bg-[var(--color-espresso)]/0">
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mx-auto max-w-3xl rounded-3xl bg-[var(--color-espresso)] px-6 py-12 text-center shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] md:px-12"
        >
          <Logo className="mx-auto mb-6 h-10 w-10" stroke="var(--color-ochre)" accent="var(--color-clay)" />
          <p className="font-display text-[clamp(1.5rem,4vw,2.4rem)] leading-snug text-[var(--color-cream)]">
            «Cociné mi primer seco de cabrito en esta olla de barro. El sabor, simplemente, no es el mismo en una olla cualquiera.»
          </p>
          <footer className="mt-6 text-sm text-[var(--color-ochre-soft)]">— Rosa Quispe · Trujillo</footer>
        </motion.blockquote>
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <section id="contacto" className="bg-[var(--color-cream)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="overflow-hidden rounded-3xl border border-[var(--color-line)] bg-[var(--color-espresso)] text-[var(--color-cream)] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
          <div className="grid md:grid-cols-2">
            <div className="relative hidden min-h-[320px] overflow-hidden md:block">
              <SafeImage src={IMG.market} alt="Puesto de artesanías peruanas" className="ken-burns absolute inset-0 h-full" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--color-espresso)]" />
            </div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <motion.p variants={fade} className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-ochre)]">
                Carta del taller
              </motion.p>
              <motion.h2 variants={fade} className="mt-2 font-display text-3xl leading-tight md:text-4xl">
                Te avisamos cuando abramos el horno
              </motion.h2>
              <motion.p variants={fade} className="mt-4 text-sm leading-relaxed text-[var(--color-cream)]/70">
                Una vez al mes: piezas nuevas, recetas en barro y fotos del proceso. Sin spam, palabra de alfarero.
              </motion.p>
              <motion.form
                variants={fade}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (email.trim()) setSent(true)
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu correo"
                  className="flex-1 rounded-xl border border-[var(--color-line-warm)] bg-[var(--color-espresso-soft)] px-4 py-3.5 text-sm text-[var(--color-cream)] outline-none transition-colors duration-200 placeholder:text-[var(--color-cream)]/40 focus:border-[var(--color-ochre)]"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-[var(--color-ochre)] px-6 py-3.5 text-sm font-semibold text-[var(--color-espresso)] transition-colors duration-200 hover:bg-[var(--color-ochre-soft)]"
                >
                  {sent ? '¡Gracias!' : 'Apuntarme'}
                </button>
              </motion.form>
            </motion.div>
          </div>
        </div>

        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-line)] pt-8 text-sm text-[var(--color-ink-muted)] md:flex-row">
          <div className="flex items-center gap-2 text-[var(--color-ink-soft)]">
            <Logo className="h-7 w-7" stroke="var(--color-clay)" accent="var(--color-ochre)" />
            <span className="font-display text-lg text-[var(--color-ink)]">Sumaq</span>
          </div>
          <p>© 2026 · Jr. Los Alfareros 120, Chulucanas — Piura</p>
          <div className="flex gap-6">
            <a href="#" className="cursor-pointer transition-colors duration-200 hover:text-[var(--color-clay)]">Instagram</a>
            <a href="#" className="cursor-pointer transition-colors duration-200 hover:text-[var(--color-clay)]">WhatsApp</a>
          </div>
        </footer>
      </div>
    </section>
  )
}

function CartToast({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          className="fixed bottom-5 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-3 rounded-full border border-[var(--color-line-warm)] bg-[var(--color-espresso)] py-2.5 pl-3 pr-5 text-sm text-[var(--color-cream)] shadow-[0_18px_50px_-16px_rgba(0,0,0,0.6)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-teal)] text-[var(--color-cream)]">
            <Icons.check className="h-4 w-4" />
          </span>
          Añadido al carrito
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function LandingPage() {
  const [introDone, setIntroDone] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [toast, setToast] = useState(false)
  const toastTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [introDone])

  const handleAdd = () => {
    setCartCount((c) => c + 1)
    setToast(true)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(false), 1800)
  }

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      <Nav cartCount={cartCount} />
      <main>
        <Hero start={introDone} />
        <AndesStrip />
        <Marquee />
        <Features />
        <Collection onAdd={handleAdd} />
        <Craft />
        <Lookbook />
        <Testimonial />
        <Newsletter />
      </main>
      <CartToast show={toast} />
    </>
  )
}
