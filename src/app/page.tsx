"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Check, Sparkle } from "@phosphor-icons/react"
import Hero from "@/components/ui/animated-shader-hero"
import { GlowCard } from "@/components/ui/spotlight-card"
import { HeroScroll } from "@/components/effects/hero-scroll"
import { Parallax, TiltCard } from "@/components/effects/parallax"
import { SplitReveal } from "@/components/effects/split-reveal"
import { CountUp } from "@/components/effects/count-up"
import { DirectionalReveal } from "@/components/effects/directional-reveal"
import { HorizontalScroll } from "@/components/effects/horizontal-scroll"

const processSteps = [
  {
    n: "01",
    title: "Brief",
    desc: "Premier échange de 30 minutes pour cadrer votre projet : objectifs, audience cible, identité de marque.",
  },
  {
    n: "02",
    title: "Devis",
    desc: "Proposition détaillée et transparente envoyée sous 24 heures. Validation sans engagement de votre part.",
  },
  {
    n: "03",
    title: "Conception",
    desc: "Design et développement réalisés sur mesure. Suivi en direct de l'avancement à chaque étape.",
  },
  {
    n: "04",
    title: "Mise en ligne",
    desc: "Livraison en 48 heures, formation à l'usage incluse, et code source remis à la fin du projet.",
  },
]

