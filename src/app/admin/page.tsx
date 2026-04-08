"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Check,
  Trash,
  Plus,
  Circle,
  PaperPlaneTilt,
  CreditCard,
  Clock,
  WarningCircle,
  Envelope,
} from "@phosphor-icons/react"

const initialClients = [
  {
    id: 1,
    name: "Camille Renard",
    company: "Atelier Boreal",
    email: "c.renard@atelierboreal.fr",
    plan: "500 EUR + 49.99/mois",
    status: "actif" as const,
    since: "2024-11-15",
    nextPayment: "2025-05-15",
  },
  {
    id: 2,
    name: "Thomas Wielgosz",
    company: "Wielgosz Consulting",
    email: "thomas@wielgosz.lu",
    plan: "500 EUR + 49.99/mois",
    status: "actif" as const,
    since: "2024-09-03",
    nextPayment: "2025-05-03",
  },
  {
    id: 3,
    name: "Nadia Ferenczi",
    company: "Maison Ferenczi",
    email: "nadia@maisonferenczi.com",
    plan: "500 EUR + 49.99/mois",
    status: "en_attente" as const,
    since: "2025-04-06",
    nextPayment: "-",
  },
  {
    id: 4,
    name: "Lucas Brenner",
    company: "Brenner Immo",
    email: "l.brenner@brennerimmo.lu",
    plan: "500 EUR + 49.99/mois",
    status: "impaye" as const,
    since: "2024-06-22",
    nextPayment: "2025-04-22",
  },
]

const initialMessages = [
  {
    id: 1,
    from: "Camille Renard",
    company: "Atelier Boreal",
    message: "Bonjour, serait-il possible d'ajouter une page portfolio avec une galerie d'images ? Merci.",
    date: "2025-04-08 14:23",
    read: false,
  },
  {
    id: 2,
    from: "Thomas Wielgosz",
    company: "Wielgosz Consulting",
    message: "J'aimerais modifier le texte de la page d'accueil et mettre a jour mon numero de telephone.",
    date: "2025-04-07 09:41",
    read: false,
  },
  {
    id: 3,
    from: "Lucas Brenner",
    company: "Brenner Immo",
    message: "Pouvez-vous ajouter un formulaire d'estimation en ligne sur le site ?",
    date: "2025-04-05 16:12",
    read: true,
  },
]

const initialTodos = [
  { id: 1, text: "Deployer le site Atelier Boreal", done: false },
  { id: 2, text: "Renouveler le SSL de Wielgosz Consulting", done: false },
  { id: 3, text: "Envoyer la facture avril a Brenner Immo", done: true },
  { id: 4, text: "Mettre a jour les plugins WordPress Maison Ferenczi", done: false },
]

const statusConfig = {
  actif: { label: "Actif", color: "bg-emerald-400", textColor: "text-emerald-400" },
  en_attente: { label: "En attente", color: "bg-amber-400", textColor: "text-amber-400" },
  impaye: { label: "Impaye", color: "bg-red-400", textColor: "text-red-400" },
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.32, 0.72, 0, 1] as const },
  }),
}

