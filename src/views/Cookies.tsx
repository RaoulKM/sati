import type { Metadata } from "next";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";
import type { Lang } from "@/i18n/config";

export const META = {
  fr: {
    title: "Politique cookies",
    description: "Les cookies utilisés sur le site de SATI SARL et comment gérer vos choix.",
  },
  en: {
    title: "Cookie policy",
    description: "The cookies used on the SATI SARL website and how to manage your choices.",
  },
} satisfies Record<Lang, Metadata>;

const fr = (): LegalSection[] => [
        {
          id: "definition",
          title: "Qu'est-ce qu'un cookie ?",
          body: (
            <p>
              Un cookie est un petit fichier enregistré sur votre appareil par un site. Certains sont indispensables,
              d&apos;autres servent à mesurer l&apos;audience ou à afficher des contenus d&apos;autres sites : ceux-là
              demandent votre accord.
            </p>
          ),
        },
        {
          id: "liste",
          title: "Ce que nous utilisons",
          body: (
            <div className="overflow-x-auto rounded-[18px] border border-line">
              <table>
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Rôle</th>
                    <th>Catégorie</th>
                    <th>Durée</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>sati-consent</td>
                    <td>Mémorise vos choix sur les cookies (stockage local du navigateur).</td>
                    <td>Nécessaire</td>
                    <td>12 mois</td>
                  </tr>
                  <tr>
                    <td>Cookies Google</td>
                    <td>Déposés par Google Maps lorsque la carte de la page Contact s&apos;affiche.</td>
                    <td>Contenus externes, avec votre accord</td>
                    <td>Fixée par Google</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: "absents",
          title: "Ce que nous n'utilisons pas",
          body: <p>Aucun cookie publicitaire, aucun outil de mesure d&apos;audience, aucun pixel de réseau social.</p>,
        },
        {
          id: "choix",
          title: "Gérer vos choix",
          body: (
            <>
              <p>
                Vous pouvez accepter ou refuser les contenus externes à tout moment. Si vous refusez, la carte est
                remplacée par un lien vers Google Maps ; le reste du site fonctionne normalement. Votre choix vous est
                redemandé au bout de 12 mois.
              </p>
              <CookieSettingsButton lang="fr" />
              <p>
                Vous pouvez aussi supprimer les cookies depuis les réglages de votre navigateur. Pour en savoir plus sur
                les cookies de Google :{" "}
                <a href="https://policies.google.com/technologies/cookies?hl=fr" target="_blank" rel="noopener noreferrer">
                  policies.google.com
                </a>
                .
              </p>
            </>
          ),
        },
      ];

const en = (): LegalSection[] => [
        {
          id: "definition",
          title: "What is a cookie?",
          body: (
            <p>
              A cookie is a small file that a website stores on your device. Some are essential; others measure traffic or
              display content from other websites, and those require your consent.
            </p>
          ),
        },
        {
          id: "liste",
          title: "What we use",
          body: (
            <div className="overflow-x-auto rounded-[18px] border border-line">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Purpose</th>
                    <th>Category</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>sati-consent</td>
                    <td>Remembers your cookie choices (browser local storage).</td>
                    <td>Necessary</td>
                    <td>12 months</td>
                  </tr>
                  <tr>
                    <td>Google cookies</td>
                    <td>Set by Google Maps when the map on the Contact page is displayed.</td>
                    <td>External content, with your consent</td>
                    <td>Set by Google</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: "absents",
          title: "What we don't use",
          body: <p>No advertising cookies, no analytics tools, no social media pixels.</p>,
        },
        {
          id: "choix",
          title: "Managing your choices",
          body: (
            <>
              <p>
                You can accept or reject external content at any time. If you reject it, the map is replaced by a link to
                Google Maps; the rest of the website works normally. We ask you again after 12 months.
              </p>
              <CookieSettingsButton lang="en" />
              <p>
                You can also delete cookies in your browser settings. To learn more about Google&apos;s cookies:{" "}
                <a href="https://policies.google.com/technologies/cookies?hl=en" target="_blank" rel="noopener noreferrer">
                  policies.google.com
                </a>
                .
              </p>
            </>
          ),
        },
      ];

export default function CookiesView({ lang }: { lang: Lang }) {
  return (
    <LegalLayout
      lang={lang}
      current="cookies"
      title="Cookies"
      intro={
        lang === "en"
          ? "Our website does not track you. Here is the full list of what it stores on your device, and how to change your mind at any time."
          : "Notre site ne vous suit pas. Voici la liste complète de ce qu'il enregistre sur votre appareil, et comment changer d'avis à tout moment."
      }
      sections={lang === "en" ? en() : fr()}
    />
  );
}
