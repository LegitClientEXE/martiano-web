"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "48h", label: "Delai de livraison moyen" },
  { value: "143", label: "Sites livres depuis 2023" },
  { value: "98.7%", label: "Clients satisfaits" },
  { value: "<4h", label: "Temps de reponse support" },
]

const testimonials = [
  {
    quote:
      "Mon site etait en ligne le jour meme. Rapide, propre, exactement ce dont j'avais besoin.",
    name: "Camille Renard",
    role: "Fondatrice, Atelier Boreal",
    avatar: "CR",
  },
  {
    quote:
      "J'ai compare avec trois agences classiques. MartianoWeb a livre en 48h ce que les autres estimaient a 3 semaines.",
    name: "Thomas Wielgosz",
    role: "Gerant, Wielgosz Consulting",
    avatar: "TW",
  },
]

export function Trust() {
  return (
    <section className="relative z-10 py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="mb-16 md:mb-20"
        >
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-medium text-white/40 mb-4">
            Resultats
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter leading-[0.95] text-white max-w-xl">
            Ils nous ont fait confiance.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06] mb-16"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#050505] p-6 md:p-8 text-center"
            >
              <div className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white font-mono mb-1">
                {stat.value}
              </div>
              <div className="text-[11px] text-white/30 uppercase tracking-[0.1em]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 md:p-10"
            >
              <p className="text-base text-white/60 leading-relaxed mb-8 max-w-[55ch]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-bold font-mono">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-white/30">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
