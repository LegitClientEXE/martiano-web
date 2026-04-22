"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "@phosphor-icons/react"

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-[#050505] py-20 px-4 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-white/30 hover:text-white/60 transition-colors mb-10"
        >
          <ArrowLeft weight="bold" className="size-3.5" />
          Retour à l&apos;accueil
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
          Mentions légales
        </h1>
        <p className="text-sm text-white/25 mb-12 font-mono">
          Dernière mise à jour : 22 avril 2026
        </p>

        <div className="space-y-10 text-sm text-white/40 leading-relaxed">
          {/* Éditeur */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              1. Éditeur du site
            </h2>
            <div className="space-y-1.5">
              <p>Le site <span className="text-white/60">martianoweb.fr</span> est édité par :</p>
              <p className="text-white/60 font-medium">Axel Martin</p>
              <p>Entrepreneur individuel</p>
              <p>SIRET : 103 990 883 00011</p>
              <p>SIREN : 103 990 883</p>
              <p>Code APE : 62.01Z — Programmation informatique</p>
              <p>Siège social : 4 Rue des Fleurs, 57300 Hagondange, France</p>
              <p>Téléphone : +352 661 783 512</p>
              <p>
                Email :{" "}
                <a href="mailto:Martianoweb@outlook.fr" className="text-emerald-400/60 hover:text-emerald-400 transition-colors">
                  Martianoweb@outlook.fr
                </a>
              </p>
              <p>Directeur de la publication : Axel Martin</p>
            </div>
          </section>

          {/* TVA */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              2. TVA
            </h2>
            <p>
              TVA non applicable, article 293 B du Code général des impôts
              (régime de la franchise en base de TVA).
            </p>
          </section>

          {/* Hébergeur */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              3. Hébergeur
            </h2>
            <div className="space-y-1.5">
              <p className="text-white/60 font-medium">Vercel Inc.</p>
              <p>340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis</p>
              <p>
                Site web :{" "}
                <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400/60 hover:text-emerald-400 transition-colors">
                  vercel.com
                </a>
              </p>
            </div>
          </section>

          {/* Propriété intellectuelle */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              4. Propriété intellectuelle
            </h2>
            <p>
              L&apos;ensemble du contenu de ce site (textes, images, logos, éléments graphiques,
              design) est la propriété exclusive de MartianoWeb / Axel Martin, sauf mention
              contraire. Toute reproduction, représentation ou diffusion, en tout ou partie,
              du contenu de ce site sans autorisation expresse est interdite et constituerait
              une contrefaçon sanctionnée par les articles L.335-2 et suivants du Code de la
              propriété intellectuelle.
            </p>
          </section>

          {/* Responsabilité */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              5. Limitation de responsabilité
            </h2>
            <p>
              MartianoWeb s&apos;efforce de fournir des informations aussi précises que possible
              sur le site. Toutefois, il ne pourra être tenu responsable des omissions, des
              inexactitudes et des carences dans la mise à jour, qu&apos;elles soient de son fait
              ou du fait de tiers partenaires qui lui fournissent ces informations.
            </p>
          </section>

          {/* Liens hypertextes */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              6. Liens hypertextes
            </h2>
            <p>
              Le site peut contenir des liens hypertextes vers d&apos;autres sites.
              MartianoWeb décline toute responsabilité quant au contenu de ces sites
              tiers et aux éventuels préjudices qui pourraient en résulter.
            </p>
          </section>

          {/* Droit applicable */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              7. Droit applicable
            </h2>
            <p>
              Les présentes mentions légales sont soumises au droit français.
              En cas de litige, et après échec de toute tentative de recherche
              d&apos;une solution amiable, les tribunaux français seront compétents
              pour connaître de ce litige.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
