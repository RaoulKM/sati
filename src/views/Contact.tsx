import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import MapEmbed from "@/components/MapEmbed";
import IsoBadge from "@/components/IsoBadge";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { addressOf, contact } from "@/data/site";
import type { Lang } from "@/i18n/config";

export const META = {
  fr: {
    title: "Contact et devis",
    description:
      "Demandez un devis d'emballage en carton ondulé à SATI SARL, Akwa, Douala.",
  },
  en: {
    title: "Contact and quote",
    description:
      "Request a corrugated cardboard packaging quote from SATI SARL, Akwa, Douala.",
  },
} satisfies Record<Lang, Metadata>;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

// Le produit choisi sur la page Produits (?produit=...) est lu au moment de la requête.
async function FormWithProduct({
  searchParams,
  lang,
}: {
  searchParams: SearchParams;
  lang: Lang;
}) {
  const { produit } = await searchParams;
  return (
    <QuoteForm
      lang={lang}
      defaultProduct={typeof produit === "string" ? produit : undefined}
    />
  );
}

const T = {
  fr: {
    crumb: "Accueil / Contact",
    title: ["Parlons de votre", "projet d'emballage"],
    intro:
      "Décrivez votre besoin : un conseiller SATI vous répond avec une proposition chiffrée.",
    address: "Adresse",
    phones: "Téléphones",
    email: "E-mail",
    iso: "Demandes traitées selon notre système qualité ISO 9001:2015.",
  },
  en: {
    crumb: "Home / Contact",
    title: ["Let's talk about your", "packaging project"],
    intro:
      "Tell us what you need: a SATI advisor will reply with a costed proposal.",
    address: "Address",
    phones: "Phone",
    email: "Email",
    iso: "Requests handled under our ISO 9001:2015 quality system.",
  },
};

export default function ContactView({
  searchParams,
  lang,
}: {
  searchParams: SearchParams;
  lang: Lang;
}) {
  const t = T[lang];
  const addr = addressOf(lang);
  return (
    <>
      <PageHero
        crumb={t.crumb}
        title={
          <>
            {t.title[0]} <span className="text-sati-green">{t.title[1]}</span>
          </>
        }
        intro={t.intro}
      />

      <section className="relative mx-auto -mt-14 flex max-w-[1240px] flex-wrap items-start gap-7 px-5 sm:px-8 pb-12 md:pb-[72px]">
        <div className="min-w-0 flex-[1_1_660px] rounded-[24px] bg-white p-5 sm:rounded-[28px] sm:p-9 shadow-[0_24px_60px_rgba(30,46,85,.14)]">
          <Suspense fallback={<QuoteForm lang={lang} />}>
            <FormWithProduct searchParams={searchParams} lang={lang} />
          </Suspense>
        </div>
        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
          <div className="flex flex-col gap-1.5 rounded-3xl border border-line border-l-8 border-l-sati-red bg-white p-6">
            <strong className="flex items-center gap-2 font-display text-[22px]">
              <MapPin size={22} className="text-sati-red" aria-hidden="true" />
              {t.address}
            </strong>
            <span className="text-ink">
              {addr.address}
              <br />
              {addr.postal}
            </span>
          </div>
          <div className="flex flex-col gap-1.5 rounded-3xl border border-line border-l-8 border-l-sati-green bg-white p-6">
            <strong className="flex items-center gap-2 font-display text-[22px]">
              <Phone size={22} className="text-green-ink" aria-hidden="true" />
              {t.phones}
            </strong>
            {contact.phones.map((p) => (
              <a
                key={p}
                href={`tel:+237${p.replace(/\D/g, "").replace(/^237/, "")}`}
                className="text-ink hover:text-magenta-ink"
              >
                {p}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-1.5 rounded-3xl border border-line border-l-8 border-l-sati-blue bg-white p-6">
            <strong className="flex items-center gap-2 font-display text-[22px]">
              <Mail size={22} className="text-blue-ink" aria-hidden="true" />
              {t.email}
            </strong>
            {contact.emails.map((m) => (
              <a
                key={m}
                href={`mailto:${m}`}
                className="text-ink hover:text-magenta-ink"
              >
                {m}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4 rounded-3xl bg-navy p-5 text-white">
            <IsoBadge size={72} />
            <span className="text-sm leading-normal">{t.iso}</span>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 sm:px-8 pb-14 md:pb-[88px]">
        <MapEmbed lang={lang} />
      </section>
    </>
  );
}
