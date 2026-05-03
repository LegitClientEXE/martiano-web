"use client"

import { AnimatePresence, motion } from "framer-motion"
import { usePathname } from "next/navigation"
import { ReactNode } from "react"

const directions = {
  default: {
    initial: { opacity: 0, y: 80, filter: "blur(16px)", scale: 0.98 },
    animate: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1 },
    exit: { opacity: 0, y: -60, filter: "blur(16px)", scale: 1.02 },
  },
  fromLeft: {
    initial: { opacity: 0, x: -120, filter: "blur(20px)", rotate: -1 },
    animate: { opacity: 1, x: 0, filter: "blur(0px)", rotate: 0 },
    exit: { opacity: 0, x: 120, filter: "blur(20px)", rotate: 1 },
  },
  fromRight: {
    initial: { opacity: 0, x: 120, filter: "blur(20px)", rotate: 1 },
    animate: { opacity: 1, x: 0, filter: "blur(0px)", rotate: 0 },
    exit: { opacity: 0, x: -120, filter: "blur(20px)", rotate: -1 },
  },
  zoom: {
    initial: { opacity: 0, scale: 0.88, filter: "blur(24px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: { opacity: 0, scale: 1.08, filter: "blur(24px)" },
  },
  fromTop: {
    initial: { opacity: 0, y: -100, filter: "blur(20px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    exit: { opacity: 0, y: 100, filter: "blur(20px)" },
  },
}

const routeMap: Record<string, keyof typeof directions> = {
  "/": "zoom",
  "/devis": "fromRight",
  "/mentions-legales": "fromLeft",
  "/politique-de-confidentialite": "fromTop",
  "/cgv": "default",
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const variant = routeMap[pathname] ?? "default"
  const config = directions[variant]

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={config.initial}
        animate={config.animate}
        exit={config.exit}
        transition={{
          duration: 1.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="page-content min-h-[100dvh] flex flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
