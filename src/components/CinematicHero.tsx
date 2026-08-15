import { ChevronDown } from 'lucide-react'
import { useHeroReveal } from '../hooks/useScrollVideo'

const HERO_IMAGE = '/hero-bg.jpg'

export function CinematicHero() {
  const { videoRef, containerRef, overlayRef, titleRef, scrollHintRef, bgRef } = useHeroReveal({
    imageUrl: HERO_IMAGE,
  })

  return (
    <section ref={containerRef} id="hero" className="relative h-[300vh]">
      {/* 固定背景层 */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* 背景图容器 —— 随滚动缩放 + 下移（人物走近 + 镜头推进）
            transform-origin 设在小人位置（画面底部中心），让小人始终在视野中央
            使用 -inset 让图片溢出，保证缩放时不露出黑边 */}
        <div
          ref={bgRef}
          className="absolute -inset-[8%] will-change-transform"
          style={{ transformOrigin: '50% 92%' }}
        >
          <img
            src={HERO_IMAGE}
            alt="Redwood forest with lone figure walking on path"
            className="h-full w-full object-cover"
            draggable={false}
          />
          {/* 暗角：让背景与文字内容层次更分明 */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.45)_100%)]" />
          {/* 顶部与底部渐变：导航区可读性 + 与下一屏平滑过渡 */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/55 to-transparent" />
        </div>

        {/* 内容覆盖层 */}
        <div
          ref={overlayRef}
          className="hero-overlay absolute inset-0 z-10 flex flex-col will-change-transform will-change-opacity"
        >
          {/* 导航占位（导航是全局 fixed） */}
          <div className="h-20 shrink-0" />

          {/* 底部锚定内容 */}
          <div ref={titleRef} className="mt-auto px-5 pb-8 sm:px-8 sm:pb-12 lg:px-12 lg:pb-16">
            <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
              {/* 左侧：标题 */}
              <div className="max-w-xl">
                <h1 className="text-3xl font-semibold leading-[1.4] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:text-4xl lg:text-[3.5rem]">
                  用代码记录思考<br />用设计定义体验
                </h1>
                <p className="mt-4 text-base text-white/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] sm:text-lg">
                  一个关于前端工程、交互设计与个人成长的博客
                </p>
              </div>

              {/* 右侧：玻璃信息卡片 */}
              <div className="flex flex-col gap-4 sm:flex-row lg:w-auto lg:gap-5">
                {/* 统计卡片 */}
                <div className="glass-card rounded-2xl p-5 sm:w-64 sm:p-6">
                  <div
                    className="text-3xl font-normal tracking-tight text-white sm:text-4xl"
                    style={{ fontFamily: "'Silkscreen', cursive" }}
                  >
                    128+
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/70 sm:mt-4">
                    篇文章，记录每一次技术探索与设计思考
                  </p>
                </div>

                {/* 引言卡片 */}
                <div className="glass-card rounded-2xl p-5 sm:w-64 sm:p-6">
                  <div className="mb-3 flex items-center gap-2 sm:mb-4">
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-white text-xs font-bold text-black">
                      F
                    </div>
                    <span className="text-sm font-semibold text-white">Felix</span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/80">
                    "好的代码像诗 — 简洁、有节奏、值得反复阅读。"
                  </p>
                  <div className="mt-4 flex items-center gap-3 sm:mt-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/30 text-sm font-semibold text-white">
                      榛
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">榛佑</div>
                      <div className="text-xs text-white/60">Frontend Developer</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 滚动提示器 */}
          <div
            ref={scrollHintRef}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 transition-opacity"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">向下滚动探索</span>
              <ChevronDown className="h-4 w-4 animate-bounce-slow text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}