export default function Home() {
  const router = useRouter()

  return (
    <>
      <HeroScroll>
        <Hero
          trustBadge={{
            text: "Sur mesure · livré en 48h",
            icons: ["✦"],
          }}
          headline={{ line1: "Votre site web", line2: "livré en 48 heures" }}
          subtitle="Création sur mesure, design premium, performance Lighthouse 95+. À partir de 500 € tout compris, hébergement et maintenance inclus."
          buttons={{
            primary: { text: "Demander un devis", onClick: () => router.push("/devis") },
            secondary: {
              text: "Voir les tarifs",
              onClick: () =>
                document.getElementById("tarifs")?.scrollIntoView({ behavior: "smooth" }),
            },
          }}
        />
      </HeroScroll>

      {/* SERVICES */}
      <section
        id="services"
        className="relative z-10 px-6 py-20 max-w-[1280px] mx-auto"
      >
        <div className="max-w-2xl mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-300/8 border border-cyan-300/15 text-[10px] uppercase tracking-[0.25em] text-cyan-200/85 mb-6"
          >
            <Sparkle weight="fill" className="size-3" />
            Ce qu'on fait
          </motion.span>

          <h2 className="text-3xl md:text-3xl font-bold tracking-tighter text-white leading-[1.05] mb-4">
            <SplitReveal as="span" className="block">
              Tout ce dont vous avez besoin,
            </SplitReveal>
            <SplitReveal
              as="span"
              delay={0.2}
              className="block bg-gradient-to-r from-cyan-300 to-orange-400 bg-clip-text text-transparent italic font-light"
            >
              rien de superflu.
            </SplitReveal>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1], delay: 0.4 }}
            className="text-base text-white/55 leading-relaxed max-w-lg"
          >
            Site vitrine, landing page, portfolio, e-commerce léger. Stack
            moderne, code propre, et un vrai humain qui répond.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7">
          {/* Card 1 — 48h (full row hero) */}
          <Parallax speed={-0.2} className="md:col-span-12">
            <DirectionalReveal from="left" delay={0} distance={260}>
              <GlowCard customSize glowColor="orange" className="w-full h-full md:min-h-[200px]">
                <div className="flex flex-col md:flex-row md:items-center md:gap-12 h-full">
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-orange-300/60 font-mono mb-3">
                      01 · Délai
                    </p>
                    <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight mb-2">
                      Livré en express
                    </h3>
                    <p className="text-sm text-white/55 leading-relaxed max-w-md">
                      Brief le matin, site en ligne le surlendemain. Aucun
                      cycle de plusieurs semaines : on attaque dès la
                      validation du devis.
                    </p>
                  </div>
                  <div className="flex items-baseline gap-1 mt-6 md:mt-0 md:flex-shrink-0">
                    <span className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter bg-gradient-to-br from-orange-200 to-orange-500 bg-clip-text text-transparent leading-[0.9]">
                      <CountUp value={48} duration={1500} />
                    </span>
                    <span className="text-3xl md:text-4xl font-light text-orange-300/70 tracking-tighter">
                      heures
                    </span>
                  </div>
                </div>
              </GlowCard>
            </DirectionalReveal>
          </Parallax>

          {/* Card 2 — Design */}
          <Parallax speed={0.25} className="md:col-span-4">
            <DirectionalReveal from="bottomLeft" delay={0.12} distance={220} rotate={-3}>
              <GlowCard customSize glowColor="cyan" className="w-full h-full md:min-h-[190px]">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-300/60 font-mono mb-3">
                      02 · Design
                    </p>
                    <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
                      Design haut de gamme
                    </h3>
                    <p className="text-sm text-white/55 leading-relaxed">
                      Un site premium, léger et taillé sur mesure. Chaque détail
                      est pensé pour offrir une expérience luxueuse à votre image.
                    </p>
                  </div>
                </div>
              </GlowCard>
            </DirectionalReveal>
          </Parallax>

          {/* Card 3 — Lighthouse */}
          <Parallax speed={-0.1} className="md:col-span-4">
            <DirectionalReveal from="top" delay={0.2} distance={220}>
              <GlowCard customSize glowColor="orange" className="w-full h-full md:min-h-[190px]">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-orange-300/60 font-mono mb-3">
                      03 · Perf
                    </p>
                    <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
                      SEO & Performance
                    </h3>
                    <p className="text-sm text-white/55 leading-relaxed">
                      Schema.org, sitemap, Core Web Vitals optimisés au build.
                    </p>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-3xl font-bold tracking-tighter text-white">
                        <CountUp value={95} duration={1800} />
                      </span>
                      <span className="text-xs font-mono text-orange-300/60">
                        /100 LIGHTHOUSE
                      </span>
                    </div>
                    <div className="h-1 w-full bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "95%" }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                          duration: 1.6,
                          ease: [0.32, 0.72, 0, 1],
                          delay: 0.4,
                        }}
                        className="h-full bg-gradient-to-r from-orange-400 to-orange-200 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </GlowCard>
            </DirectionalReveal>
          </Parallax>

          {/* Card 4 — RGPD badges */}
          <Parallax speed={0.3} className="md:col-span-4">
            <DirectionalReveal from="bottomRight" delay={0.28} distance={220} rotate={3}>
              <GlowCard customSize glowColor="cyan" className="w-full h-full md:min-h-[190px]">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-300/60 font-mono mb-3">
                      04 · Légal
                    </p>
                    <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
                      Conforme UE & France
                    </h3>
                    <p className="text-sm text-white/55 leading-relaxed">
                      Votre site est livré dans le strict respect de la
                      réglementation européenne et française : RGPD, LCEN,
                      mentions légales, CGV et politique de confidentialité.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    {["LCEN", "RGPD", "CNIL"].map((tag, i) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[20px] bg-cyan-300/10 border border-cyan-300/20 text-[10px] uppercase tracking-[0.2em] text-cyan-200/90 font-medium"
                      >
                        <Check weight="bold" className="size-3" />
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </DirectionalReveal>
          </Parallax>

          {/* Card 6 — Maintenance stats with counters */}
          <Parallax speed={-0.15} className="md:col-span-12">
            <DirectionalReveal from="bottom" delay={0.42} distance={300}>
              <GlowCard customSize glowColor="duo" className="w-full h-full md:min-h-[170px]">
                <div className="flex flex-col md:flex-row md:items-center md:gap-12 h-full">
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-300/60 font-mono mb-3">
                      05 · Maintenance
                    </p>
                    <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight leading-tight mb-2">
                      Au petit soin de votre site, à vie.
                    </h3>
                    <p className="text-sm text-white/55 leading-relaxed max-w-md">
                      Hébergement, maintenance, sauvegardes, mises à jour : tout
                      est inclus. Et à la moindre alerte ou question, nous sommes
                      joignables directement, à n&apos;importe quel moment.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6 md:mt-0 md:flex-1">
                    {[
                      { v: 99.9, suffix: "%", l: "Uptime" },
                      { v: 2, prefix: "<", suffix: "h", l: "Réponse" },
                      { v: 24, suffix: "/7", l: "Hébergement" },
                      { v: null, l: "Modifs incluses" },
                    ].map((s, i) => (
                      <motion.div
                        key={s.l}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.08, duration: 0.6 }}
                        className="flex flex-col gap-1"
                      >
                        <span className="text-xl md:text-2xl font-bold tracking-tighter text-white leading-none">
                          {s.v === null ? (
                            "∞"
                          ) : (
                            <CountUp
                              value={s.v}
                              duration={1800}
                              decimals={s.v % 1 !== 0 ? 1 : 0}
                              prefix={s.prefix || ""}
                              suffix={s.suffix || ""}
                            />
                          )}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/45 font-medium">
                          {s.l}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </DirectionalReveal>
          </Parallax>
        </div>
      </section>

      {/* TARIFS — avec tilt */}
      <section
        id="tarifs"
        className="relative z-10 px-6 py-20 max-w-5xl mx-auto"
      >
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-300/8 border border-cyan-300/15 text-[10px] uppercase tracking-[0.25em] text-cyan-200/85 mb-6"
          >
            Tarifs transparents
          </motion.span>

          <h2 className="text-3xl md:text-3xl font-bold tracking-tighter text-white leading-[1.05] mb-4">
            <SplitReveal as="span" className="block">
              À partir de 500 €
            </SplitReveal>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base text-white/55 leading-relaxed"
          >
            Création + abonnement mensuel tout inclus. Pas d'engagement caché,
            pas de surprise sur la facture.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1], delay: 0.2 }}
        >
          <TiltCard intensity={6} className="max-w-3xl mx-auto">
            <GlowCard customSize glowColor="duo" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                <div className="md:border-r md:border-white/[0.08] md:pr-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-cyan-200/65 font-medium">
                      Création
                    </p>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-cyan-300/10 border border-cyan-300/20 text-[9px] uppercase tracking-[0.2em] text-cyan-200/85 font-medium">
                      Site vitrine · 1 page
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-4xl font-bold tracking-tighter text-white">
                      <CountUp value={450} duration={1600} />
                    </span>
                    <span className="text-2xl text-cyan-200/60">€</span>
                  </div>
                  <p className="text-xs text-white/50 mb-2">
                    Paiement unique à la commande
                  </p>
                  <p className="text-[11px] text-cyan-200/70 mb-5 leading-snug">
                    Tarif pour un site vitrine d&apos;une page. Pour un site
                    multi-pages ou plus complexe, devis sur mesure.
                  </p>
                  <ul className="space-y-2.5">
                    {[
                      "Conception sur mesure",
                      "Design premium responsive",
                      "Optimisation SEO complète",
                      "Mise en ligne incluse",
                      "Formation à l'usage",
                    ].map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-white/70"
                      >
                        <Check
                          weight="bold"
                          className="size-3.5 mt-1 text-cyan-300 shrink-0"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:pl-2">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-orange-300/70 font-medium mb-3">
                    Abonnement
                  </p>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-4xl font-bold tracking-tighter text-white">
                      <CountUp value={49.99} duration={1600} decimals={2} />
                    </span>
                    <span className="text-sm text-orange-300/70">€/mois</span>
                  </div>
                  <p className="text-xs text-white/50 mb-5">
                    Sans engagement, résiliable à tout moment
                  </p>
                  <ul className="space-y-2.5">
                    {[
                      "Hébergement haute performance",
                      "Maintenance & mises à jour",
                      "Sauvegardes automatiques",
                      "Support technique direct",
                      "Modifications mineures incluses",
                    ].map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-white/70"
                      >
                        <Check
                          weight="bold"
                          className="size-3.5 mt-1 text-orange-300 shrink-0"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-white/50">
                  TVA non applicable · art. 293 B du CGI
                </p>
                <Link
                  href="/devis"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-orange-500 text-white text-sm font-semibold tracking-wide hover:from-cyan-400 hover:to-orange-400 transition-all hover:-translate-y-px shadow-[0_8px_24px_-8px_rgba(6,182,212,0.55)]"
                >
                  Demander un devis
                  <ArrowRight
                    weight="bold"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </GlowCard>
          </TiltCard>
        </motion.div>
      </section>

      {/* PROCESS — Horizontal scroll pinné */}
      <section id="process" className="relative z-10 pt-32 pb-12">
        <div className="max-w-2xl mb-20 text-center mx-auto px-6">
          <h2 className="text-3xl md:text-3xl font-bold tracking-tighter text-white leading-[1.05] mb-4">
            <SplitReveal as="span" className="block">
              Du brief à la mise en ligne,
            </SplitReveal>
            <SplitReveal
              as="span"
              delay={0.2}
              className="block bg-gradient-to-r from-cyan-300 to-orange-400 bg-clip-text text-transparent italic font-light"
            >
              en 4 étapes.
            </SplitReveal>
          </h2>
        </div>

        <HorizontalScroll distance={4}>
          {/* Spacer at start to allow first card to come from far right */}
          <div className="shrink-0 w-[20vw]" aria-hidden />

          {processSteps.map((step, i) => {
            const palette = i % 2 === 0
              ? {
                  num: "from-cyan-300 to-cyan-500",
                  border: "border-cyan-300/20 hover:border-cyan-200/40",
                  badge: "text-cyan-300/70",
                  glow: "bg-cyan-400/10",
                }
              : {
                  num: "from-orange-300 to-orange-500",
                  border: "border-orange-300/20 hover:border-orange-200/40",
                  badge: "text-orange-300/70",
                  glow: "bg-orange-400/10",
                }
            return (
              <div
                key={step.n}
                className={`shrink-0 w-[80vw] md:w-[640px] h-[60vh] md:h-[420px] relative rounded-[20px] border ${palette.border} bg-black/45 backdrop-blur-md p-10 md:p-16 flex flex-col justify-between overflow-hidden transition-colors`}
              >
                {/* Big number background */}
                <div
                  aria-hidden
                  className={`absolute -right-4 -top-12 select-none pointer-events-none text-[200px] md:text-[280px] font-bold leading-none tracking-tighter bg-gradient-to-br ${palette.num} bg-clip-text text-transparent opacity-20`}
                >
                  {step.n}
                </div>

                {/* Glow blob */}
                <div
                  aria-hidden
                  className={`absolute -bottom-32 -left-32 w-[360px] h-[360px] rounded-full blur-3xl ${palette.glow}`}
                />

                <div className="relative">
                  <p
                    className={`text-[10px] font-mono mb-4 tracking-[0.3em] ${palette.badge}`}
                  >
                    ÉTAPE {step.n} / 04
                  </p>
                  <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tighter leading-[1.05] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-base md:text-lg text-white/60 leading-relaxed max-w-md">
                    {step.desc}
                  </p>
                </div>

                <div className="relative flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-mono text-white/35">
                  <span
                    className={`size-1.5 rounded-full ${
                      i % 2 === 0 ? "bg-cyan-300" : "bg-orange-300"
                    } animate-pulse`}
                  />
                  <span>{i < 3 ? `Suivant : ${processSteps[i + 1].title}` : "Site en ligne ✦"}</span>
                </div>
              </div>
            )
          })}

          {/* Final card — closing CTA */}
          <div className="shrink-0 w-[80vw] md:w-[520px] h-[60vh] md:h-[420px] relative rounded-[20px] border border-white/[0.08] bg-gradient-to-br from-cyan-500/15 via-black/40 to-orange-500/15 backdrop-blur-md p-10 md:p-16 flex flex-col justify-center items-start overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] bg-[radial-gradient(circle_at_30%_30%,rgba(6,182,212,0.3),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(249,115,22,0.25),transparent_60%)]"
            />
            <p className="relative text-[10px] font-mono mb-4 tracking-[0.3em] text-white/50">
              FIN DU PROCESS
            </p>
            <h3 className="relative text-2xl md:text-3xl font-bold text-white tracking-tighter leading-[1.05] mb-5">
              On démarre
              <br />
              <span className="bg-gradient-to-r from-cyan-300 to-orange-400 bg-clip-text text-transparent italic font-light">
                votre projet ?
              </span>
            </h3>
            <Link
              href="/devis"
              className="relative group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-orange-500 text-white text-sm font-semibold tracking-wide hover:from-cyan-400 hover:to-orange-400 transition-all hover:-translate-y-px shadow-[0_8px_24px_-8px_rgba(6,182,212,0.55)]"
            >
              Devis gratuit
              <ArrowRight
                weight="bold"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="shrink-0 w-[20vw]" aria-hidden />
        </HorizontalScroll>
      </section>

    </>
  )
}

