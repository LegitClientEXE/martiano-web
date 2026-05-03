"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

type Direction = "left" | "right" | "top" | "bottom" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight"

interface DirectionalRevealProps {
  children: ReactNode
  from?: Direction
  delay?: number
  distance?: number
  className?: string
  rotate?: number
}

const directionMap: Record<Direction, { x: number; y: number }> = {
  left:        { x: -1, y:  0 },
  right:       { x:  1, y:  0 },
  top:         { x:  0, y: -1 },
  bottom:      { x:  0, y:  1 },
  topLeft:     { x: -1, y: -1 },
  topRight:    { x:  1, y: -1 },
  bottomLeft:  { x: -1, y:  1 },
  bottomRight: { x:  1, y:  1 },
}

export function DirectionalReveal({
  children,
  from = "bottom",
  delay = 0,
  distance = 240,
  className = "",
  rotate = 0,
}: DirectionalRevealProps) {
  const dir = directionMap[from]
  const initialX = dir.x * distance
  const initialY = dir.y * distance

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: initialX,
        y: initialY,
        rotate,
        filter: "blur(10px)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        rotate: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        x: { type: "spring", stiffness: 120, damping: 10, mass: 1.3, delay },
        y: { type: "spring", stiffness: 120, damping: 10, mass: 1.3, delay },
        rotate: { type: "spring", stiffness: 120, damping: 11, mass: 1.2, delay },
        opacity: { duration: 0.45, delay },
        filter: { duration: 0.6, delay },
      }}
      className={className}
      style={{ willChange: "transform, opacity, filter" }}
    >
      {children}
    </motion.div>
  )
}
