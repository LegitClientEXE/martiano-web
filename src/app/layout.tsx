import type { Metadata } from "next"
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google"
import "./globals.css"
import { ShaderBackground } from "@/components/shader-background"
import { PageTransition } from "@/components/page-transition"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ScrollProgress } from "@/components/effects/scroll-progress"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.martianoweb.fr"),
  title: {
    default: "MartianoWeb — Sites sur mesure livrés en 48h",
    template: "%s · MartianoWeb",
  },
  description:
    "Création de sites internet sur mesure. À partir de 500 € (450 € + 49,99 €/mois). Livraison en 48h, hébergement et maintenance inclus.",
  openGraph: {
    title: "MartianoWeb — Sites sur mesure livrés en 48h",
    description:
      "Création de sites internet sur mesure. À partir de 500 € tout compris.",
    type: "website",
    locale: "fr_FR",
    url: "https://www.martianoweb.fr",
    siteName: "MartianoWeb",
  },
  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} dark antialiased`}
    >
      <body className="min-h-dvh bg-background text-foreground font-sans selection:bg-orange-400/25 selection:text-orange-100 overflow-x-hidden">
        <SmoothScroll>
          <ScrollProgress />
          <ShaderBackground />
          <Nav />
          <PageTransition>
            <main className="flex-1">{children}</main>
            <Footer />
          </PageTransition>
        </SmoothScroll>
      </body>
    </html>
  )
}
