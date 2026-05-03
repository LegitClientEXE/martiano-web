"use client"

import { useState, FormEvent } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, ArrowRight, EnvelopeSimple, Check } from "@phosphor-icons/react"

const projectTypes = [
  { value: "vitrine", label: "Site vitrine" },
  { value: "landing", label: "Landing page" },
  { value: "portfolio", label: "Portfolio" },
  { value: "ecommerce", label: "E-commerce léger" },
  { value: "autre", label: "Autre" },
]

export default function DevisPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
    type: "vitrine",
    budget: "",
    description: "",
  })

  const onChange = (k: keyof typeof form, v: string) =>
    setForm((prev) => ({ ...prev, [k]: v }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Demande de devis — ${form.nom}`)
    const body = encodeURIComponent(
      `Nom : ${form.nom}\nEmail : ${form.email}\nTéléphone : ${form.telephone || "—"}\nType de projet : ${form.type}\nBudget envisagé : ${form.budget || "—"}\n\nProjet :\n${form.description}`,
    )
    window.location.href = `mailto:Martianoweb@outlook.fr?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <div className="min-h-[100dvh] py-32 px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white/80 transition-colors mb-10"
        >
          <ArrowLeft weight="bold" className="size-3.5" />
          Retour à l&apos;accueil
        </Link>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-300/10 border border-cyan-300/15 text-[10px] uppercase tracking-[0.25em] text-cyan-200/80 mb-6">
          Devis gratuit · réponse sous 24h
        </span>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white leading-[1.05] mb-5">
          Parlez-nous de
          <br />
          <span className="bg-gradient-to-br from-cyan-500 to-orange-500 bg-clip-text text-transparent">
            votre projet.
          </span>
        </h1>
        <p className="text-base text-white/55 leading-relaxed mb-3 max-w-lg">
          Quelques infos pour démarrer. Pas d&apos;engagement, pas de rendez-vous
          téléphonique forcé. Une vraie réponse écrite sous 24h.
        </p>
        <p className="text-xs text-cyan-200/60 leading-relaxed mb-12 max-w-lg">
          Le bouton ci-dessous ouvre votre application mail avec le message
          déjà pré-rempli, prêt à être envoyé à
          <span className="text-cyan-200"> Martianoweb@outlook.fr</span>.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-orange-300/20 bg-stone-950/40 backdrop-blur-md p-8 text-center"
          >
            <div className="size-12 rounded-full bg-cyan-300/15 border border-cyan-300/25 flex items-center justify-center mx-auto mb-5">
              <Check weight="bold" className="size-5 text-cyan-200" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Votre application mail vient de s&apos;ouvrir
            </h2>
            <p className="text-sm text-white/55 leading-relaxed">
              Vérifiez votre brouillon — votre demande est prête à être envoyée
              à <span className="text-cyan-200">Martianoweb@outlook.fr</span>.
              Cliquez simplement sur «&nbsp;Envoyer&nbsp;» dans votre boîte mail.
            </p>
            <p className="text-xs text-white/40 mt-4">
              Si rien ne s&apos;est ouvert,{" "}
              <a
                href="mailto:Martianoweb@outlook.fr"
                className="text-cyan-200 hover:text-cyan-100 underline underline-offset-2"
              >
                cliquez ici pour écrire directement
              </a>
              .
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="space-y-6 rounded-2xl border border-cyan-200/[0.08] bg-stone-950/40 backdrop-blur-md p-6 md:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field
                label="Nom"
                value={form.nom}
                onChange={(v) => onChange("nom", v)}
                required
                placeholder="Votre nom"
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => onChange("email", v)}
                required
                placeholder="vous@example.fr"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field
                label="Téléphone (optionnel)"
                type="tel"
                value={form.telephone}
                onChange={(v) => onChange("telephone", v)}
                placeholder="+33 ..."
              />
              <Field
                label="Budget envisagé (optionnel)"
                value={form.budget}
                onChange={(v) => onChange("budget", v)}
                placeholder="Ex : 500-1000 €"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-cyan-200/60 font-medium">
                Type de projet
              </label>
              <div className="flex flex-wrap gap-2">
                {projectTypes.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => onChange("type", t.value)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      form.type === t.value
                        ? "bg-gradient-to-br from-cyan-500 to-orange-500 text-white"
                        : "bg-white/[0.04] text-white/60 hover:bg-white/[0.08] hover:text-white/90 border border-cyan-200/10"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-cyan-200/60 font-medium">
                Décrivez votre projet
              </label>
              <textarea
                value={form.description}
                onChange={(e) => onChange("description", e.target.value)}
                required
                rows={5}
                placeholder="Public visé, fonctionnalités souhaitées, références d'inspiration, contraintes…"
                className="w-full px-4 py-3 rounded-xl bg-stone-950/50 border border-cyan-200/10 text-white placeholder:text-white/25 focus:outline-none focus:border-cyan-300/40 focus:bg-stone-950/60 transition-all text-sm leading-relaxed resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-br from-cyan-500 to-orange-500 text-white text-sm font-semibold tracking-wide hover:from-cyan-400 hover:to-orange-400 transition-all hover:-translate-y-px shadow-[0_8px_24px_-8px_rgba(255,140,66,0.5)]"
              >
                <EnvelopeSimple weight="bold" className="size-4" />
                Préparer mon email
                <ArrowRight
                  weight="bold"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </button>
              <a
                href="mailto:Martianoweb@outlook.fr"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/[0.03] hover:bg-white/[0.06] border border-cyan-200/15 text-white/80 text-sm font-medium transition-all"
              >
                <EnvelopeSimple weight="bold" className="size-4" />
                Email direct
              </a>
            </div>

            <p className="text-[11px] text-white/30 leading-relaxed pt-3 border-t border-cyan-200/[0.06]">
              Vos données sont uniquement utilisées pour répondre à votre demande.
              Conformément au RGPD, vous pouvez demander leur suppression à tout
              moment. Voir{" "}
              <Link
                href="/politique-de-confidentialite"
                className="text-cyan-200/60 hover:text-cyan-100 underline underline-offset-2"
              >
                la politique de confidentialité
              </Link>
              .
            </p>
          </form>
        )}
      </motion.div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
  placeholder?: string
}) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] uppercase tracking-[0.2em] text-cyan-200/60 font-medium">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl bg-stone-950/50 border border-cyan-200/10 text-white placeholder:text-white/25 focus:outline-none focus:border-cyan-300/40 focus:bg-stone-950/60 transition-all text-sm"
      />
    </div>
  )
}
