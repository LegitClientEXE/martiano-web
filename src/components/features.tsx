"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import {
  Lightning,
  PaintBrush,
  DeviceMobile,
  MagnifyingGlass,
  ShieldCheck,
  Headset,
} from "@phosphor-icons/react"

const features = [
  {
    icon: Lightning,
    title: "Livraison en 24h",
    description:
      "Votre site est en ligne en une journee. Pas de devis interminables, pas de semaines d'attente.",
    accent: "bg-emerald-500/10 text-emerald-400",
  },
  {
    icon: PaintBrush,
    title: "Design sur-mesure",
    description:
      "Chaque site est concu a partir de zero. Aucun template reutilise, aucune ressemblance avec un autre projet.",
    accent: "bg-emerald-500/10 text-emerald-400",
  },
  {
    icon: DeviceMobile,
    title: "Responsive natif",
    description:
      "Optimise pour mobile, tablette et desktop. Teste sur les navigateurs principaux avant livraison.",
    accent: "bg-emerald-500/10 text-emerald-400",
  },
  {
    icon: MagnifyingGlass,
    title: "SEO integre",
    description:
      "Structure semantique, balises meta, vitesse de chargement optimisee. Votre site est pret pour Google des le premier jour.",
    accent: "bg-emerald-500/10 text-emerald-400",
  },
  {
    icon: ShieldCheck,
    title: "Hebergement securise",
    description:
      "SSL, sauvegardes automatiques, monitoring 24/7. Votre site reste en ligne et protege en permanence.",
    accent: "bg-emerald-500/10 text-emerald-400",
  },
  {
    icon: Headset,
    title: "Support reactif",
    description:
      "Une question, une modification ? Reponse sous 24h. Vous n'etes jamais seul apres la livraison.",
    accent: "bg-emerald-500/10 text-emerald-400",
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.32, 0.72, 0, 1] as const,
    },
  },
}

export function Features() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])
  const gridOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.4, 1, 1, 0.4])

  return (
    <section ref={sectionRef} id="services" className="relative z-10 py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="mb-16 md:mb-20"
        >
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-medium text-white/40 mb-4">
            Services
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter leading-[0.95] text-white max-w-xl">
            Tout ce dont vous avez besoin.
            <br />
            <span className="text-white/30">Rien de superflu.</span>
          </h2>
        </motion.div>

        <motion.div
          style={{ scale, opacity: gridOpacity }}
          className="origin-center"
        >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-[2rem] overflow-hidden border border-white/[0.06]"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative bg-[#050505] p-8 md:p-10 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.02]"
            >
              <div
                className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${feature.accent} mb-6`}
              >
                <feature.icon weight="duotone" className="size-5" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-white/40 leading-relaxed max-w-[45ch]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
