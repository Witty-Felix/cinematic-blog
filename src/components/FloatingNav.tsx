import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Work', href: '#work' },
  { label: 'Resume', href: '#stats' },
] as const

export function FloatingNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-2 transition-shadow ${
          scrolled ? 'shadow-md shadow-black/20' : ''
        }`}
      >
        {/* Logo ring with "JA" / 首字母 */}
        <a
          href="#top"
          data-cursor
          data-cursor-text="HOME"
          className="relative w-9 h-9 rounded-full p-[2px] overflow-hidden group hover:scale-110 transition-transform"
          aria-label="Home"
        >
          <span className="absolute inset-0 rounded-full accent-gradient" />
          <span className="absolute inset-[2px] rounded-full bg-bg flex items-center justify-center font-display italic text-[13px] text-text-primary">
            榛
          </span>
        </a>

        {/* Divider */}
        <span className="hidden md:inline-block w-px h-5 bg-stroke mx-1" />

        {/* Nav links */}
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            data-cursor
            data-cursor-text={link.label.toUpperCase()}
            className="text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-muted hover:text-text-primary hover:bg-stroke/50 transition-colors"
          >
            {link.label}
          </a>
        ))}

        {/* Divider */}
        <span className="hidden md:inline-block w-px h-5 bg-stroke mx-1" />

        {/* Say hi button with gradient border on hover */}
        <a
          href="#contact"
          data-cursor
          data-cursor-text="SEND"
          className="relative inline-flex items-center gap-1 text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-muted hover:text-text-primary transition-colors group gradient-border-hover"
        >
          <span className="absolute inset-0 rounded-full bg-surface backdrop-blur-md" />
          <span className="relative inline-flex items-center gap-1">
            Say hi
            <ArrowUpRight size={12} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </a>
      </motion.nav>
    </div>
  )
}