export default function AdminDashboard() {
  const [clients] = useState(initialClients)
  const [messages, setMessages] = useState(initialMessages)
  const [todos, setTodos] = useState(initialTodos)
  const [newTodo, setNewTodo] = useState("")

  const markAsRead = (id: number) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: true } : m))
    )
  }

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  const addTodo = () => {
    if (!newTodo.trim()) return
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: newTodo.trim(), done: false },
    ])
    setNewTodo("")
  }

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const unreadCount = messages.filter((m) => !m.read).length

  return (
    <div className="p-6 md:p-10 space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
      >
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tighter text-white mb-1">
          Tableau de bord
        </h1>
        <p className="text-sm text-white/30">
          Gerez vos clients, messages et taches.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {[
          { label: "Clients actifs", value: clients.filter((c) => c.status === "actif").length.toString(), icon: CreditCard },
          { label: "En attente", value: clients.filter((c) => c.status === "en_attente").length.toString(), icon: Clock },
          { label: "Impayes", value: clients.filter((c) => c.status === "impaye").length.toString(), icon: WarningCircle },
          { label: "Messages non lus", value: unreadCount.toString(), icon: Envelope },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5"
          >
            <stat.icon weight="duotone" className="size-5 text-emerald-400/60 mb-3" />
            <div className="text-2xl font-extrabold tracking-tighter text-white font-mono">
              {stat.value}
            </div>
            <div className="text-[11px] text-white/30 mt-1">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      <section id="abonnements">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          <h2 className="text-lg font-semibold tracking-tight text-white mb-4">
            Abonnements
          </h2>
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
            <div className="hidden md:grid grid-cols-[1fr_1fr_1fr_120px_120px] gap-4 px-5 py-3 border-b border-white/[0.06] text-[10px] uppercase tracking-[0.15em] font-mono text-white/25">
              <span>Client</span>
              <span>Email</span>
              <span>Formule</span>
              <span>Statut</span>
              <span>Prochain paiement</span>
            </div>
            {clients.map((client, i) => {
              const status = statusConfig[client.status]
              return (
                <motion.div
                  key={client.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_120px_120px] gap-2 md:gap-4 px-5 py-4 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors duration-300"
                >
                  <div>
                    <div className="text-sm font-medium text-white">{client.name}</div>
                    <div className="text-[11px] text-white/25">{client.company}</div>
                  </div>
                  <div className="text-sm text-white/40 hidden md:block self-center">{client.email}</div>
                  <div className="text-xs text-white/30 font-mono self-center">{client.plan}</div>
                  <div className="self-center">
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${status.color}`} />
                      <span className={`text-xs ${status.textColor}`}>{status.label}</span>
                    </span>
                  </div>
                  <div className="text-xs text-white/25 font-mono self-center">{client.nextPayment}</div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      <section id="messages">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          <h2 className="text-lg font-semibold tracking-tight text-white mb-4">
            Messages clients
            {unreadCount > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500 text-[10px] font-bold text-[#050505]">
                {unreadCount}
              </span>
            )}
          </h2>
          <div className="space-y-3">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  className={`rounded-2xl border p-5 transition-colors duration-300 cursor-pointer ${
                    msg.read
                      ? "border-white/[0.04] bg-white/[0.01]"
                      : "border-emerald-500/15 bg-emerald-500/[0.03]"
                  }`}
                  onClick={() => markAsRead(msg.id)}
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <span className="text-sm font-medium text-white">{msg.from}</span>
                      <span className="text-xs text-white/20 ml-2">{msg.company}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {!msg.read && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      )}
                      <span className="text-[10px] text-white/15 font-mono">{msg.date}</span>
                    </div>
                  </div>
                  <p className="text-sm text-white/45 leading-relaxed">
                    {msg.message}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      <section id="todo">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          <h2 className="text-lg font-semibold tracking-tight text-white mb-4">
            To-do
          </h2>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="Ajouter une tache..."
              className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
            />
            <button
              onClick={addTodo}
              className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#050505] hover:bg-emerald-400 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              <Plus weight="bold" className="size-4" />
            </button>
          </div>

          <div className="space-y-2">
            <AnimatePresence>
              {todos.map((todo) => (
                <motion.div
                  key={todo.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 group"
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className="shrink-0"
                  >
                    {todo.done ? (
                      <Check weight="bold" className="size-4 text-emerald-400" />
                    ) : (
                      <Circle weight="regular" className="size-4 text-white/20 hover:text-white/40 transition-colors" />
                    )}
                  </button>
                  <span
                    className={`flex-1 text-sm transition-colors duration-300 ${
                      todo.done ? "text-white/20 line-through" : "text-white/60"
                    }`}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Trash weight="regular" className="size-4 text-white/15 hover:text-red-400 transition-colors" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      <div className="h-10" />
    </div>
  )
}
