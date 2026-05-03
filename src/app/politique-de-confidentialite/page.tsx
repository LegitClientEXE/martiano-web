"use client"

import Link from "next/link"
import { ArrowLeft } from "@phosphor-icons/react"

export default function PolitiqueConfidentialite() {
  return (
    <div className="min-h-[100dvh] py-32 px-4 relative">
      <div className="relative z-10 max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white/80 transition-colors mb-10"
        >
          <ArrowLeft weight="bold" className="size-3.5" />
          Retour à l&apos;accueil
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
          Politique de confidentialité
        </h1>
        <p className="text-sm text-white/30 mb-12 font-mono">
          Dernière mise à jour : 30 avril 2026
        </p>

        <div className="space-y-10 text-sm text-white/55 leading-relaxed">
          {/* Responsable */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              1. Responsable du traitement
            </h2>
            <div className="space-y-1.5">
              <p>Le responsable du traitement des données personnelles est :</p>
              <p className="text-white/75 font-medium">Axel Martin — MartianoWeb</p>
              <p>4 Rue des Fleurs, 57300 Hagondange, France</p>
              <p>
                Email :{" "}
                <a href="mailto:Martianoweb@outlook.fr" className="text-cyan-300/80 hover:text-cyan-200 transition-colors">
                  Martianoweb@outlook.fr
                </a>
              </p>
            </div>
          </section>

          {/* Données collectées */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              2. Données collectées
            </h2>
            <p className="mb-3">
              Dans le cadre de son activité, MartianoWeb est amenée à collecter
              les données personnelles suivantes :
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-white/50">
              <li>
                <span className="text-white/65">Formulaire de contact / demande de devis :</span>{" "}
                nom, prénom, adresse email, numéro de téléphone, message
              </li>
              <li>
                <span className="text-white/65">Souscription à un abonnement :</span>{" "}
                nom, prénom, adresse email, informations relatives à l&apos;abonnement
              </li>
              <li>
                <span className="text-white/65">Facturation :</span>{" "}
                nom, prénom, adresse postale, adresse email
              </li>
            </ul>
          </section>

          {/* Finalités */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              3. Finalités du traitement
            </h2>
            <ul className="list-disc list-inside space-y-1.5 text-white/50">
              <li>Répondre aux demandes de devis et de contact</li>
              <li>Gestion de la relation client et suivi des projets</li>
              <li>Gestion des abonnements et de la facturation</li>
              <li>Communication relative aux services souscrits</li>
            </ul>
          </section>

          {/* Base légale */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              4. Base légale
            </h2>
            <p>
              Le traitement des données repose sur l&apos;exécution d&apos;un contrat
              (article 6.1.b du RGPD) et sur le consentement de l&apos;utilisateur
              (article 6.1.a du RGPD) lorsqu&apos;il remplit un formulaire de contact.
            </p>
          </section>

          {/* Durée de conservation */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              5. Durée de conservation
            </h2>
            <ul className="list-disc list-inside space-y-1.5 text-white/50">
              <li>
                <span className="text-white/65">Données de contact :</span>{" "}
                3 ans à compter du dernier échange
              </li>
              <li>
                <span className="text-white/65">Données clients :</span>{" "}
                durée de la relation contractuelle + 5 ans (obligations comptables)
              </li>
              <li>
                <span className="text-white/65">Données de facturation :</span>{" "}
                10 ans (obligation légale)
              </li>
            </ul>
          </section>

          {/* Destinataires */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              6. Destinataires des données
            </h2>
            <p>
              Les données personnelles sont destinées exclusivement à Axel Martin (MartianoWeb).
              Elles ne sont en aucun cas cédées, vendues ou louées à des tiers.
              Seul l&apos;hébergeur (Vercel Inc.) peut avoir accès aux données dans le cadre
              technique de l&apos;hébergement du site.
            </p>
          </section>

          {/* Transferts hors UE */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              7. Transferts hors Union européenne
            </h2>
            <p className="mb-3">
              L&apos;hébergement du site est assuré par Vercel Inc., société établie
              aux États-Unis. Cette opération implique un transfert de données
              personnelles en dehors de l&apos;Union européenne.
            </p>
            <p>
              Ce transfert est encadré par l&apos;adhésion de Vercel au{" "}
              <a href="https://www.dataprivacyframework.gov/" target="_blank" rel="noopener noreferrer" className="text-cyan-300/80 hover:text-cyan-200 transition-colors">
                EU-U.S. Data Privacy Framework
              </a>
              , reconnu par la Commission européenne comme offrant un niveau de
              protection adéquat (décision d&apos;adéquation du 10 juillet 2023).
              Des clauses contractuelles types (CCT) de la Commission européenne
              s&apos;appliquent à titre subsidiaire conformément à l&apos;article 46 du RGPD.
            </p>
          </section>

          {/* Droits */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              8. Vos droits
            </h2>
            <p className="mb-3">
              Conformément au Règlement Général sur la Protection des Données (RGPD)
              et à la loi Informatique et Libertés, vous disposez des droits suivants :
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-white/50">
              <li>Droit d&apos;accès à vos données personnelles</li>
              <li>Droit de rectification des données inexactes</li>
              <li>Droit à l&apos;effacement de vos données</li>
              <li>Droit à la limitation du traitement</li>
              <li>Droit à la portabilité de vos données</li>
              <li>Droit d&apos;opposition au traitement</li>
              <li>Droit de retirer votre consentement à tout moment (article 7.3 RGPD)</li>
              <li>
                Droit de définir des directives relatives au sort de vos données
                après votre décès (article 85 de la loi Informatique et Libertés)
              </li>
            </ul>
            <p className="mt-3">
              Pour exercer ces droits, contactez-nous à{" "}
              <a href="mailto:Martianoweb@outlook.fr" className="text-cyan-300/80 hover:text-cyan-200 transition-colors">
                Martianoweb@outlook.fr
              </a>
              . Nous répondrons dans un délai de 30 jours.
            </p>
            <p className="mt-3">
              Vous pouvez également introduire une réclamation auprès de la CNIL :{" "}
              <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-cyan-300/80 hover:text-cyan-200 transition-colors">
                www.cnil.fr
              </a>
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              9. Cookies
            </h2>
            <p>
              Le site martianoweb.fr utilise uniquement des cookies strictement
              nécessaires au fonctionnement du site. Aucun cookie de tracking,
              publicitaire ou analytique n&apos;est utilisé. Aucun consentement
              n&apos;est donc requis pour ces cookies conformément à la directive
              ePrivacy.
            </p>
          </section>

          {/* Sécurité */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              10. Sécurité
            </h2>
            <p>
              MartianoWeb met en œuvre les mesures techniques et organisationnelles
              appropriées pour protéger vos données personnelles contre la
              destruction, la perte, l&apos;altération ou la divulgation non autorisée.
              Le site est servi en HTTPS pour garantir le chiffrement des échanges.
            </p>
          </section>

          {/* Violation de données */}
          <section>
            <h2 className="text-base font-semibold text-white/90 mb-4">
              11. Notification en cas de violation de données
            </h2>
            <p className="mb-3">
              Conformément à l&apos;article 33 du RGPD, en cas de violation de données
              personnelles susceptible d&apos;engendrer un risque pour vos droits et libertés,
              MartianoWeb s&apos;engage à notifier la CNIL dans un délai de{" "}
              <span className="text-white/75 font-medium">72 heures</span>{" "}
              après en avoir pris connaissance.
            </p>
            <p>
              Si la violation est susceptible d&apos;engendrer un risque élevé pour
              vos droits et libertés, vous serez personnellement informé dans les
              meilleurs délais, conformément à l&apos;article 34 du RGPD, par email
              à l&apos;adresse que vous nous avez communiquée.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
