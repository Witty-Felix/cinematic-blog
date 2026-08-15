import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

const STATS = [
  { value: 20, suffix: '+', label: 'Years of\nExperience' },
  { value: 95, suffix: '+', label: 'Projects\nCompleted' },
  { value: 200, suffix: '%', label: 'Client\nSatisfaction' },
] as const

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true
            const duration = 1500
            const start = performance.now()
            const tick = (now: number) => {
              const elapsed = now - start
              const progress = Math.min(elapsed / duration, 1)
              // ease-out-cubic
              const eased = 1 - Math.pow(1 - progress, 3)
              setCount(Math.round(eased * target))
              if (progress < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          }
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="font-display italic text-text-primary tabular-nums">
      {count}
      <span className="accent-gradient-text">{suffix}</span>
    </span>
  )
}

export function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col gap-4 border-t border-stroke pt-8"
            >
              <span className="text-6xl md:text-7xl lg:text-[112px] leading-none">
                <Counter target={stat.value} suffix={stat.suffix} />
              </span>
              <p className="text-sm md:text-base text-muted whitespace-pre-line leading-snug">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}