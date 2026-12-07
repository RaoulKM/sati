import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProductCatalog from "@/components/ProductCatalog";

export const metadata: Metadata = {
  title: "Produits",
  description:
    "Catalogue 2026 : carton ondulé brun et blanc, plaques, caisses à poussins, cartons à vin, mallettes, barquettes et boîtes d'archives.",
};

export default function ProduitsPage() {
  return (
    <>
      <PageHero
        crumb="Accueil / Produits"
        title={
          <>
            Catalogue <span className="text-sati-green">produits 2026</span>
          </>
        }
        intro="Toute notre gamme d'emballages en carton ondulé, fabriquée à Douala et personnalisable en dimensions, cannelure et impression."
        aside={
          <Image
            src="/images/carton-ondule.jpg"
            alt="Rouleau de carton ondulé"
            width={450}
            height={450}
            className="hidden h-60 w-80 rounded-3xl border-[6px] border-white object-cover md:block"
          />
        }
      />

      <ProductCatalog />

      <section className="mx-auto max-w-[1240px] px-5 sm:px-8 pb-14 md:pb-[88px]">
        <div className="flex flex-wrap items-center gap-8 rounded-[32px] bg-mist p-6 sm:p-11">
          <Image
            src="/images/cannelure.jpg"
            alt="Détail d'une cannelure de carton ondulé"
            width={1024}
            height={1024}
            className="h-48 w-full rounded-[22px] object-cover sm:h-60 sm:w-[360px]"
          />
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <h2 className="text-[28px] font-bold sm:text-4xl">Simple ou double cannelure ?</h2>
            <p className="text-[15px] leading-relaxed text-ink">
              <strong>Simple cannelure</strong> : une couche ondulée entre deux feuilles planes. Léger et économique, pour
              l&apos;alimentaire, le ménager et l&apos;industrie légère.
            </p>
            <p className="text-[15px] leading-relaxed text-ink">
              <strong>Double cannelure</strong> : deux couches ondulées. Haute résistance pour les charges lourdes,
              l&apos;exportation et le stockage longue durée.
            </p>
            <Link href="/contact" className="flex items-center gap-1.5 font-semibold text-magenta-ink">
              Nos conseillers vous orientent <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
