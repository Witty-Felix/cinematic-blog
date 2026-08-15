import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Check, ArrowRight } from 'lucide-react'
import { useTypewriter } from '../hooks/useTypewriter'
import { BackgroundVideo } from './BackgroundVideo'
import { MainframeNav } from './MainframeNav'

const SERVICE_OPTIONS = ['Brand', 'Digital', 'Campaign', 'Other'] as const

export function MainframeHero() {
  const { displayed, done } = useTypewriter("we'd love to\nhear from you!", 38, 600)
  const [services, setServices] = useState<string[]>([])

  const toggleService = (option: string) => {
    setServices((prev) =>
      prev.includes(option)
        ? prev.filter((s) => s !== option)
        : [...prev, option]
    )
  }

  return (
    <div className="relative bg-white text-neutral-900 font-sans selection:bg-[#EAECE9] selection:text-[#1C2E1E] antialiased overflow-x-hidden flex flex-col lg:block lg:min-h-screen">
      {/* Background video */}
      <div className="order-last lg:order-none relative lg:absolute lg:inset-0 lg:z-0 overflow-hidden pointer-events-none w-full aspect-square md:aspect-video lg:aspect-auto lg:h-full bg-neutral-50 lg:bg-transparent">
        <BackgroundVideo />
      </div>

      {/* Navbar */}
      <MainframeNav />

      {/* Content layer */}
      <div className="relative z-10 flex flex-col order-first lg:order-none w-full bg-white lg:bg-transparent pb-8 lg:pb-0 lg:min-h-screen">
        <main id="spade-hero" className="w-full max-w-7xl mx-auto px-6 py-12 flex-1 flex flex-col justify-center">
          {/* Typewriter headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-[76px] font-normal tracking-tight text-black leading-[1.08] mb-8 select-none w-full whitespace-pre-wrap">
              {displayed}
              {!done && (
                <span className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-blink" />
              )}
            </h1>
          </motion.div>

          {/* Secondary description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-lg md:text-xl text-[#5A635A] leading-relaxed font-normal mb-14 max-w-2xl">
              Whether you have questions, feedback, <br />
              drop us a message and we'll get back to you as soon as possible.
            </p>
          </motion.div>

          {/* Service pills section */}
          <div>
            <h2 className="text-2xl font-medium tracking-tight mb-2 text-black">
              What sort of service?
            </h2>
            <p className="opacity-85 text-[#738273] mb-8">Select all that apply</p>

            <div className="flex flex-wrap gap-2">
              {SERVICE_OPTIONS.map((option) => {
                const isActive = services.includes(option)
                return (
                  <motion.button
                    key={option}
                    type="button"
                    onClick={() => toggleService(option)}
                    whileTap={{ scale: 0.97 }}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                      isActive
                        ? 'bg-[#1C2E1E] text-white shadow-md shadow-emerald-950/5'
                        : 'bg-white text-[#1C2E1E] border border-[#F1F3F1] hover:bg-[#F1F3F1]/55'
                    }`}
                  >
                    <AnimatePresence>
                      {isActive && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          className="inline-flex"
                        >
                          <Check size={14} strokeWidth={2.5} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {option}
                  </motion.button>
                )
              })}
            </div>

            {/* Feedback status banner */}
            <div className="mt-4">
              <AnimatePresence mode="wait">
                {services.length === 0 ? (
                  <motion.p
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="italic text-xs text-[#5A635A]"
                  >
                    Please click to select services above.
                  </motion.p>
                ) : (
                  <motion.div
                    key="banner"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="bg-[#FAFBF9] border border-[#F1F3F1] rounded-2xl px-5 py-4 flex flex-row justify-between items-center gap-4 overflow-hidden"
                  >
                    <span className="text-sm text-[#1C2E1E] font-medium">
                      Ready to inquire about: <span className="font-normal text-[#5A635A]">{services.join(', ')}</span>
                    </span>
                    <button
                      type="button"
                      className="text-[#4D6D47] uppercase text-xs font-medium tracking-wider flex items-center gap-1.5 whitespace-nowrap hover:opacity-70 transition-opacity"
                    >
                      Let's Go
                      <ArrowRight size={12} strokeWidth={2.5} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
