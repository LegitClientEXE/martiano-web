"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ReactNode, useRef, useState, useEffect, useCallback } from "react"

interface HorizontalScrollProps {
  children: ReactNode
  className?: string
  /** Multiplier on viewport height for the scrollable container (default 4 = 400vh) */
  distance?: number
}

export function HorizontalScroll({
  children,
  className = "",
  distance = 4,
}: HorizontalScrollProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [maxX, setMaxX] = useState(0)

  const measure = useCallback(() => {
    if (!trackRef.current) return
    const inner = trackRef.current.scrollWidth
    const overflow = inner - window.innerWidth
    setMaxX(Math.max(0, overflow))
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener("resize", measure)
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    return () => {
      window.removeEventListener("resize", measure)
      ro.disconnect()
    }
  }, [measure])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX])

  return (
    <section
      ref={sectionRef}
      className={`relative ${className}`}
      style={{ height: `${distance * 100}vh` }}
    >
      <div className="sticky top-0 h-[100dvh] flex items-center overflow-hidden">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex gap-8 will-change-transform px-6"
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
