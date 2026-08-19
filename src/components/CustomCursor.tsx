import { useEffect, useState } from 'react'
import { motion, useMotionValue } from 'motion/react'

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [cursorText, setCursorText] = useState('VIEW')
  const [isVisible, setIsVisible] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  // Direct motion values — no spring — for zero-lag tracking
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    setIsTouchDevice(isTouch)
    if (isTouch) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    const handleHoverStart = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-cursor]') as HTMLElement | null
      if (!target) return
      const label = target.dataset.cursorText
      if (label) setCursorText(label)
      setIsHovering(true)
    }

    const handleHoverEnd = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-cursor]') as HTMLElement | null
      if (target) return // still inside a data-cursor element
      setIsHovering(false)
      setCursorText('VIEW')
    }

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseover', handleHoverStart)
    document.addEventListener('mouseout', handleHoverEnd)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseover', handleHoverStart)
      document.removeEventListener('mouseout', handleHoverEnd)
    }
  }, [cursorX, cursorY, isVisible])

  if (isTouchDevice) return null

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
      style={{
        x: cursorX,
        y: cursorY,
      }}
    >
      <motion.div
        className="relative -translate-x-1/2 -translate-y-1/2 rounded-full bg-white flex items-center justify-center"
        animate={{
          width: isHovering ? 88 : 8,
          height: isHovering ? 88 : 8,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          damping: 22,
          stiffness: 380,
          mass: 0.6,
        }}
      >
        <motion.span
          className="absolute text-[11px] font-semibold tracking-[0.18em] text-black uppercase whitespace-nowrap"
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? 1 : 0.4,
          }}
          transition={{ duration: 0.18 }}
        >
          {cursorText}
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
