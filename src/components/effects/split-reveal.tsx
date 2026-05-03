"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface SplitRevealProps {
  children: string
  className?: string
  delay?: number
  stagger?: number
  as?: "h1" | "h2" | "h3" | "p" | "span"
}

export function SplitReveal({
  children,
  className = "",
  delay = 0,
  stagger = 0.04,
  as = "h2",
}: SplitRevealProps) {
  const words = children.split(" ")
  const Tag = motion[as] as typeof motion.h2

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      className={className}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
          <motion.span
            variants={{
              hidden: { y: "120%", rotate: 6, opacity: 0 },
              visible: {
                y: "0%",
                rotate: 0,
                opacity: 1,
                transition: {
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function SplitRevealNode({
  children,
  className = "",
  delay = 0,
  stagger = 0.05,
}: {
  children: ReactNode[]
  className?: string
  delay?: number
  stagger?: number
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      className={className}
    >
      {children.map((node, i) => (
        <motion.div
          key={i}
          variants={{
            hidden: { y: 40, opacity: 0, filter: "blur(8px)" },
            visible: {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          {node}
        </motion.div>
      ))}
    </motion.div>
  )
}
