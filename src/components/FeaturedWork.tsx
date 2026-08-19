import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'

// Bento grid uses the first 4 posts (preserves existing content & covers)
const FEATURED = blogPosts.slice(0, 4)

const SIZE_CLASSES = [
  'col-span-1 md:col-span-7 aspect-[16/10]',
  'col-span-1 md:col-span-5 aspect-[4/3]',
  'col-span-1 md:col-span-5 aspect-[4/5]',
  'col-span-1 md:col-span-7 aspect-[16/9]',
] as const

export function FeaturedWork() {
  return (
    <section id="work" className="relative bg-bg py-12 md:py-16 overflow-hidden">
      {/* Decorative cosmic swirl background (matches reference screenshot) */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div
          className="w-[140vw] h-[140vw] max-w-[1600px] max-h-[1600px] rounded-full opacity-50"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 0%, transparent 30%, #1a3a5c 35%, #0f2440 50%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="absolute w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full opacity-40"
          style={{
            background:
              'conic-gradient(from 0deg at 50% 50%, #89AACC 0%, #4E85BF 25%, #1a3a5c 50%, #89AACC 75%, #4E85BF 100%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14"
        >
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Selected Work
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[64px] font-display italic leading-[1.05] tracking-tight text-text-primary">
              Featured <span className="font-display italic">projects</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-muted max-w-xl">
              A selection of projects I&apos;ve worked on, from concept to launch.
            </p>
          </div>

          <a
            href="#journal"
            data-cursor
            data-cursor-text="VIEW"
            className="hidden md:inline-flex items-center gap-2 text-sm text-text-primary rounded-full border border-stroke px-5 py-2.5 gradient-border-hover transition-colors hover:bg-stroke/30"
          >
            View all work
            <ArrowUpRight size={14} strokeWidth={2} />
          </a>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {FEATURED.map((post, i) => (
            <motion.a
              key={post.slug}
              href="#"
              data-cursor
              data-cursor-text="VIEW"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface ${SIZE_CLASSES[i]}`}
            >
              {/* Background image */}
              <img
                src={post.cover}
                alt={post.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              {/* Halftone dot grid overlay (matches reference) */}
              <div
                aria-hidden
                className="absolute inset-0 dot-grid-overlay pointer-events-none"
              />

              {/* Bottom gradient for readability */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
              />

              {/* Persistent title + category (bottom-left) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/70 mb-2 inline-block">
                  {post.category}
                </span>
                <h3 className="text-xl md:text-2xl font-medium text-white tracking-tight">
                  {post.title}
                </h3>
              </div>

              {/* Hover overlay (matte bg + blur) */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-opacity duration-500 z-20 flex items-center justify-center">
                <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white text-bg text-sm font-medium gradient-border-hover transition-transform scale-95 group-hover:scale-100">
                  <span>
                    View — <span className="font-display italic">{post.title}</span>
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
