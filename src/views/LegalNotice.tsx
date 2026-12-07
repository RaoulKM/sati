import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";
import { contact, legal } from "@/data/site";
import { href, type Lang } from "@/i18n/config";

export const META = {
  fr: {
    title: "Mentions légales",
    description: "Mentions légales du site de SATI SARL : éditeur, hébergeur, propriété intellectuelle.",
  },
  en: {
    title: "Legal notice",
    description: "Legal notice for the SATI SARL website: publisher, host, intellectual property.",
  },
} satisfies Record<Lang, Metadata>;

const fr = (): LegalSection[] => [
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
              L&apos;utilisation de vos données est expliquée dans notre <Link href={href("fr", "privacy")}>politique de
              confidentialité</Link>, et celle des cookies dans notre <Link href={href("fr", "cookies")}>politique cookies</Link>.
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
      ];

const en = (): LegalSection[] => [
        {
          id: "editeur",
          title: "Website publisher",
          body: (
            <dl>
              <dt>Company name</dt>
              <dd>{legal.raisonSociale}</dd>
              <dt>Legal form</dt>
              <dd>{legal.en.forme}</dd>
              <dt>Share capital</dt>
              <dd>{legal.en.capital}</dd>
              <dt>Registered office</dt>
              <dd>
                {contact.en.address}, {contact.en.postal}
              </dd>
              <dt>Trade register (RCCM)</dt>
              <dd>{legal.rccm.replace("À compléter", "To be completed")}</dd>
              <dt>Tax ID (NIU)</dt>
              <dd>{legal.niu.replace("À compléter", "To be completed")}</dd>
              <dt>Phone</dt>
              <dd>{contact.phones.join(" · ")}</dd>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.emails[0]}`}>{contact.emails[0]}</a>
              </dd>
            </dl>
          ),
        },
        {
          id: "publication",
          title: "Publication director",
          body: <p>{legal.directeur.replace("Nom du gérant / directeur de la publication", "Name of the manager / publication director")}, as legal representative of SATI SARL.</p>,
        },
        {
          id: "hebergement",
          title: "Hosting",
          body: (
            <p>
              This website is hosted by {legal.hebergeur.nom}, {legal.en.hebergeurAdresse} (
              <a href={legal.hebergeur.site} target="_blank" rel="noopener noreferrer">
                vercel.com
              </a>
              ).
            </p>
          ),
        },
        {
          id: "propriete",
          title: "Intellectual property",
          body: (
            <>
              <p>
                The SATI name, logo, the signature « Ensemble, emballons vos succès. », and the texts, photographs and
                visuals on this website belong to SATI SARL or are used with their authors&apos; permission.
              </p>
              <p>
                Any full or partial reproduction without SATI SARL&apos;s written permission is prohibited. The names and
                marks of the standards and bodies mentioned (ISO, SGS) belong to their respective owners.
              </p>
            </>
          ),
        },
        {
          id: "responsabilite",
          title: "Liability",
          body: (
            <>
              <p>
                Information on this website is provided for guidance only. Packaging specifications, dimensions and prices
                are confirmed in each quote.
              </p>
              <p>
                Links to other websites (ISO, SGS, Google Maps, WhatsApp, Facebook) are provided for information. SATI SARL
                is not responsible for their content.
              </p>
            </>
          ),
        },
        {
          id: "donnees",
          title: "Personal data and cookies",
          body: (
            <p>
              How we use your data is explained in our <Link href={href("en", "privacy")}>privacy policy</Link>, and how we
              use cookies in our <Link href={href("en", "cookies")}>cookie policy</Link>.
            </p>
          ),
        },
        {
          id: "droit",
          title: "Governing law",
          body: (
            <p>
              This website is governed by Cameroonian law. In the event of a dispute, and failing an amicable settlement,
              the courts of Douala have sole jurisdiction.
            </p>
          ),
        },
        {
          id: "credits",
          title: "Credits",
          body: (
            <ul>
              <li>Design and development: [To be completed]</li>
              <li>Photographs: SATI SARL</li>
              <li>
                Icons:{" "}
                <a href="https://lucide.dev" target="_blank" rel="noopener noreferrer">
                  Lucide
                </a>{" "}
                (ISC licence)
              </li>
            </ul>
          ),
        },
      ];

export default function LegalNoticeView({ lang }: { lang: Lang }) {
  return (
    <LegalLayout
      lang={lang}
      current="legal"
      title={META[lang].title}
      intro={
        lang === "en"
          ? "Information about the publisher and host of this website, and the rules that govern its use."
          : "Les informations sur l'éditeur et l'hébergeur de ce site, et les règles qui encadrent son utilisation."
      }
      sections={lang === "en" ? en() : fr()}
    />
  );
}
