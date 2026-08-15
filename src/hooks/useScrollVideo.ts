import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface UseHeroRevealOptions {
  /** 视频背景 URL（可选） */
  videoUrl?: string
  /** 图片背景 URL（可选） */
  imageUrl?: string
}

/**
 * Hero 滚动驱动 hook
 * - 视频模式：将滚动进度映射到 video.currentTime（人物走近效果）
 * - 图片模式：背景图随滚动渐进缩放，模拟「人物走近 + 镜头推进」
 */
export function useHeroReveal({ videoUrl, imageUrl }: UseHeroRevealOptions = {}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)
  /** 背景图容器 ref —— 用于滚动驱动的缩放与平移 */
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const container = containerRef.current
    const overlay = overlayRef.current
    const title = titleRef.current
    const scrollHint = scrollHintRef.current
    const bg = bgRef.current

    if (!container || !overlay) return

    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // 标题入场动画（图片/视频通用）
    if (title) {
      gsap.fromTo(
        title,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.3 }
      )
    }

    // === 图片背景模式：滚动驱动背景缩放，模拟人物走近 + 镜头推进 ===
    if (!videoUrl || !video) {
      // 背景图：随滚动进度缩放（人物走近）+ 轻微上移（镜头跟随人物前进）
      if (bg) {
        ScrollTrigger.create({
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress
            // 0~0.8 进度内：缩放 1.0 → 1.85
            const zoomProgress = Math.min(progress / 0.8, 1)
            const scale = 1 + zoomProgress * 0.85
            // 轻微下移（人物向上走），让小人始终靠近画面下三分之一
            const ty = zoomProgress * 60
            bg.style.transform = `scale(${scale}) translateY(${ty}px)`
          },
        })
      }

      // 标题：滚动时保持可见，到 50% 开始淡出
      if (title) {
        ScrollTrigger.create({
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress
            if (progress < 0.5) {
              title.style.opacity = '1'
              title.style.transform = 'translateY(0)'
            } else if (progress < 0.65) {
              const fadeProgress = (progress - 0.5) / 0.15
              title.style.opacity = String(1 - fadeProgress)
              title.style.transform = `translateY(${-fadeProgress * 20}px)`
            } else {
              title.style.opacity = '0'
              title.style.transform = 'translateY(-20px)'
            }
          },
        })
      }

      // 滚动提示：早期淡出
      if (scrollHint) {
        ScrollTrigger.create({
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress
            if (progress < 0.05) {
              scrollHint.style.opacity = String(1 - (progress / 0.05) * 0.3)
            } else if (progress < 0.15) {
              const fadeProgress = (progress - 0.05) / 0.1
              scrollHint.style.opacity = String(0.7 - fadeProgress * 0.7)
            } else {
              scrollHint.style.opacity = '0'
            }
          },
        })
      }

      // 整体淡出 + 上滑过渡（70-100%），过渡到博客区
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress
          if (progress > 0.7) {
            const fadeProgress = (progress - 0.7) / 0.3
            overlay.style.opacity = String(1 - fadeProgress)
            overlay.style.transform = `translateY(${-fadeProgress * 100}px)`
          } else {
            overlay.style.opacity = '1'
            overlay.style.transform = 'translateY(0)'
          }
        },
      })

      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill())
      }
    }

    // === 视频背景模式：滚动驱动视频帧 ===
    if (isMobile || prefersReducedMotion) {
      // 移动端降级：自动播放 + 简单淡出
      video.autoplay = true
      video.loop = true
      video.muted = true
      video.play().catch(() => {})

      gsap.to(overlay, {
        opacity: 0,
        y: -80,
        scrollTrigger: {
          trigger: container,
          start: '70% bottom',
          end: 'bottom bottom',
          scrub: 1,
        },
      })

      return
    }

    const setupScrollAnimation = () => {
      const duration = video.duration || 10

      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress

          // 视频播放进度
          const videoProgress = Math.min(progress / 0.8, 1)
          if (video.readyState >= 2) {
            video.currentTime = duration * videoProgress
          }

          // 标题淡出
          if (title) {
            if (progress < 0.5) {
              title.style.opacity = '1'
              title.style.transform = 'translateY(0)'
            } else if (progress < 0.6) {
              const fadeProgress = (progress - 0.5) / 0.1
              title.style.opacity = String(1 - fadeProgress * 0.7)
              title.style.transform = `translateY(${-fadeProgress * 20}px)`
            } else {
              title.style.opacity = '0.3'
              title.style.transform = 'translateY(-20px)'
            }
          }

          // 滚动提示
          if (scrollHint) {
            if (progress < 0.05) {
              scrollHint.style.opacity = String(1 - (progress / 0.05) * 0.3)
            } else if (progress < 0.15) {
              const fadeProgress = (progress - 0.05) / 0.1
              scrollHint.style.opacity = String(0.7 - fadeProgress * 0.7)
            } else {
              scrollHint.style.opacity = '0'
            }
          }

          // 整体过渡
          if (progress > 0.8) {
            const fadeProgress = (progress - 0.8) / 0.2
            overlay.style.opacity = String(1 - fadeProgress)
            overlay.style.transform = `translateY(${-fadeProgress * 100}px)`
          } else {
            overlay.style.opacity = '1'
            overlay.style.transform = 'translateY(0)'
          }
        },
      })
    }

    const onLoaded = () => {
      setupScrollAnimation()
      ScrollTrigger.refresh()
    }

    if (video.readyState >= 1) {
      onLoaded()
    } else {
      video.addEventListener('loadedmetadata', onLoaded)
    }

    return () => {
      video.removeEventListener('loadedmetadata', onLoaded)
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [videoUrl, imageUrl])

  return { videoRef, containerRef, overlayRef, titleRef, scrollHintRef, bgRef }
}