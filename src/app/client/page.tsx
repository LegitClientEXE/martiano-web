"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Check,
  PaperPlaneTilt,
  Clock,
  CalendarBlank,
  ShieldCheck,
  Globe,
  HardDrives,
  Headset,
} from "@phosphor-icons/react"

const subscriptionData = {
  plan: "Site web professionnel",
  price: "49.99 EUR/mois",
  status: "actif" as const,
  startDate: "15 novembre 2024",
  nextPayment: "15 mai 2025",
  domain: "atelierboreal.fr",
  features: [
    { icon: Globe, label: "Nom de domaine inclus", detail: "atelierboreal.fr" },
    { icon: ShieldCheck, label: "Certificat SSL actif", detail: "Expire le 14 nov. 2025" },
    { icon: HardDrives, label: "Hebergement haute dispo", detail: "99.98% uptime" },
    { icon: Headset, label: "Support prioritaire", detail: "Reponse sous 24h" },
  ],
}

type RequestStatus = "en_cours" | "termine" | "envoye"

interface ClientRequest {
  id: number
  message: string
  date: string
  status: RequestStatus
  reply: string | null
}

const initialRequests: ClientRequest[] = [
  {
    id: 1,
    message: "J'aimerais ajouter une page portfolio avec galerie d'images.",
    date: "2025-04-08 14:23",
    status: "en_cours",
    reply: "Bien recu, je m'en occupe aujourd'hui. Le rendu sera pret avant 18h.",
  },
  {
    id: 2,
    message: "Pouvez-vous mettre a jour le numero de telephone dans le footer ?",
    date: "2025-03-22 10:15",
    status: "termine",
    reply: "C'est fait, le numero a ete mis a jour et le site est en ligne.",
  },
]

const statusConfig = {
  en_cours: { label: "En cours", color: "bg-amber-400", textColor: "text-amber-400" },
  termine: { label: "Termine", color: "bg-emerald-400", textColor: "text-emerald-400" },
  envoye: { label: "Envoye", color: "bg-blue-400", textColor: "text-blue-400" },
}

export default function ClientDashboard() {
  const [requests, setRequests] = useState(initialRequests)
  const [newMessage, setNewMessage] = useState("")
  const [sending, setSending] = useState(false)

  const sendMessage = () => {
    if (!newMessage.trim()) return
    setSending(true)
    setTimeout(() => {
      setRequests((prev) => [
        {
          id: Date.now(),
          message: newMessage.trim(),
          date: new Date().toISOString().slice(0, 16).replace("T", " "),
          status: "envoye" as const,
          reply: null,
        },
        ...prev,
      ])
      setNewMessage("")
      setSending(false)
    }, 600)
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-10 space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
      >
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tighter text-white mb-1">
          Bonjour, Camille
        </h1>
        <p className="text-sm text-white/30">
          Gerez votre abonnement et envoyez vos demandes.
        </p>
      </motion.div>

      <section id="abonnement">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          <h2 className="text-lg font-semibold tracking-tight text-white mb-4">
            Mon abonnement
          </h2>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
            <div className="rounded-[calc(1rem-0.375rem)] bg-[#0a0a0a]/90 p-6 md:p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 pb-6 border-b border-white/[0.06]">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base font-semibold text-white">{subscriptionData.plan}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-medium text-emerald-400 uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Actif
                    </span>
                  </div>
                  <span className="text-xs text-white/25 font-mono">{subscriptionData.domain}</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-extrabold tracking-tighter text-white">
                    {subscriptionData.price}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-3 rounded-xl bg-white/[0.02] border border-white/[0.06] px-4 py-3">
                  <CalendarBlank weight="duotone" className="size-4 text-white/25 shrink-0" />
                  <div>
                    <div className="text-[10px] text-white/25 uppercase tracking-wider">Debut</div>
                    <div className="text-xs text-white/50">{subscriptionData.startDate}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-white/[0.02] border border-white/[0.06] px-4 py-3">
                  <Clock weight="duotone" className="size-4 text-white/25 shrink-0" />
                  <div>
                    <div className="text-[10px] text-white/25 uppercase tracking-wider">Prochain paiement</div>
                    <div className="text-xs text-white/50">{subscriptionData.nextPayment}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {subscriptionData.features.map((feature) => (
                  <div key={feature.label} className="flex items-start gap-3 py-2">
                    <feature.icon weight="duotone" className="size-4 text-emerald-400/50 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-sm text-white/50">{feature.label}</div>
                      <div className="text-[11px] text-white/20 font-mono">{feature.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="demandes">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          <h2 className="text-lg font-semibold tracking-tight text-white mb-4">
            Envoyer une demande
          </h2>

          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 mb-6">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Decrivez votre demande... (modification, ajout de page, question technique, etc.)"
              rows={3}
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10 resize-none mb-3"
            />
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/15 font-mono">
                Reponse sous 24h
              </span>
              <button
                onClick={sendMessage}
                disabled={!newMessage.trim() || sending}
                className="flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-[#050505] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-emerald-400 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
              >
                {sending ? "Envoi..." : "Envoyer"}
                <PaperPlaneTilt weight="bold" className="size-4" />
              </button>
            </div>
          </div>

          <h3 className="text-sm font-medium text-white/40 mb-3">
            Historique des demandes
          </h3>
          <div className="space-y-3">
            <AnimatePresence>
              {requests.map((req, i) => {
                const status = statusConfig[req.status]
                return (
                  <motion.div
                    key={req.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { delay: i * 0.05, duration: 0.4, ease: [0.32, 0.72, 0, 1] },
                    }}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5"
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <p className="text-sm text-white/60 leading-relaxed flex-1">
                        {req.message}
                      </p>
                      <span className="inline-flex items-center gap-1.5 shrink-0">
                        <span className={`w-1.5 h-1.5 rounded-full ${status.color}`} />
                        <span className={`text-[11px] ${status.textColor}`}>{status.label}</span>
                      </span>
                    </div>
                    <div className="text-[10px] text-white/15 font-mono mb-2">{req.date}</div>
                    {req.reply && (
                      <div className="mt-3 pt-3 border-t border-white/[0.04]">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Check weight="bold" className="size-3 text-emerald-400" />
                          <span className="text-[10px] text-emerald-400/60 uppercase tracking-wider font-mono">
                            Reponse MartianoWeb
                          </span>
                        </div>
                        <p className="text-sm text-white/40 leading-relaxed">
                          {req.reply}
                        </p>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      <div className="h-10" />
    </div>
  )
}
