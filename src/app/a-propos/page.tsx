import type { Metadata } from "next";
import Image from "next/image";
import { CircleCheck, Eye, Target } from "lucide-react";
import ValueIcon from "@/components/ValueIcon";
import { values, visionGoals } from "@/data/site";

export const metadata: Metadata = {
  title: "À propos",
  description: "SATI SARL, Société Africaine de Transformation Industrielle : notre expertise, notre mission, notre vision et nos valeurs.",
};

const gallery = [
  { src: "/images/poussins2.jpg", alt: "Caisse à poussins en usage", w: 501, h: 451 },
  { src: "/images/plaques2.jpg", alt: "Plaques de carton en sortie de ligne", w: 454, h: 584 },
  { src: "/images/carton-landing.jpg", alt: "Caisses en carton ondulé", w: 447, h: 447 },
  { src: "/images/produits/barquette.jpg", alt: "Barquettes de canettes", w: 836, h: 858 },
];

export default function AProposPage() {
  return (
    <>
      <section className="hero-curve bg-navy text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-4 px-5 pb-20 pt-10 text-center sm:px-8 md:pb-28 md:pt-14">
          <Image src="/images/sati-logo.png" alt="Logo SATI" width={120} height={120} className="h-20 w-20 sm:h-[120px] sm:w-[120px]" />
          <span className="kicker text-sati-blue">Accueil / À propos</span>
          <h1 className="max-w-[900px] text-[34px] font-extrabold sm:text-5xl md:text-[56px]">
            <span className="text-sati-magenta">S</span>ociété <span className="text-sati-magenta">A</span>fricaine de{" "}
            <span className="text-sati-magenta">T</span>ransformation <span className="text-sati-magenta">I</span>ndustrielle
          </h1>
          <p className="max-w-[720px] text-base leading-relaxed sm:text-lg text-[#D5DBEA]">
            Spécialiste de la conception et de la fabrication d&apos;emballages en carton ondulé, au service des entreprises
            exigeantes en protection, logistique et valorisation de leurs produits.
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-5 sm:px-8 py-14 md:py-20">
        <Image
          src="/images/atelier.jpg"
          alt="Machine de transformation du carton en activité"
          width={1100}
          height={614}
          className="h-[260px] w-full sm:h-[440px] min-w-0 max-w-full flex-[1_1_480px] rounded-[28px] object-cover"
        />
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
          <h2 className="text-[32px] md:text-[44px] font-bold">
            Notre <span className="text-green-ink">expertise</span>
          </h2>
          <p className="leading-loose text-ink">
            Forte de son expertise industrielle et de sa maîtrise des procédés de transformation du carton, SATI SARL
            accompagne l&apos;agroalimentaire, l&apos;industrie, la logistique, l&apos;archivage, le transport et
            l&apos;agriculture.
          </p>
          <p className="leading-loose text-ink">
            Nos bureaux sont à Akwa, à côté du palais Dika, et notre usine de transformation à Yato.
          </p>
          <div className="mt-1.5 grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-[18px] bg-mist px-2 py-3 text-center sm:p-4">
              <span className="font-display text-[26px] sm:text-[34px] text-sati-red">2019</span>
              <br />
              <span className="text-xs leading-tight text-muted sm:text-[13px]">création [à confirmer]</span>
            </div>
            <div className="rounded-[18px] bg-mist px-2 py-3 text-center sm:p-4">
              <span className="font-display text-[26px] sm:text-[34px] text-green-ink">9</span>
              <br />
              <span className="text-xs leading-tight text-muted sm:text-[13px]">familles de produits</span>
            </div>
            <div className="rounded-[18px] bg-mist px-2 py-3 text-center sm:p-4">
              <span className="font-display text-[26px] sm:text-[34px] text-blue-ink">ISO</span>
              <br />
              <span className="text-xs leading-tight text-muted sm:text-[13px]">9001:2015 · SGS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-5 sm:px-8 py-14 md:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-[28px] bg-navy p-6 sm:p-9 text-white">
              <span className="kicker flex items-center gap-2 text-sati-yellow"><Target size={18} aria-hidden="true" />Mission</span>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Apporter à chaque client des solutions d&apos;emballage fiables, résistantes et optimisées.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#D5DBEA]">Tout en garantissant un excellent rapport qualité-prix.</p>
            </div>
            <div className="flex flex-col gap-3 rounded-[28px] bg-green-ink p-6 sm:p-9 text-white">
              <span className="kicker flex items-center gap-2 text-[#E3F6DE]"><Eye size={18} aria-hidden="true" />Vision</span>
              <h2 className="text-2xl font-bold sm:text-3xl">Être une référence de l&apos;emballage carton en Afrique centrale.</h2>
              <ul>
                {visionGoals.map((g) => (
                  <li key={g} className="flex items-start gap-2.5 border-b border-white/25 py-3.5">
                    <CircleCheck size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl md:text-[40px] font-bold">Nos valeurs</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <div key={v.title} className="flex flex-col gap-2.5 rounded-3xl border border-line bg-white p-5 sm:p-6">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${v.color === "#FCDB5E" ? "text-navy" : "text-white"}`} style={{ background: v.color }}>
                  <ValueIcon title={v.title} />
                </span>
                <h3 className="text-[22px] font-bold">{v.title}</h3>
                <p className="text-sm leading-relaxed text-ink">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 sm:px-8 py-14 md:py-20">
        <h2 className="text-3xl md:text-[40px] font-bold">Nos réalisations</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {gallery.map((g) => (
            <Image key={g.src} src={g.src} alt={g.alt} width={g.w} height={g.h} className="h-[150px] w-full rounded-[16px] object-cover sm:h-[220px] sm:rounded-[20px]" />
          ))}
        </div>
      </section>
    </>
  );
}
