"use client"

import { ReactNode } from "react"

// Lenis désactivé — créait un effet de "drift" qui ramenait l'utilisateur
// en arrière quand il s'arrêtait. Scroll natif du navigateur restauré.
export function SmoothScroll({ children }: { children: ReactNode }) {
  return <>{children}</>
}
