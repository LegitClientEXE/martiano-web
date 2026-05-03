"use client"

import { Planet, ArrowLeft } from "@phosphor-icons/react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="relative z-10 text-center max-w-lg">
        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <span className="text-[120px] md:text-[160px] font-bold tracking-tighter text-white/[0.04] leading-none select-none">
              404
            </span>
            <Planet
              weight="duotone"
              className="size-12 text-cyan-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-white mb-3">
          Page introuvable
        </h1>
        <p className="text-sm text-white/40 leading-relaxed mb-8 max-w-[40ch] mx-auto">
          La page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-orange-500 text-white text-sm font-semibold tracking-wide hover:from-cyan-400 hover:to-orange-400 transition-all hover:-translate-y-px shadow-[0_8px_24px_-8px_rgba(6,182,212,0.55)]"
        >
          <ArrowLeft weight="bold" className="size-4" />
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  )
}
