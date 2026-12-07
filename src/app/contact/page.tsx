import type { Metadata } from "next";
import { Suspense } from "react";
import IsoBadge from "@/components/IsoBadge";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact et devis",
  description: "Demandez un devis d'emballage en carton ondulé à SATI SARL, Akwa, Douala.",
};

// Le produit choisi sur la page Produits (?produit=...) est lu au moment de la requête.
async function FormWithProduct({ searchParams }: { searchParams: PageProps<"/contact">["searchParams"] }) {
  const { produit } = await searchParams;
  return <QuoteForm defaultProduct={typeof produit === "string" ? produit : undefined} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {

  return (
    <>
      <PageHero
        crumb="Accueil / Contact"
        title={
          <>
            Parlons de votre <span className="text-sati-green">projet d&apos;emballage</span>
          </>
        }
        intro="Décrivez votre besoin : un conseiller SATI vous répond avec une proposition chiffrée."
      />

      <section className="relative mx-auto -mt-14 flex max-w-[1240px] flex-wrap items-start gap-7 px-8 pb-[72px]">
        <div className="min-w-0 flex-[1_1_660px] rounded-[28px] bg-white p-9 shadow-[0_24px_60px_rgba(30,46,85,.14)]">
          <Suspense fallback={<QuoteForm />}>
            <FormWithProduct searchParams={searchParams} />
          </Suspense>
        </div>
        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
          <div className="flex flex-col gap-1.5 rounded-3xl border border-line border-l-8 border-l-sati-red bg-white p-6">
            <strong className="font-display text-[22px]">Adresse</strong>
            <span className="text-ink">
              {contact.address}
              <br />
              {contact.postal}
            </span>
          </div>
          <div className="flex flex-col gap-1.5 rounded-3xl border border-line border-l-8 border-l-sati-green bg-white p-6">
            <strong className="font-display text-[22px]">Téléphones</strong>
            {contact.phones.map((p) => (
              <a key={p} href={`tel:+237${p.replace(/\D/g, "").replace(/^237/, "")}`} className="text-ink hover:text-magenta-ink">
                {p}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-1.5 rounded-3xl border border-line border-l-8 border-l-sati-blue bg-white p-6">
            <strong className="font-display text-[22px]">E-mail</strong>
            {contact.emails.map((m) => (
              <a key={m} href={`mailto:${m}`} className="text-ink hover:text-magenta-ink">
                {m}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4 rounded-3xl bg-navy p-5 text-white">
            <IsoBadge size={72} />
            <span className="text-sm leading-normal">Demandes traitées selon notre système qualité ISO 9001:2015.</span>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-[1240px] px-8 pb-[88px]">
        <iframe
          title="Plan d'accès SATI SARL, Akwa, Douala"
          src="https://www.google.com/maps?q=Palais+Dika+Akwa+Douala&output=embed"
          className="h-[360px] w-full rounded-[28px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
