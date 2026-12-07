import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { contact, legal } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site de SATI SARL : éditeur, hébergeur, propriété intellectuelle.",
};

export default function MentionsLegalesPage() {
  return (
    <LegalLayout
      current="/mentions-legales"
      title="Mentions légales"
      intro="Les informations sur l'éditeur et l'hébergeur de ce site, et les règles qui encadrent son utilisation."
      sections={[
        {
          id: "editeur",
          title: "Éditeur du site",
          body: (
            <dl>
              <dt>Raison sociale</dt>
              <dd>{legal.raisonSociale}</dd>
              <dt>Forme juridique</dt>
              <dd>{legal.forme}</dd>
              <dt>Capital social</dt>
              <dd>{legal.capital}</dd>
              <dt>Siège social</dt>
              <dd>
                {contact.address}, {contact.postal}
              </dd>
              <dt>RCCM</dt>
              <dd>{legal.rccm}</dd>
              <dt>NIU</dt>
              <dd>{legal.niu}</dd>
              <dt>Téléphone</dt>
              <dd>{contact.phones.join(" · ")}</dd>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${contact.emails[0]}`}>{contact.emails[0]}</a>
              </dd>
            </dl>
          ),
        },
        {
          id: "publication",
          title: "Directeur de la publication",
          body: <p>{legal.directeur}, en qualité de représentant légal de SATI SARL.</p>,
        },
        {
          id: "hebergement",
          title: "Hébergement",
          body: (
            <p>
              Le site est hébergé par {legal.hebergeur.nom}, {legal.hebergeur.adresse} (
              <a href={legal.hebergeur.site} target="_blank" rel="noopener noreferrer">
                vercel.com
              </a>
              ).
            </p>
          ),
        },
        {
          id: "propriete",
          title: "Propriété intellectuelle",
          body: (
            <>
              <p>
                Le nom SATI, le logo, la signature « Ensemble, emballons vos succès. », les textes, photographies et
                visuels de ce site appartiennent à SATI SARL ou sont utilisés avec l&apos;accord de leurs auteurs.
              </p>
              <p>
                Toute reproduction, totale ou partielle, sans autorisation écrite de SATI SARL est interdite. Les
                noms et marques des normes et organismes cités (ISO, SGS) appartiennent à leurs titulaires.
              </p>
            </>
          ),
        },
        {
          id: "responsabilite",
          title: "Responsabilité",
          body: (
            <>
              <p>
                Les informations du site sont données à titre indicatif. Les caractéristiques, dimensions et prix des
                emballages sont confirmés dans chaque devis.
              </p>
              <p>
                Les liens vers d&apos;autres sites (ISO, SGS, Google Maps, WhatsApp, Facebook) sont fournis pour votre
                information. SATI SARL n&apos;est pas responsable de leur contenu.
              </p>
            </>
          ),
        },
        {
          id: "donnees",
          title: "Données personnelles et cookies",
          body: (
            <p>
              L&apos;utilisation de vos données est expliquée dans notre <Link href="/confidentialite">politique de
              confidentialité</Link>, et celle des cookies dans notre <Link href="/cookies">politique cookies</Link>.
            </p>
          ),
        },
        {
          id: "droit",
          title: "Droit applicable",
          body: (
            <p>
              Le présent site est soumis au droit camerounais. En cas de litige, et à défaut d&apos;accord amiable, les
              tribunaux de Douala sont seuls compétents.
            </p>
          ),
        },
        {
          id: "credits",
          title: "Crédits",
          body: (
            <ul>
              <li>Conception et réalisation : [À compléter]</li>
              <li>Photographies : SATI SARL</li>
              <li>
                Icônes :{" "}
                <a href="https://lucide.dev" target="_blank" rel="noopener noreferrer">
                  Lucide
                </a>{" "}
                (licence ISC)
              </li>
            </ul>
          ),
        },
      ]}
    />
  );
}
