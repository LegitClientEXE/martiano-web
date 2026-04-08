"use client"

import { motion } from "framer-motion"
import { Lock, Envelope, ArrowRight, ShieldCheck, User } from "@phosphor-icons/react"
import Link from "next/link"

export function LoginSection() {
  return (
    <section id="login" className="relative z-10 py-32 md:py-40">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          >
            <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-medium text-white/40 mb-4">
              Espace client
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter leading-[0.95] text-white mb-6 max-w-md">
              Gerez votre projet
              <br />
              <span className="text-white/30">en toute autonomie.</span>
            </h2>
            <p className="text-base text-white/40 leading-relaxed max-w-[50ch]">
              Suivez l'avancement de votre site, echangez avec votre developpeur,
              et accedez a vos factures depuis un espace dedie et securise.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.32, 0.72, 0, 1],
            }}
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-1.5">
              <div className="rounded-[calc(2rem-0.375rem)] bg-[#0a0a0a] p-8 md:p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                <div className="flex items-center gap-2 mb-8">
                  <Lock weight="duotone" className="size-5 text-emerald-400" />
                  <span className="text-sm font-semibold text-white">
                    Connexion
                  </span>
                </div>

                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-white/50 uppercase tracking-[0.1em]">
                      Adresse e-mail
                    </label>
                    <div className="relative">
                      <Envelope
                        weight="regular"
                        className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-white/20"
                      />
                      <input
                        type="email"
                        placeholder="vous@entreprise.fr"
                        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-white/50 uppercase tracking-[0.1em]">
                      Mot de passe
                    </label>
                    <div className="relative">
                      <Lock
                        weight="regular"
                        className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-white/20"
                      />
                      <input
                        type="password"
                        placeholder="Votre mot de passe"
                        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                      />
                      <div className="w-4 h-4 rounded border border-white/10 bg-white/[0.03] peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-colors flex items-center justify-center">
                        <svg
                          className="w-2.5 h-2.5 text-[#050505] opacity-0 peer-checked:opacity-100"
                          viewBox="0 0 12 12"
                          fill="none"
                        >
                          <path
                            d="M2 6l3 3 5-5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <span className="text-xs text-white/30">
                        Rester connecte
                      </span>
                    </label>
                    <button
                      type="button"
                      className="text-xs text-emerald-400/60 hover:text-emerald-400 transition-colors"
                    >
                      Mot de passe oublie ?
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 w-full rounded-full bg-emerald-500 py-3.5 text-sm font-semibold text-[#050505] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-emerald-400 active:scale-[0.98] mt-4"
                  >
                    Se connecter
                    <ArrowRight weight="bold" className="size-4" />
                  </button>
                </form>

                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/[0.06]">
                  <Link
                    href="/client"
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] py-2.5 text-xs text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <User weight="duotone" className="size-3.5" />
                    Espace client
                  </Link>
                  <Link
                    href="/admin"
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] py-2.5 text-xs text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <ShieldCheck weight="duotone" className="size-3.5" />
                    Espace admin
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
