"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const scaleX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <div ref={ref} className="relative z-10 py-4 flex justify-center">
      <motion.div
        style={{ scaleX, opacity }}
        className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent origin-center"
      />
    </div>
  )
}
