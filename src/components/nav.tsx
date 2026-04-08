"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Planet, List, X } from "@phosphor-icons/react"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Tarif", href: "#pricing" },
  { label: "Processus", href: "#process" },
  { label: "Connexion", href: "#login" },
]

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-max">
        <div className="relative rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <div className="flex items-center gap-1 px-2 py-2 md:px-3">
            <a
              href="#"
              className="flex items-center gap-2 px-3 py-1.5 text-white font-semibold tracking-tight text-sm"
            >
              <Planet weight="duotone" className="size-5 text-emerald-400" />
              <span>MartianoWeb</span>
            </a>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 text-sm text-white/60 hover:text-white transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] rounded-full hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href="#pricing"
              className="hidden md:inline-flex ml-2 items-center gap-2 rounded-full bg-emerald-500 px-4 py-1.5 text-sm font-medium text-[#050505] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-emerald-400 active:scale-[0.98]"
            >
              Commencer
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden ml-1 p-2 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5"
              aria-label="Menu"
            >
              {menuOpen ? <X weight="bold" className="size-5" /> : <List weight="bold" className="size-5" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-3xl flex flex-col items-center justify-center gap-6"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{
                  delay: i * 0.06,
                  duration: 0.5,
                  ease: [0.32, 0.72, 0, 1],
                }}
                className="text-2xl font-medium text-white/80 hover:text-white transition-colors"
              >
                {link.label}
              </motion.a>
            ))}

            <motion.a
              href="#pricing"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{
                delay: navLinks.length * 0.06,
                duration: 0.5,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3 text-lg font-medium text-[#050505] active:scale-[0.98] transition-transform"
            >
              Commencer
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
