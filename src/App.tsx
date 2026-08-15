import { MainframeHero } from './components/MainframeHero'
import { FeaturedWork } from './components/FeaturedWork'
import { Journal } from './components/Journal'
import { Explorations } from './components/Explorations'
import { Stats } from './components/Stats'
import { Footer } from './components/Footer'
import { FloatingNav } from './components/FloatingNav'
import { CustomCursor } from './components/CustomCursor'

function App() {
  return (
    <div id="top" className="bg-bg text-text-primary font-body overflow-x-hidden cursor-none">
      {/* Custom cursor — desktop only */}
      <CustomCursor />

      {/* Floating capsule nav — visible across all sections after Hero */}
      <FloatingNav />

      {/* Section 1 (preserved): Mainframe interactive contact page */}
      <MainframeHero />

      {/* Section 3: Bento grid — Featured Projects */}
      <FeaturedWork />

      {/* Section 4: Horizontal pill list — Recent thoughts */}
      <Journal />

      {/* Section 5: Pinned parallax gallery — Visual playground */}
      <Explorations />

      {/* Section 6: Stats */}
      <Stats />

      {/* Section 7: HLS video + marquee + email CTA + socials */}
      <Footer />
    </div>
  )
}

export default App