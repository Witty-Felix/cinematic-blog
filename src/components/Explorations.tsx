import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

// 6 explorations — placeholder cover images matching reference (organic, experimental)
const EXPLORATIONS = [
  { id: 1, src: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=600&q=80', alt: 'Nebula swirl', rotate: -6, startY: 12, distance: 120 },
  { id: 2, src: 'https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=600&q=80', alt: 'Blue flame', rotate: 4, startY: 60, distance: 180 },
  { id: 3, src: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b4d?w=600&q=80', alt: 'Cell cluster', rotate: -3, startY: 80, distance: -160 },
  { id: 4, src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80', alt: 'Circuit board', rotate: 5, startY: 30, distance: 140 },
  { id: 5, src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&q=80', alt: 'Liquid abstract', rotate: -4, startY: 70, distance: -120 },
  { id: 6, src: 'https://images.unsplash.com/photo-1581822261290-991b38693d1b?w=600&q=80', alt: 'Glass marbles', rotate: 3, startY: 50, distance: 200 },
]

function ParallaxCard({
  src,
  alt,
  rotate,
  startY,
  distance,
  side,
  index,
}: {
  src: string
  alt: string
  rotate: number
  startY: number
  distance: number
  side: 'left' | 'right'
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, distance])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6])

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className={`absolute w-[200px] md:w-[280px] aspect-square overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-2xl shadow-black/40 cursor-pointer transition-transform hover:scale-105 ${
        side === 'left' ? 'left-[5%] md:left-[10%]' : 'right-[5%] md:right-[10%]'
      }`}
      initial={{ rotate, top: `${startY}%` }}
      whileInView={{ rotate: rotate, opacity: 1 }}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </motion.div>
  )
}

export function Explorations() {
  return (
    <section id="explorations" className="relative min-h-[200vh] bg-bg overflow-hidden">
      {/* Sticky center title layer (matches reference) */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center z-10 pointer-events-none">
        <div className="text-center max-w-2xl px-6 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Explorations
              </span>
              <span className="w-8 h-px bg-stroke" />
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-[80px] font-normal leading-[1.05] tracking-tight text-text-primary">
              Visual <span className="font-display italic">playground</span>
            </h2>
            <p className="mt-6 text-base md:text-lg text-muted">
              A playground for creative experiments, motion studies, and visual explorations.
            </p>

            <a
              href="#"
              className="mt-8 inline-flex items-center gap-2.5 text-sm text-text-primary rounded-full px-5 py-2.5 gradient-border-hover transition-colors hover:bg-stroke/30"
            >
              <span className="w-5 h-5 rounded-full bg-pink-500/90 flex items-center justify-center text-white text-[10px] font-bold">
                D
              </span>
              View on Dribbble
              <ArrowUpRight size={14} strokeWidth={2} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Parallax layer (z-20, absolutely positioned cards) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="relative w-full h-full max-w-[1400px] mx-auto">
          {EXPLORATIONS.map((item, i) => (
            <ParallaxCard
              key={item.id}
              src={item.src}
              alt={item.alt}
              rotate={item.rotate}
              startY={item.startY}
              distance={item.distance}
              side={i % 2 === 0 ? 'left' : 'right'}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}