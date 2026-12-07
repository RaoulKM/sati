import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProductCatalog from "@/components/ProductCatalog";
import { href, type Lang } from "@/i18n/config";

export const META = {
  fr: {
    title: "Produits",
    description:
      "Catalogue 2026 : carton ondulé brun et blanc, plaques, caisses à poussins, cartons à vin, mallettes, barquettes et boîtes d'archives.",
  },
  en: {
    title: "Products",
    description:
      "2026 catalogue: brown and white corrugated board, sheets, chick boxes, wine boxes, carry cases, can trays and archive boxes.",
  },
} satisfies Record<Lang, Metadata>;

const T = {
  fr: {
    crumb: "Accueil / Produits",
    title: ["Catalogue", "produits 2026"],
    intro:
      "Toute notre gamme d'emballages en carton ondulé, fabriquée à Douala et personnalisable en dimensions, cannelure et impression.",
    rollAlt: "Rouleau de carton ondulé",
    fluteAlt: "Détail d'une cannelure de carton ondulé",
    fluteTitle: "Simple ou double cannelure ?",
    single: ["Simple cannelure", " : une couche ondulée entre deux feuilles planes. Léger et économique, pour l'alimentaire, le ménager et l'industrie légère."],
    double: ["Double cannelure", " : deux couches ondulées. Haute résistance pour les charges lourdes, l'exportation et le stockage longue durée."],
    advise: "Nos conseillers vous orientent",
  },
  en: {
    crumb: "Home / Products",
    title: ["2026 product", "catalogue"],
    intro:
      "Our full range of corrugated cardboard packaging, made in Douala and customizable in size, flute and printing.",
    rollAlt: "Roll of corrugated cardboard",
    fluteAlt: "Close-up of a corrugated flute",
    fluteTitle: "Single or double wall?",
    single: ["Single wall", ": one fluted layer between two flat liners. Light and economical, for food, household goods and light industry."],
    double: ["Double wall", ": two fluted layers. High strength for heavy loads, export and long-term storage."],
    advise: "Our advisors will guide you",
  },
};

export default function ProductsView({ lang }: { lang: Lang }) {
  const t = T[lang];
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
        aside={
          <Image
            src="/images/carton-ondule.jpg"
            alt={t.rollAlt}
            width={450}
            height={450}
            className="hidden h-60 w-80 rounded-3xl border-[6px] border-white object-cover md:block"
          />
        }
      />

      <ProductCatalog lang={lang} />

      <section className="mx-auto max-w-[1240px] px-5 sm:px-8 pb-14 md:pb-[88px]">
        <div className="flex flex-wrap items-center gap-8 rounded-[32px] bg-mist p-6 sm:p-11">
          <Image
            src="/images/cannelure.jpg"
            alt={t.fluteAlt}
            width={1024}
            height={1024}
            className="h-48 w-full rounded-[22px] object-cover sm:h-60 sm:w-[360px]"
          />
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <h2 className="text-[28px] font-bold sm:text-4xl">{t.fluteTitle}</h2>
            <p className="text-[15px] leading-relaxed text-ink">
              <strong>{t.single[0]}</strong>
              {t.single[1]}
            </p>
            <p className="text-[15px] leading-relaxed text-ink">
              <strong>{t.double[0]}</strong>
              {t.double[1]}
            </p>
            <Link href={href(lang, "contact")} className="flex items-center gap-1.5 font-semibold text-magenta-ink">
              {t.advise} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
