"use client"

import { Planet, Envelope, Phone } from "@phosphor-icons/react"

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] py-12">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Planet weight="duotone" className="size-5 text-emerald-400" />
              <span className="text-sm font-semibold tracking-tight text-white">
                MartianoWeb
              </span>
            </div>
            <p className="text-xs text-white/25 leading-relaxed max-w-[35ch]">
              Sites web professionnels livres en 24h.
              Conception, developpement et hebergement.
            </p>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-white/25 mb-3 block font-mono">
              Navigation
            </span>
            <div className="flex flex-col gap-2">
              <a
                href="#services"
                className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                Services
              </a>
              <a
                href="#pricing"
                className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                Tarif
              </a>
              <a
                href="#process"
                className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                Processus
              </a>
              <a
                href="#login"
                className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                Connexion
              </a>
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-white/25 mb-3 block font-mono">
              Contact
            </span>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:Martianoweb@outlook.fr"
                className="flex items-center gap-2 text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                <Envelope weight="regular" className="size-3.5 text-emerald-400/60" />
                Martianoweb@outlook.fr
              </a>
              <a
                href="tel:+352661783512"
                className="flex items-center gap-2 text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                <Phone weight="regular" className="size-3.5 text-emerald-400/60" />
                +352 661 783 512
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.04] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <span className="text-[11px] text-white/15 font-mono">
            &copy; 2026 MartianoWeb. Tous droits réservés.
          </span>
          <div className="flex items-center gap-4">
            <a
              href="/mentions-legales"
              className="text-[11px] text-white/15 hover:text-white/30 transition-colors"
            >
              Mentions légales
            </a>
            <a
              href="/politique-de-confidentialite"
              className="text-[11px] text-white/15 hover:text-white/30 transition-colors"
            >
              Politique de confidentialité
            </a>
            <a
              href="/cgv"
              className="text-[11px] text-white/15 hover:text-white/30 transition-colors"
            >
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
