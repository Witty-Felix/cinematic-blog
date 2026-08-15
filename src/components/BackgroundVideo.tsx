import { useEffect, useRef } from 'react'

/**
 * Background video with native mouse-scrubbing on desktop and
 * normal autoplay on mobile.
 *
 * Desktop (>= 1024px): listen to window mousemove. As the cursor
 *   moves right, video time advances; left, it reverses. Speed is
 *   scaled by viewport width × 0.8 × duration.
 *   Uses requestAnimationFrame to batch seeks — only one
 *   video.currentTime write per frame (max 60fps), preventing
 *   seek-queue buildup that causes lag on high-polling-rate mice.
 * Mobile (< 1024px): plain autoplay.
 */
export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const previousXRef = useRef<number | null>(null)
  const targetTimeRef = useRef<number>(0)
  const rafIdRef = useRef<number | null>(null)
  const pendingSeekRef = useRef<boolean>(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const applySeek = () => {
      rafIdRef.current = null
      pendingSeekRef.current = false
      // Only write if the delta from current time is meaningful
      // (>0.03s ≈ ~1 frame at 30fps) to avoid redundant decodes
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.016) {
        video.currentTime = targetTimeRef.current
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return

      const currentX = e.clientX
      const prevX = previousXRef.current

      // Initialize on first move
      if (prevX === null) {
        previousXRef.current = currentX
        return
      }

      const delta = currentX - prevX
      previousXRef.current = currentX

      const duration = video.duration || 1
      const next = targetTimeRef.current + (delta / window.innerWidth) * 0.8 * duration
      const clamped = Math.max(0, Math.min(next, duration))

      targetTimeRef.current = clamped

      // Batch: schedule a single seek per animation frame
      if (!pendingSeekRef.current) {
        pendingSeekRef.current = true
        rafIdRef.current = requestAnimationFrame(applySeek)
      }
    }

    const handleResize = () => {
      if (window.innerWidth < 1024) {
        // Mobile: enable normal playback
        video.autoplay = true
        video.muted = true
        video.play().catch(() => {
          // autoplay blocked; ignore
        })
      } else {
        // Desktop: pause and reset scrub state
        previousXRef.current = null
        targetTimeRef.current = 0
        video.currentTime = 0
        video.pause()
      }
    }

    // Wait for metadata so duration is known
    const onLoaded = () => {
      handleResize()
    }
    video.addEventListener('loadedmetadata', onLoaded)
    if (video.readyState >= 1) handleResize()

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      video.removeEventListener('loadedmetadata', onLoaded)
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current)
      }
    }
  }, [])

  return (
    <video
      ref={videoRef}
      muted
      playsInline
      preload="auto"
      loop
      src="/hero-bg-video-fastkey.mp4"
      className="w-full h-full object-cover object-right lg:object-right-bottom"
    />
  )
}
