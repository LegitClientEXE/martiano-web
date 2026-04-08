"use client"

import { motion } from "framer-motion"
import {
  ChatCircleDots,
  PencilSimple,
  Code,
  Rocket,
} from "@phosphor-icons/react"

const steps = [
  {
    icon: ChatCircleDots,
    number: "01",
    title: "Briefing",
    description:
      "Un appel rapide pour comprendre votre activite, vos objectifs et votre identite. On definit la direction ensemble.",
    duration: "9h — 10h",
  },
  {
    icon: PencilSimple,
    number: "02",
    title: "Conception",
    description:
      "Maquette complete de votre site. Vous validez le design avant toute ligne de code.",
    duration: "10h — 13h",
  },
  {
    icon: Code,
    number: "03",
    title: "Developpement",
    description:
      "Votre site est developpe avec les meilleures technologies. Rapide, accessible et optimise.",
    duration: "13h — 18h",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Mise en ligne",
    description:
      "Tests finaux, deploiement, configuration du domaine. Votre site est en ligne et pret a convertir.",
    duration: "Avant 20h",
  },
]

export function Process() {
  return (
    <section id="process" className="relative z-10 py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="mb-16 md:mb-20"
        >
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-medium text-white/40 mb-4">
            Processus
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter leading-[0.95] text-white max-w-xl">
            Tout en une journee.
            <br />
            <span className="text-white/30">Du brief a la mise en ligne.</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.32, 0.72, 0, 1] as const,
                }}
                className="relative group"
              >
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 h-full transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.04] hover:border-white/10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400">
                      <step.icon weight="duotone" className="size-5" />
                    </div>
                    <span className="text-xs font-mono text-white/15">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed mb-6">
                    {step.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-white/[0.06]">
                    <span className="text-[11px] uppercase tracking-[0.15em] font-medium text-emerald-400/60 font-mono">
                      {step.duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
