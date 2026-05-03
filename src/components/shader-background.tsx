"use client"

import { MeshGradient } from "@paper-design/shaders-react"
import { usePathname } from "next/navigation"
import { FloatingPathsOverlay } from "@/components/effects/floating-paths"

export function ShaderBackground() {
  const pathname = usePathname()
  const isHome = pathname === "/"

  return (
    <>
      <svg className="absolute inset-0 w-0 h-0" aria-hidden>
        <defs>
          <filter id="glass-effect" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence baseFrequency="0.005" numOctaves="1" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.3" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0.02
                      0 1 0 0 0.02
                      0 0 1 0 0.05
                      0 0 0 0.9 0"
              result="tint"
            />
          </filter>
          <filter id="text-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div className="shader-canvas-fixed" aria-hidden>
        <MeshGradient
          className="absolute inset-0 w-full h-full"
          colors={["#000000", "#06b6d4", "#0891b2", "#164e63", "#f97316"]}
          speed={isHome ? 0.3 : 0}
        />
        <MeshGradient
          className="absolute inset-0 w-full h-full opacity-60"
          colors={["#000000", "#ffffff", "#06b6d4", "#f97316"]}
          speed={isHome ? 0.2 : 0}
          {...({ wireframe: "true" } as Record<string, string>)}
        />
      </div>
      <FloatingPathsOverlay />
      {!isHome && <div className="smoke-vignette" aria-hidden />}
    </>
  )
}
