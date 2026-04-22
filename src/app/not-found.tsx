"use client"

import { Planet, ArrowLeft } from "@phosphor-icons/react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="relative z-10 text-center max-w-lg"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-center justify-center mb-8"
        >
          <div className="relative">
            <span className="text-[120px] md:text-[160px] font-bold tracking-tighter text-white/[0.04] leading-none select-none">
              404
            </span>
            <Planet
              weight="duotone"
              className="size-12 text-emerald-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </motion.div>

        <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-white mb-3">
          Page introuvable
        </h1>
        <p className="text-sm text-white/30 leading-relaxed mb-8 max-w-[40ch] mx-auto">
          La page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium hover:bg-emerald-500/20 transition-all duration-300"
        >
          <ArrowLeft weight="bold" className="size-4" />
          Retour à l&apos;accueil
        </Link>
      </motion.div>
    </div>
  )
}
