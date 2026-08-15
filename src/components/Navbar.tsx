import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const navLinks = ['首页', '文章', '关于']

  const scrollToSection = (id: string) => {
    setMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* 桌面导航 */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0A0A0A]/80 backdrop-blur-lg' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 256 256"
              fill="currentColor"
              className="text-[#010101] lg:text-white"
            >
              <path d="M 128 128 C 128 198.692 70.692 256 0 256 C 0 185.308 57.308 128 128 128 Z M 128 128 C 198.692 128 256 185.308 256 256 C 185.308 256 128 198.692 128 128 Z M 0 0 C 70.692 0 128 57.308 128 128 C 57.308 128 0 70.692 0 0 Z M 256 0 C 256 70.692 198.692 128 128 128 C 128 57.308 185.308 0 256 0 Z" />
            </svg>
            <span className="text-lg font-semibold text-[#010101] lg:text-white">blog</span>
          </div>

          {/* 桌面导航组 */}
          <div className="hidden md:flex items-center gap-3">
            {/* 玻璃胶囊导航 */}
            <div className="flex items-center gap-1 rounded-full bg-white/10 px-1.5 py-1.5 backdrop-blur-lg">
              {navLinks.map((link, i) => (
                <button
                  key={link}
                  onClick={() => scrollToSection(['hero', 'blog', 'about'][i])}
                  className="rounded-full px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link}
                </button>
              ))}
            </div>

            {/* CTA 按钮 */}
            <button
              onClick={() => scrollToSection('subscribe')}
              className="cta-gradient self-stretch rounded-full px-5 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Get started
            </button>
          </div>

          {/* 移动端汉堡按钮 */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-lg md:hidden z-50"
            aria-label="Toggle menu"
          >
            <Menu
              className={`h-5 w-5 text-[#010101] lg:text-white transition-all duration-300 ${
                menuOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
            />
            <X
              className={`absolute h-5 w-5 text-[#010101] lg:text-white transition-all duration-300 ${
                menuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
              }`}
            />
          </button>
        </div>
      </nav>

      {/* 移动端遮罩 */}
      <div
        className={`fixed inset-0 z-40 bg-black/80 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* 移动端抽屉 */}
      <div
        className={`fixed right-0 top-0 z-40 h-full w-72 bg-black/90 backdrop-blur-xl transition-transform duration-500 ease-drawer md:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* 链接列表 */}
          <div className="flex flex-col gap-2 px-6 pt-24">
            {navLinks.map((link, i) => (
              <button
                key={link}
                onClick={() => scrollToSection(['hero', 'blog', 'about'][i])}
                className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white"
                style={{
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'translateX(0)' : 'translateX(24px)',
                  transition: `opacity 0.3s ease, transform 0.3s ease`,
                  transitionDelay: menuOpen ? `${(i + 1) * 60}ms` : '0ms',
                }}
              >
                {link}
                {i === 2 && <ChevronDown className="h-4 w-4" />}
              </button>
            ))}
          </div>

          {/* 底部 CTA */}
          <div className="mt-auto px-6 pb-10">
            <button
              onClick={() => scrollToSection('subscribe')}
              className="cta-gradient w-full rounded-full px-6 py-3 text-sm font-medium text-white"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
                transitionDelay: menuOpen ? '300ms' : '0ms',
              }}
            >
              Get started
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
