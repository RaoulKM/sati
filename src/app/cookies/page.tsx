import type { Metadata } from "next";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Politique cookies",
  description: "Les cookies utilisés sur le site de SATI SARL et comment gérer vos choix.",
};

export default function CookiesPage() {
  return (
    <LegalLayout
      current="/cookies"
      title="Cookies"
      intro="Notre site ne vous suit pas. Voici la liste complète de ce qu'il enregistre sur votre appareil, et comment changer d'avis à tout moment."
      sections={[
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
              <CookieSettingsButton />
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
      ]}
    />
  );
}
