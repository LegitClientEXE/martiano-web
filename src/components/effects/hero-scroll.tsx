"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ReactNode, useRef } from "react"

export function HeroScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, -60])
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(8px)"])

  return (
    <div ref={ref} className="relative">
      <motion.div style={{ scale, opacity, y, filter: blur }}>
        {children}
      </motion.div>
    </div>
  )
}
