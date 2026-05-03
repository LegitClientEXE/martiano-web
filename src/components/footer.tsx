"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#tarifs", label: "Tarifs" },
  { href: "/#process", label: "Process" },
  { href: "/devis", label: "Devis" },
]

const legalLinks = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-de-confidentialite", label: "Confidentialité" },
  { href: "/cgv", label: "CGV" },
]

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
      className="relative z-10 border-t border-cyan-200/[0.06] mt-32"
    >
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-gradient-to-br from-cyan-300 to-orange-400" />
              <span className="text-white font-semibold tracking-tight">
                MartianoWeb
              </span>
            </Link>
            <p className="text-sm text-white/45 leading-relaxed max-w-sm">
              Sites web sur mesure, livrés en 48h. Du code propre, des
              performances réelles, et zéro template recyclé.
            </p>
            <p className="text-xs text-white/25 font-mono pt-2">
              Hagondange · 4 rue des Fleurs
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-200/45 font-medium">
              Navigation
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-cyan-100 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-200/45 font-medium">
              Légal
            </p>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-cyan-100 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-200/45 font-medium">
              Contact
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:Martianoweb@outlook.fr"
                  className="text-sm text-white/55 hover:text-cyan-100 transition-colors break-all"
                >
                  Martianoweb@outlook.fr
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cyan-200/[0.04] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[11px] text-white/25 font-mono">
            © {new Date().getFullYear()} MartianoWeb · Axel Martin · SIRET 103
            990 883 00011
          </p>
          <p className="text-[11px] text-white/25 font-mono">
            Conçu et développé sur mesure
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
