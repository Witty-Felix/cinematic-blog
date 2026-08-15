import { motion } from 'motion/react'
import { ArrowUpRight, ArrowUpLeft } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'

// Journal uses posts 4-7 (preserves content; mixes tutorials with new thoughts)
const JOURNAL = blogPosts.slice(4, 8)

function formatDate(iso: string) {
  // Convert "2026.02.13" to "Feb 13, 2026"
  const [y, m, d] = iso.split('.')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${months[parseInt(m, 10) - 1]} ${parseInt(d, 10)}, ${y}`
}

export function Journal() {
  return (
    <section id="journal" className="relative bg-bg py-16 md:py-24">
      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header (matches reference screenshot: eyebrow + italic title + subtitle + view-all button) */}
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
                Journal
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[64px] font-normal leading-[1.05] tracking-tight text-text-primary">
              Recent <span className="font-display italic">thoughts</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-muted max-w-xl">
              A collection of shared insights and digital field notes.
            </p>
          </div>

          <a
            href="#"
            data-cursor
            data-cursor-text="VIEW"
            className="inline-flex items-center gap-2 text-sm text-text-primary rounded-full border border-stroke px-5 py-2.5 gradient-border-hover transition-colors hover:bg-stroke/30 self-start md:self-auto"
          >
            View all
            <ArrowUpRight size={14} strokeWidth={2} />
          </a>
        </motion.div>

        {/* Entries (matches reference: horizontal pills with circular thumbnail + title + read time + date + circular arrow) */}
        <div className="space-y-4">
          {JOURNAL.map((entry, i) => (
            <motion.a
              key={entry.slug}
              href="#"
              data-cursor
              data-cursor-text="READ"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
              className="group flex items-center gap-4 md:gap-6 p-3 md:p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors duration-300"
            >
              {/* Circular thumbnail */}
              <div className="relative w-14 h-14 md:w-16 md:h-16 shrink-0 overflow-hidden rounded-full border border-stroke/50">
                <img
                  src={entry.cover}
                  alt={entry.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Title */}
              <h3 className="flex-1 min-w-0 text-base md:text-lg font-medium text-text-primary truncate">
                {entry.title}
              </h3>

              {/* Meta: read time + date (hidden on small screens) */}
              <div className="hidden md:flex items-center gap-6 text-xs text-muted shrink-0">
                <span>{entry.readTime} min read</span>
                <span className="w-1 h-1 rounded-full bg-muted/50" />
                <span>{formatDate(entry.date)}</span>
              </div>

              {/* Circular arrow button */}
              <span className="relative w-10 h-10 md:w-11 md:h-11 shrink-0 inline-flex items-center justify-center rounded-full bg-surface border border-stroke group-hover:bg-bg group-hover:border-accent/50 transition-all duration-300 overflow-hidden">
                <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 accent-gradient transition-opacity duration-300" />
                <ArrowUpLeft
                  size={16}
                  strokeWidth={2}
                  className="relative z-10 text-muted group-hover:text-text-primary transition-all duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5 group-hover:rotate-[-30deg]"
                />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
