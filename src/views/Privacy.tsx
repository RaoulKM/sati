import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";
import { contact, legal } from "@/data/site";
import { href, type Lang } from "@/i18n/config";

export const META = {
  fr: {
    title: "Politique de confidentialité",
    description: "Comment SATI SARL collecte, utilise et protège vos données personnelles.",
  },
  en: {
    title: "Privacy policy",
    description: "How SATI SARL collects, uses and protects your personal data.",
  },
} satisfies Record<Lang, Metadata>;

const mail = contact.emails[0];

const fr = (): LegalSection[] => [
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
              la page <Link href={href("fr", "cookies")}>Cookies</Link>.
            </p>
          ),
        },
      ];

const en = (): LegalSection[] => [
        {
          id: "responsable",
          title: "Data controller",
          body: (
            <p>
              {legal.raisonSociale}, {contact.en.address}, {contact.en.postal}. For any question about your data:{" "}
              <a href={`mailto:${mail}`}>{mail}</a>.
            </p>
          ),
        },
        {
          id: "donnees",
          title: "Data we collect",
          body: (
            <>
              <p>We only receive the data you send us:</p>
              <ul>
                <li>through the quote form: full name, company, phone, email, product of interest and your message;</li>
                <li>by phone, email or WhatsApp, when you contact us directly.</li>
              </ul>
              <p>
                The host also records technical data (IP address, date and time of connection) to keep the website secure.
                The website creates no accounts and does not track your browsing.
              </p>
            </>
          ),
        },
        {
          id: "finalites",
          title: "Why we use it",
          body: (
            <ul>
              <li>To answer your request and prepare a quote;</li>
              <li>to follow up on the business relationship if you become a customer;</li>
              <li>to keep the website secure and working properly.</li>
            </ul>
          ),
        },
        {
          id: "destinataires",
          title: "Who can access it",
          body: (
            <>
              <p>Your data is only read by SATI SARL&apos;s sales and technical teams. It is never sold or rented.</p>
              <p>
                Our technical providers may access it strictly to provide their service: the website host (
                {legal.hebergeur.nom}) and the service that sends the form emails. These providers may be located outside
                Cameroon, including in the United States.
              </p>
            </>
          ),
        },
        {
          id: "conservation",
          title: "How long we keep it",
          body: (
            <ul>
              <li>Quote requests with no follow-up: 3 years after the last contact;</li>
              <li>customer data: for the duration of the business relationship, then as required by accounting law;</li>
              <li>host technical logs: a few weeks.</li>
            </ul>
          ),
        },
        {
          id: "droits",
          title: "Your rights",
          body: (
            <>
              <p>
                Under Cameroonian Law No. 2024/017 of 23 December 2024 on the protection of personal data, you may request
                access to your data, its correction or deletion, or object to its use.
              </p>
              <p>
                Write to us at <a href={`mailto:${mail}`}>{mail}</a> or by post to {contact.en.postal}. We reply within one
                month. You may also contact the Cameroonian personal data protection authority.
              </p>
            </>
          ),
        },
        {
          id: "securite",
          title: "Security",
          body: (
            <p>
              The website is served over HTTPS: form data is encrypted in transit. Access to the requests we receive is
              restricted to authorised staff.
            </p>
          ),
        },
        {
          id: "cookies",
          title: "Cookies",
          body: (
            <p>
              The website sets no advertising or analytics cookies. Details and your choices are on the{" "}
              <Link href={href("en", "cookies")}>Cookies</Link> page.
            </p>
          ),
        },
      ];

export default function PrivacyView({ lang }: { lang: Lang }) {
  return (
    <LegalLayout
      lang={lang}
      current="privacy"
      title={lang === "en" ? "Privacy" : "Confidentialité"}
      intro={
        lang === "en"
          ? "What data we receive when you contact us, why, how long we keep it, and your rights."
          : "Quelles données nous recevons quand vous nous contactez, pourquoi, combien de temps nous les gardons, et vos droits."
      }
      sections={lang === "en" ? en() : fr()}
    />
  );
}
