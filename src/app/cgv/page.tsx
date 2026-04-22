"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "@phosphor-icons/react"

export default function CGV() {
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
          Conditions Générales de Vente
        </h1>
        <p className="text-sm text-white/25 mb-12 font-mono">
          Dernière mise à jour : 22 avril 2026
        </p>

        <div className="space-y-10 text-sm text-white/40 leading-relaxed">
          {/* Article 1 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 1 — Objet
            </h2>
            <p>
              Les présentes Conditions Générales de Vente (CGV) régissent les relations
              contractuelles entre MartianoWeb, micro-entreprise exploitée par Axel Martin
              (SIRET : 103 990 883 00011), ci-après « le Prestataire », et toute personne
              physique ou morale souhaitant bénéficier de ses services, ci-après « le Client ».
            </p>
            <p className="mt-2">
              Toute commande implique l&apos;acceptation sans réserve des présentes CGV.
            </p>
          </section>

          {/* Article 2 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 2 — Services proposés
            </h2>
            <p>MartianoWeb propose les services suivants :</p>
            <ul className="list-disc list-inside space-y-1.5 text-white/35 mt-3">
              <li>Conception et développement de sites internet</li>
              <li>Hébergement et maintenance de sites internet</li>
              <li>Support technique et assistance (SAV)</li>
              <li>Optimisation et référencement (SEO)</li>
              <li>Design responsive et adaptatif</li>
            </ul>
          </section>

          {/* Article 3 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 3 — Tarifs
            </h2>
            <div className="space-y-2">
              <p>
                <span className="text-white/50">Création de site internet :</span>{" "}
                à partir de 500 € (montant défini sur devis selon la complexité du projet).
              </p>
              <p>
                <span className="text-white/50">Abonnement mensuel :</span>{" "}
                49,99 €/mois, comprenant l&apos;hébergement, la maintenance, le support
                technique et les mises à jour.
              </p>
              <p className="mt-2">
                TVA non applicable, article 293 B du Code général des impôts.
                Les prix sont donc indiqués en nets (HT = TTC).
              </p>
            </div>
          </section>

          {/* Article 4 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 4 — Devis et commande
            </h2>
            <p>
              Tout projet débute par une demande de devis gratuite et sans engagement.
              Le devis détaille les prestations, le prix et le délai de livraison.
              La commande est considérée comme ferme et définitive après acceptation
              du devis par le Client (signature ou validation par email) et réception
              du paiement de la création.
            </p>
          </section>

          {/* Article 5 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 5 — Délai de livraison
            </h2>
            <p>
              MartianoWeb s&apos;engage à livrer le site internet dans un délai de
              <span className="text-white/60 font-medium"> 24 heures</span> à compter
              de la validation du brief et de la réception du paiement, sauf mention
              contraire sur le devis pour les projets de complexité particulière.
            </p>
            <p className="mt-2">
              Ce délai est donné à titre indicatif. Un retard de livraison ne pourra
              donner lieu à aucune pénalité ni indemnité, ni justifier l&apos;annulation
              de la commande.
            </p>
          </section>

          {/* Article 6 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 6 — Modalités de paiement
            </h2>
            <div className="space-y-2">
              <p>
                <span className="text-white/50">Création du site :</span>{" "}
                paiement intégral à la commande, avant le début de la conception.
              </p>
              <p>
                <span className="text-white/50">Abonnement mensuel :</span>{" "}
                prélevé mensuellement à date anniversaire de la mise en ligne du site.
              </p>
              <p>
                Moyens de paiement acceptés : virement bancaire, PayPal.
              </p>
              <p className="mt-2 text-white/30 text-xs">
                En cas de retard de paiement, des pénalités de retard seront appliquées
                au taux annuel de 3 fois le taux d&apos;intérêt légal en vigueur, conformément
                à l&apos;article L.441-10 du Code de commerce. Une indemnité forfaitaire de
                recouvrement de 40 € sera également due (article D.441-5 du Code de commerce).
              </p>
            </div>
          </section>

          {/* Article 7 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 7 — Droit de rétractation
            </h2>
            <p>
              Conformément à l&apos;article L.221-28 du Code de la consommation, le droit
              de rétractation ne peut être exercé pour les contrats de fourniture de
              contenu numérique fourni sur un support immatériel dont l&apos;exécution a
              commencé avec l&apos;accord du consommateur.
            </p>
            <p className="mt-2">
              Si la prestation n&apos;a pas encore débuté, le Client dispose d&apos;un délai
              de <span className="text-white/60 font-medium">14 jours</span> à compter
              de la validation de la commande pour exercer son droit de rétractation,
              en adressant un email à Martianoweb@outlook.fr. Le remboursement sera
              effectué dans un délai de 14 jours.
            </p>
          </section>

          {/* Article 8 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 8 — Abonnement et résiliation
            </h2>
            <div className="space-y-2">
              <p>
                L&apos;abonnement mensuel est <span className="text-white/60 font-medium">sans engagement</span>.
                Le Client peut résilier à tout moment en envoyant un email à Martianoweb@outlook.fr.
              </p>
              <p>
                La résiliation prend effet à la fin de la période mensuelle en cours.
                Aucun remboursement au prorata ne sera effectué pour le mois entamé.
              </p>
              <p>
                En cas de résiliation, le site du Client sera mis hors ligne à l&apos;expiration
                de l&apos;abonnement. Le Client pourra demander une copie des fichiers de son
                site avant la désactivation.
              </p>
            </div>
          </section>

          {/* Article 9 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 9 — Propriété intellectuelle
            </h2>
            <p>
              À compter du paiement intégral de la prestation de création, le Client
              devient propriétaire du contenu spécifique créé pour son projet (textes
              personnalisés, visuels sur mesure). Le code source, les templates et les
              outils développés par MartianoWeb restent la propriété du Prestataire.
            </p>
            <p className="mt-2">
              Le Client garantit qu&apos;il dispose des droits sur les contenus
              (textes, images, logos) qu&apos;il fournit au Prestataire.
            </p>
          </section>

          {/* Article 10 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 10 — Responsabilité
            </h2>
            <p>
              MartianoWeb s&apos;engage à fournir ses services avec diligence et selon
              les règles de l&apos;art. Il s&apos;agit d&apos;une obligation de moyens et non
              de résultat. La responsabilité du Prestataire est limitée au montant
              de la prestation concernée.
            </p>
            <p className="mt-2">
              MartianoWeb ne saurait être tenu responsable des dommages indirects,
              pertes de données, manques à gagner ou interruptions d&apos;activité.
            </p>
          </section>

          {/* Article 11 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 11 — Force majeure
            </h2>
            <p>
              Aucune des parties ne pourra être tenue responsable de l&apos;inexécution
              de ses obligations en cas de force majeure telle que définie par
              l&apos;article 1218 du Code civil.
            </p>
          </section>

          {/* Article 12 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 12 — Médiation
            </h2>
            <p>
              Conformément aux articles L.611-1 et suivants du Code de la consommation,
              en cas de litige, le Client peut recourir gratuitement au service de
              médiation. Le médiateur de la consommation compétent est :
            </p>
            <div className="mt-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              <p className="text-white/50 font-medium">CNPM — Médiation de la consommation</p>
              <p>27 Avenue de la Libération, 42400 Saint-Chamond</p>
              <p>
                <a href="https://cnpm-mediation-consommation.eu" target="_blank" rel="noopener noreferrer" className="text-emerald-400/60 hover:text-emerald-400 transition-colors">
                  cnpm-mediation-consommation.eu
                </a>
              </p>
            </div>
          </section>

          {/* Article 13 */}
          <section>
            <h2 className="text-base font-semibold text-white/80 mb-4">
              Article 13 — Droit applicable et juridiction
            </h2>
            <p>
              Les présentes CGV sont soumises au droit français. En cas de litige,
              et après échec de toute tentative de résolution amiable, les tribunaux
              compétents du ressort de Metz seront seuls compétents.
            </p>
          </section>

          {/* Coordonnées */}
          <section className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
            <h2 className="text-base font-semibold text-white/80 mb-3">
              Coordonnées du Prestataire
            </h2>
            <div className="space-y-1 text-white/35">
              <p className="text-white/60 font-medium">MartianoWeb — Axel Martin</p>
              <p>Entrepreneur individuel — SIRET : 103 990 883 00011</p>
              <p>4 Rue des Fleurs, 57300 Hagondange, France</p>
              <p>Email : Martianoweb@outlook.fr</p>
              <p>Téléphone : +352 661 783 512</p>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
