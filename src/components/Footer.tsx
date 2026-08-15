export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#141414] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* 品牌 */}
          <div>
            <div className="flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 256 256"
                fill="currentColor"
                className="text-white"
              >
                <path d="M 128 128 C 128 198.692 70.692 256 0 256 C 0 185.308 57.308 128 128 128 Z M 128 128 C 198.692 128 256 185.308 256 256 C 185.308 256 128 198.692 128 128 Z M 0 0 C 70.692 0 128 57.308 128 128 C 57.308 128 0 70.692 0 0 Z M 256 0 C 256 70.692 198.692 128 128 128 C 128 57.308 185.308 0 256 0 Z" />
              </svg>
              <span className="text-lg font-semibold text-white">blog</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-white/40">
              用代码记录思考，用设计定义体验。
            </p>
          </div>

          {/* 链接列 */}
          <div>
            <h4 className="text-sm font-semibold text-white">内容</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#blog" className="text-sm text-white/70 transition-colors hover:text-white">所有文章</a></li>
              <li><a href="#about" className="text-sm text-white/70 transition-colors hover:text-white">关于我</a></li>
              <li><a href="#subscribe" className="text-sm text-white/70 transition-colors hover:text-white">订阅</a></li>
            </ul>
          </div>

          {/* 社交 */}
          <div>
            <h4 className="text-sm font-semibold text-white">社交</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-white/70 transition-colors hover:text-white">GitHub</a></li>
              <li><a href="#" className="text-sm text-white/70 transition-colors hover:text-white">Twitter</a></li>
              <li><a href="#" className="text-sm text-white/70 transition-colors hover:text-white">Email</a></li>
            </ul>
          </div>

          {/* RSS */}
          <div>
            <h4 className="text-sm font-semibold text-white">订阅</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-white/70 transition-colors hover:text-white">RSS</a></li>
              <li><a href="#" className="text-sm text-white/70 transition-colors hover:text-white">Sitemap</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-8">
          <p className="text-xs text-white/40">
            © 2026 榛佑. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
