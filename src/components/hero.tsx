"use client"

import { motion } from "framer-motion"
import { LiquidButton } from "@/components/ui/liquid-glass-button"
import { WebGLShader } from "@/components/ui/web-gl-shader"
import { ArrowRight, Check } from "@phosphor-icons/react"

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      <WebGLShader />

      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-transparent to-[#050505] z-[1] pointer-events-none" />

      <div className="relative z-[2] w-full max-w-[1400px] mx-auto px-4 md:px-8 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-medium text-emerald-400 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Disponible pour nouveaux projets
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[0.9] text-white mb-6"
            >
              Votre site en ligne
              <br />
              <span className="text-emerald-400">en 48 heures.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
              className="text-base md:text-lg text-white/50 leading-relaxed max-w-[52ch] mb-10"
            >
              Des sites rapides, modernes et qui convertissent.
              Pas de templates. Pas de compromis. Un site construit pour
              votre activite, livre en une journee.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <a href="#pricing">
                <LiquidButton
                  className="text-white border border-emerald-500/30 rounded-full"
                  size="xl"
                >
                  <span className="flex items-center gap-2">
                    Lancer mon projet
                    <ArrowRight weight="bold" className="size-4" />
                  </span>
                </LiquidButton>
              </a>
              <span className="text-xs text-white/30 font-mono tracking-wide">
                A partir de 500 EUR
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="relative group"
          >
            <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-b from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-1.5">
              <div className="rounded-[calc(2rem-0.375rem)] bg-[#0a0a0a]/90 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">

                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-emerald-400">
                    Votre devis
                  </span>
                  <span className="text-[10px] text-white/15 font-mono">MartianoWeb</span>
                </div>

                <div className="mb-6 pb-6 border-b border-white/[0.06]">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-[10px] text-white/25 uppercase tracking-[0.15em] font-mono">A partir de</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold tracking-tighter text-white">500</span>
                    <span className="text-xl font-bold text-white/30">EUR</span>
                  </div>
                  <p className="text-xs text-white/30 mt-2 max-w-[35ch]">
                    Site web professionnel complet, concu et livre en 48h.
                    Le tarif final depend de la complexite du projet.
                  </p>
                </div>

                <div className="space-y-2.5 mb-6">
                  {[
                    "Design sur-mesure",
                    "Responsive tous ecrans",
                    "Optimise SEO",
                    "Livraison en 48h",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <Check weight="bold" className="size-3.5 text-emerald-400 shrink-0" />
                      <span className="text-sm text-white/50">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 mb-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-white/40">Puis hebergement & support</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-bold text-white">49.99</span>
                      <span className="text-xs text-white/30">EUR/mois</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-white/20 mt-1">
                    Inclus : hebergement, SSL, maintenance, SAV, sauvegardes
                  </p>
                </div>

                <a
                  href="#pricing"
                  className="flex items-center justify-center gap-2 w-full rounded-full bg-emerald-500 py-3 text-sm font-semibold text-[#050505] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-emerald-400 active:scale-[0.98]"
                >
                  Demander un devis
                  <ArrowRight weight="bold" className="size-4" />
                </a>

                <p className="text-center text-[10px] text-white/15 mt-3 font-mono">
                  Sans engagement. Reponse sous 2h.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
