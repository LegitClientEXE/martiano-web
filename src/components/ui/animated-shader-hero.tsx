"use client"

import React from "react"
import { motion } from "framer-motion"

interface HeroProps {
  trustBadge?: {
    text: string
    icons?: string[]
  }
  headline: {
    line1: string
    line2: string
  }
  subtitle: string
  buttons?: {
    primary?: {
      text: string
      onClick?: () => void
    }
    secondary?: {
      text: string
      onClick?: () => void
    }
  }
  className?: string
}

const Hero: React.FC<HeroProps> = ({
  trustBadge,
  headline,
  subtitle,
  buttons,
  className = "",
}) => {
  return (
    <div className={`relative w-full min-h-[100dvh] overflow-hidden ${className}`}>
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white px-4">
        {trustBadge && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
            className="mb-8"
            style={{ filter: "url(#glass-effect)" }}
          >
            <div className="flex items-center gap-2 px-5 py-2 bg-white/[0.04] backdrop-blur-md border border-cyan-300/20 rounded-full text-xs uppercase tracking-[0.25em] text-cyan-50/85 relative">
              <span className="absolute top-0 left-2 right-2 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
              {trustBadge.icons && (
                <div className="flex gap-1">
                  {trustBadge.icons.map((icon, index) => (
                    <span key={index} className="text-orange-300">
                      {icon}
                    </span>
                  ))}
                </div>
              )}
              <span>{trustBadge.text}</span>
            </div>
          </motion.div>
        )}

        <div className="text-center space-y-6 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.32, 0.72, 0, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95]"
          >
            <span
              className="block text-white/95 font-light text-2xl md:text-3xl lg:text-4xl mb-2 tracking-wider animate-gradient bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #ffffff 0%, #06b6d4 30%, #f97316 70%, #ffffff 100%)",
                filter: "url(#text-glow)",
              }}
            >
              {headline.line1}
            </span>
            <span className="block font-black text-white drop-shadow-[0_4px_24px_rgba(6,182,212,0.25)]">
              {headline.line2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="max-w-2xl mx-auto text-base md:text-lg text-white/65 font-light leading-relaxed"
          >
            {subtitle}
          </motion.p>

          {buttons && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
            >
              {buttons.primary && (
                <motion.button
                  onClick={buttons.primary.onClick}
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-orange-500 text-white rounded-full font-semibold text-sm tracking-wide shadow-[0_8px_28px_-8px_rgba(6,182,212,0.55)] hover:shadow-[0_12px_36px_-8px_rgba(249,115,22,0.5)] transition-shadow"
                >
                  {buttons.primary.text}
                </motion.button>
              )}
              {buttons.secondary && (
                <motion.button
                  onClick={buttons.secondary.onClick}
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3.5 bg-transparent border border-white/25 hover:border-cyan-300/50 text-white/85 hover:text-cyan-100 rounded-full font-medium text-sm tracking-wide backdrop-blur-sm transition-colors"
                >
                  {buttons.secondary.text}
                </motion.button>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Hero
