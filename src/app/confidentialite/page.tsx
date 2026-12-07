import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { contact, legal } from "@/data/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment SATI SARL collecte, utilise et protège vos données personnelles.",
};

export default function ConfidentialitePage() {
  const mail = contact.emails[0];
  return (
    <LegalLayout
      current="/confidentialite"
      title="Confidentialité"
      intro="Quelles données nous recevons quand vous nous contactez, pourquoi, combien de temps nous les gardons, et vos droits."
      sections={[
        {
          id: "responsable",
          title: "Responsable du traitement",
          body: (
            <p>
              {legal.raisonSociale}, {contact.address}, {contact.postal}. Pour toute question sur vos données :{" "}
              <a href={`mailto:${mail}`}>{mail}</a>.
            </p>
          ),
        },
        {
          id: "donnees",
          title: "Données collectées",
          body: (
            <>
              <p>Nous ne recevons que les données que vous nous transmettez :</p>
              <ul>
                <li>
                  par le formulaire de devis : nom et prénom, entreprise, téléphone, e-mail, produit souhaité et votre
                  message ;
                </li>
                <li>par téléphone, e-mail ou WhatsApp, lorsque vous nous contactez directement.</li>
              </ul>
              <p>
                L&apos;hébergeur enregistre aussi des données techniques (adresse IP, date et heure de connexion) pour
                assurer la sécurité du site. Le site ne crée aucun compte et ne mesure pas votre navigation.
              </p>
            </>
          ),
        },
        {
          id: "finalites",
          title: "Pourquoi nous les utilisons",
          body: (
            <ul>
              <li>Répondre à votre demande et établir un devis ;</li>
              <li>assurer le suivi de la relation commerciale si vous devenez client ;</li>
              <li>assurer la sécurité et le bon fonctionnement du site.</li>
            </ul>
          ),
        },
        {
          id: "destinataires",
          title: "Qui y a accès",
          body: (
            <>
              <p>
                Vos données sont lues uniquement par les équipes commerciales et techniques de SATI SARL. Elles ne sont
                jamais vendues ni louées.
              </p>
              <p>
                Nos prestataires techniques peuvent y accéder pour le strict besoin du service : l&apos;hébergeur du site
                ({legal.hebergeur.nom}) et le service d&apos;envoi des e-mails du formulaire. Ces prestataires peuvent
                être situés hors du Cameroun, notamment aux États-Unis.
              </p>
            </>
          ),
        },
        {
          id: "conservation",
          title: "Durée de conservation",
          body: (
            <ul>
              <li>Demandes de devis sans suite : 3 ans après le dernier contact ;</li>
              <li>données clients : pendant la relation commerciale, puis selon les durées légales comptables ;</li>
              <li>journaux techniques de l&apos;hébergeur : quelques semaines.</li>
            </ul>
          ),
        },
        {
          id: "droits",
          title: "Vos droits",
          body: (
            <>
              <p>
                Conformément à la loi n° 2024/017 du 23 décembre 2024 relative à la protection des données à caractère
                personnel au Cameroun, vous pouvez demander l&apos;accès à vos données, leur rectification, leur
                effacement, ou vous opposer à leur utilisation.
              </p>
              <p>
                Écrivez-nous à <a href={`mailto:${mail}`}>{mail}</a> ou par courrier au {contact.postal}. Nous répondons
                dans un délai d&apos;un mois. Vous pouvez aussi saisir l&apos;autorité camerounaise de protection des
                données à caractère personnel.
              </p>
            </>
          ),
        },
        {
          id: "securite",
          title: "Sécurité",
          body: (
            <p>
              Le site est servi en HTTPS : les informations du formulaire sont chiffrées pendant leur transmission.
              L&apos;accès aux demandes reçues est réservé aux personnes habilitées.
            </p>
          ),
        },
        {
          id: "cookies",
          title: "Cookies",
          body: (
            <p>
              Le site ne dépose aucun cookie publicitaire ou de mesure d&apos;audience. Les détails et vos choix sont sur
              la page <Link href="/cookies">Cookies</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
