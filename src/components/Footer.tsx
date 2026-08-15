import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { Mail } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SOCIAL = [
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Dribbble', href: '#' },
  { label: 'GitHub', href: '#' },
]

// HLS source for the cosmic background video (with graceful fallback to gradient)
const HLS_SOURCE =
  'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8'

function HlsBackground({ flipped = false }: { flipped?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls: import('hls.js').default | null = null
    let cancelled = false

    async function setup() {
      // Prefer native HLS (Safari, iOS)
      if (video!.canPlayType('application/vnd.apple.mpegurl')) {
        video!.src = HLS_SOURCE
        try {
          await video!.play()
        } catch {/* fallback to gradient */}
        return
      }
      // hls.js for Chrome/Firefox/Edge
      try {
        const { default: Hls } = await import('hls.js')
        if (cancelled) return
        if (Hls.isSupported()) {
          hls = new Hls({ enableWorker: true })
          hls.loadSource(HLS_SOURCE)
          hls.attachMedia(video!)
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            video!.play().catch(() => {/* autoplay blocked; fallback still shows */})
          })
        }
      } catch {
        // fallback to gradient
      }
    }

    setup()
    return () => {
      cancelled = true
      if (hls) hls.destroy()
    }
  }, [])

  return (
    <>
      {/* Gradient fallback (always present) */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, #1a3a5c 0%, #0f2440 40%, #0a0a0a 80%)',
        }}
      />
      <video
        ref={videoRef}
        muted
        playsInline
        loop
        autoPlay
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          flipped ? 'scale-y-[-1]' : ''
        } opacity-60`}
      />
    </>
  )
}

function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 40,
      ease: 'none',
      repeat: -1,
    })

    return () => {
      tween.kill()
    }
  }, [])

  const items = Array.from({ length: 10 }).map((_, i) => (
    <span
      key={i}
      className="font-display italic text-5xl md:text-7xl lg:text-8xl text-text-primary/90 tracking-tight shrink-0 pr-12"
    >
      BUILDING THE FUTURE
      <span className="text-stroke mx-8">•</span>
    </span>
  ))

  return (
    <div className="overflow-hidden">
      <div ref={trackRef} className="flex whitespace-nowrap w-max">
        {items}
        {items}
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer id="contact" className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden">
      {/* Background video with heavy overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <HlsBackground flipped />
        <div aria-hidden className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Marquee */}
        <div className="mb-16 md:mb-24 -mx-6 md:-mx-10 lg:-mx-16">
          <Marquee />
        </div>

        {/* Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col items-center text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display italic tracking-tight text-text-primary mb-8">
            Have an idea? Let&apos;s <span className="font-display italic">talk</span>.
          </h2>
          <a
            href="mailto:hello@zhengyou.studio"
            data-cursor
            data-cursor-text="SEND"
            className="group relative inline-flex items-center gap-3 text-lg md:text-xl text-text-primary rounded-full px-8 py-4 gradient-border-hover transition-colors hover:bg-stroke/30"
          >
            <span className="absolute inset-0 rounded-full bg-surface backdrop-blur-md" />
            <span className="relative inline-flex items-center gap-3">
              <Mail size={18} strokeWidth={2} />
              hello@zhengyou.studio
            </span>
          </a>
        </motion.div>

        {/* Footer bar */}
        <div className="border-t border-stroke/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: socials + availability */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <div className="flex items-center gap-2">
              <span className="relative inline-flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-dot" />
                <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-ping" />
              </span>
              <span className="text-xs text-muted">Available for projects</span>
            </div>

            <nav className="flex items-center gap-4">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  data-cursor
                  data-cursor-text="OPEN"
                  className="text-xs text-muted hover:text-text-primary transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: copyright */}
          <p className="text-xs text-muted">© 2026 榛佑. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
