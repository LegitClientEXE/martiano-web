"use client"

import { useState } from "react"
import { WebGLShader } from "@/components/ui/web-gl-shader"
import {
  Planet,
  Users,
  ChatCircleDots,
  ListChecks,
  SignOut,
  List,
  X,
} from "@phosphor-icons/react"
import Link from "next/link"

const navItems = [
  { icon: Users, label: "Abonnements", href: "#abonnements" },
  { icon: ChatCircleDots, label: "Messages", href: "#messages" },
  { icon: ListChecks, label: "To-do", href: "#todo" },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="relative min-h-[100dvh] bg-[#050505] text-white font-sans">
      <WebGLShader />
      <div className="fixed inset-0 bg-[#050505]/80 z-[1] pointer-events-none" />

      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-5 left-5 z-50 md:hidden p-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl text-white/60 hover:text-white transition-colors"
        aria-label="Menu"
      >
        {sidebarOpen ? <X weight="bold" className="size-5" /> : <List weight="bold" className="size-5" />}
      </button>

      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 border-r border-white/[0.06] bg-[#0a0a0a]/90 backdrop-blur-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="p-6 border-b border-white/[0.06]">
          <Link href="/" className="flex items-center gap-2">
            <Planet weight="duotone" className="size-5 text-emerald-400" />
            <span className="text-sm font-semibold tracking-tight">MartianoWeb</span>
          </Link>
          <span className="text-[10px] text-emerald-400/60 uppercase tracking-[0.2em] font-mono mt-1 block">
            Admin
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/[0.04] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              <item.icon weight="duotone" className="size-4" />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="p-4 border-t border-white/[0.06]">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/30 hover:text-white/60 transition-colors"
          >
            <SignOut weight="regular" className="size-4" />
            Deconnexion
          </Link>
        </div>
      </aside>

      <main className="relative z-[2] md:ml-64 min-h-[100dvh]">
        {children}
      </main>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
