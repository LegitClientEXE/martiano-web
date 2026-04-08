"use client"

import { motion } from "framer-motion"
import { Check, ArrowRight } from "@phosphor-icons/react"

const creation = [
  "Design sur-mesure unique",
  "Responsive mobile, tablette, desktop",
  "Jusqu'a 5 pages",
  "Formulaire de contact fonctionnel",
  "Optimisation SEO de base",
  "Integration Google Analytics",
  "Livraison en 24h garantie",
  "2 rounds de revisions inclus",
]

const abonnement = [
  "Hebergement haute disponibilite",
  "Certificat SSL inclus",
  "Sauvegardes automatiques quotidiennes",
  "Monitoring et maintenance 24/7",
  "Support prioritaire sous 24h",
  "Mises a jour de securite",
  "Nom de domaine inclus (1re annee)",
  "Statistiques de trafic",
]

export function Pricing() {
  return (
    <section id="pricing" className="relative z-10 py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="mb-16 md:mb-20"
        >
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-medium text-white/40 mb-4">
            Tarif
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter leading-[0.95] text-white max-w-2xl">
            Un prix clair.
            <br />
            <span className="text-white/30">Pas de surprise.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="relative group max-w-3xl mx-auto"
        >
          <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-b from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.03] p-1.5">
            <div className="rounded-[calc(2rem-0.375rem)] bg-[#0a0a0a] p-8 md:p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">

              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 pb-8 border-b border-white/[0.06]">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-emerald-400 mb-3 block">
                    Offre complete
                  </span>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white">
                      500
                    </span>
                    <span className="text-xl font-bold text-white/30">EUR</span>
                    <span className="text-white/20 text-sm">+</span>
                    <span className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white">
                      49.99
                    </span>
                    <span className="text-lg font-bold text-white/30">EUR<span className="text-sm text-white/20">/mois</span></span>
                  </div>
                </div>
                <p className="text-sm text-white/40 leading-relaxed max-w-[38ch]">
                  Votre site concu et livre en 24h, puis hebergement, maintenance
                  et support inclus chaque mois.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-white/25 mb-4 block font-mono">
                    Creation du site
                  </span>
                  <div className="space-y-3 mb-8">
                    {creation.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <Check weight="bold" className="size-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span className="text-sm text-white/60">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-white/25 mb-4 block font-mono">
                    Inclus chaque mois
                  </span>
                  <div className="space-y-3 mb-8">
                    {abonnement.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <Check weight="bold" className="size-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span className="text-sm text-white/60">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href="#login"
                className="flex items-center justify-center gap-2 w-full rounded-full bg-emerald-500 py-3.5 text-sm font-semibold text-[#050505] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-emerald-400 active:scale-[0.98]"
              >
                Demarrer mon projet
                <ArrowRight weight="bold" className="size-4" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center text-xs text-white/20 mt-8 font-mono"
        >
          Sans engagement. Resiliable a tout moment. Aucun frais cache.
        </motion.p>
      </div>
    </section>
  )
}
