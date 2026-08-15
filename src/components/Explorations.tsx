import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// 6 explorations — organic, experimental visuals
const EXPLORATIONS = [
  { id: 1, src: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1200&q=80', alt: 'Nebula swirl', title: 'Nebula Swirl', artist: 'Generative Study', medium: 'Digital', year: '2026' },
  { id: 2, src: 'https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=1200&q=80', alt: 'Blue flame', title: 'Blue Flame', artist: 'Motion Study', medium: '3D Render', year: '2026' },
  { id: 3, src: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b4d?w=1200&q=80', alt: 'Cell cluster', title: 'Cell Cluster', artist: 'Visual Experiment', medium: 'Digital', year: '2026' },
  { id: 4, src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80', alt: 'Circuit board', title: 'Circuit Board', artist: 'Tech Texture', medium: 'Photography', year: '2026' },
  { id: 5, src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&q=80', alt: 'Liquid abstract', title: 'Liquid Abstract', artist: 'Fluid Study', medium: '3D Render', year: '2026' },
  { id: 6, src: 'https://images.unsplash.com/photo-1581822261290-991b38693d1b?w=1200&q=80', alt: 'Glass marbles', title: 'Glass Marbles', artist: 'Material Study', medium: 'Photography', year: '2026' },
]

const LEFT_ITEMS = EXPLORATIONS.filter((_, i) => i % 2 === 0)
const RIGHT_ITEMS = EXPLORATIONS.filter((_, i) => i % 2 === 1)

interface LightboxProps {
  item: typeof EXPLORATIONS[0] | null
  onClose: () => void
}

function Lightbox({ item, onClose }: LightboxProps) {
  useEffect(() => {
    if (!item) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-surface border border-stroke flex items-center justify-center text-text-primary hover:bg-bg transition-colors"
              aria-label="Close lightbox"
            >
              <X size={18} strokeWidth={2} />
            </button>
            <img
              src={item.src}
              alt={item.alt}
              className="w-full max-h-[70vh] object-contain rounded-2xl"
            />
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-text-primary">
              <div>
                <h3 className="text-xl font-medium">{item.title}</h3>
                <p className="text-sm text-muted">{item.artist}</p>
              </div>
              <p className="text-sm text-muted">
                {item.medium} · {item.year}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Explorations() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)
  const [lightboxItem, setLightboxItem] = useState<typeof EXPLORATIONS[0] | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const leftCol = leftColRef.current
    const rightCol = rightColRef.current
    if (!section || !content || !leftCol || !rightCol) return

    const mobile = window.matchMedia('(max-width: 768px)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setIsMobile(mobile)

    if (mobile || reducedMotion) return

    const triggers: ScrollTrigger[] = []

    const pinTrigger = ScrollTrigger.create({
      trigger: content,
      start: 'top top',
      end: 'bottom bottom',
      pin: true,
      pinSpacing: false,
    })
    triggers.push(pinTrigger)

    const leftTween = gsap.to(leftCol, {
      yPercent: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
    if (leftTween.scrollTrigger) triggers.push(leftTween.scrollTrigger)

    const rightTween = gsap.to(rightCol, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
    if (rightTween.scrollTrigger) triggers.push(rightTween.scrollTrigger)

    return () => {
      triggers.forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      id="explorations"
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg overflow-hidden"
    >
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />

      {/* Sticky center title layer (matches reference) */}
      <div
        ref={contentRef}
        className="h-screen w-full flex items-center justify-center z-10 pointer-events-none"
      >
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
              data-cursor
              data-cursor-text="OPEN"
              className="mt-8 inline-flex items-center gap-2.5 text-sm text-text-primary rounded-full px-5 py-2.5 border border-stroke gradient-border-hover transition-colors hover:bg-stroke/30"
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

      {/* Parallax columns (z-20, absolute overlay) — desktop only */}
      <div className="hidden md:block absolute inset-0 z-20 pointer-events-none">
        <div className="relative w-full h-full max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-2 gap-6 md:gap-16 lg:gap-40 h-full py-[20vh]">
            {/* Left column */}
            <div
              ref={leftColRef}
              className="flex flex-col gap-8 md:gap-12 justify-start items-end pt-[10vh]"
            >
              {LEFT_ITEMS.map((item, i) => (
                <button
                  key={item.id}
                  data-cursor
                  data-cursor-text="VIEW"
                  onClick={() => setLightboxItem(item)}
                  className="pointer-events-auto w-full max-w-[200px] md:max-w-[280px] lg:max-w-[320px] aspect-square overflow-hidden rounded-2xl border border-stroke bg-surface shadow-2xl shadow-black/40 transition-transform duration-500 hover:scale-105"
                  style={{ transform: `rotate(-3deg)`, marginTop: i > 0 ? '2rem' : 0 }}
                  aria-label={`Open ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>

            {/* Right column */}
            <div
              ref={rightColRef}
              className="flex flex-col gap-8 md:gap-12 justify-start items-start pt-[25vh]"
            >
              {RIGHT_ITEMS.map((item, i) => (
                <button
                  key={item.id}
                  data-cursor
                  data-cursor-text="VIEW"
                  onClick={() => setLightboxItem(item)}
                  className="pointer-events-auto w-full max-w-[200px] md:max-w-[280px] lg:max-w-[320px] aspect-square overflow-hidden rounded-2xl border border-stroke bg-surface shadow-2xl shadow-black/40 transition-transform duration-500 hover:scale-105"
                  style={{ transform: `rotate(3deg)`, marginTop: i > 0 ? '2rem' : 0 }}
                  aria-label={`Open ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile fallback: static gallery */}
      <div className="md:hidden absolute inset-0 z-20 pointer-events-none">
        <div className="relative w-full h-full max-w-[1400px] mx-auto px-6 py-[10vh]">
          <div className="grid grid-cols-2 gap-4">
            {EXPLORATIONS.map((item) => (
              <button
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="pointer-events-auto w-full aspect-square overflow-hidden rounded-2xl border border-stroke bg-surface"
                aria-label={`Open ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
