"use client"

import { WebGLShader } from "@/components/ui/web-gl-shader"
import {
  Planet,
  CreditCard,
  PaperPlaneTilt,
  SignOut,
} from "@phosphor-icons/react"
import Link from "next/link"

const navItems = [
  { icon: CreditCard, label: "Mon abonnement", href: "#abonnement" },
  { icon: PaperPlaneTilt, label: "Mes demandes", href: "#demandes" },
]

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-[100dvh] bg-[#050505] text-white font-sans">
      <WebGLShader />
      <div className="fixed inset-0 bg-[#050505]/80 z-[1] pointer-events-none" />

      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0a0a0a]/80 backdrop-blur-2xl">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 md:px-8 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Planet weight="duotone" className="size-5 text-emerald-400" />
            <span className="text-sm font-semibold tracking-tight">MartianoWeb</span>
            <span className="text-[10px] text-white/20 uppercase tracking-[0.2em] font-mono ml-1">
              Client
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-sm text-white/50 hover:text-white hover:bg-white/[0.04] transition-all duration-300"
              >
                <item.icon weight="duotone" className="size-4" />
                {item.label}
              </a>
            ))}
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm text-white/30 hover:text-white/60 transition-colors ml-2"
            >
              <SignOut weight="regular" className="size-4" />
              <span className="hidden sm:inline">Deconnexion</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-[2]">
        {children}
      </main>
    </div>
  )
}
