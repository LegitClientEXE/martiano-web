import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "MartianoWeb — Votre site en ligne en 24h",
  description:
    "Sites web professionnels, rapides et sur-mesure. 500\u20ac tout compris, livr\u00e9 en 24 heures. H\u00e9bergement et maintenance inclus pour 49\u20ac/mois.",
  openGraph: {
    title: "MartianoWeb — Votre site en ligne en 24h",
    description:
      "Sites web professionnels, rapides et sur-mesure. 500\u20ac tout compris.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-[#050505] text-white font-sans selection:bg-emerald-500/20 selection:text-emerald-200">
        {children}
      </body>
    </html>
  )
}
