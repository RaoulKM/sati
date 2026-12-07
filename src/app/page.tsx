import Image from "next/image";
import { ArrowRight, BadgeCheck, BookOpen, CircleCheck, Eye, Gem, Phone, Send, Target } from "lucide-react";
import SectorIcon from "@/components/SectorIcon";
import Link from "next/link";
import IsoBadge from "@/components/IsoBadge";
import ProductCard from "@/components/ProductCard";
import { contact, products, sectors } from "@/data/site";


const values = ["Qualité", "Responsabilité environnementale", "Intégrité", "Efficacité", "Satisfaction client"];

export default function HomePage() {
  const featured = products.filter((p) => p.slug !== "carton-brun-double");

  return (
    <>
      {/* Hero */}
      <section className="hero-curve-lg bg-navy text-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-5 pb-24 pt-10 sm:px-8 md:pb-32 md:pt-[72px]">
          <div className="flex min-w-0 flex-[1_1_500px] flex-col gap-5">
            <span className="kicker text-sati-blue">Spécialiste de l&apos;emballage en carton ondulé</span>
            <h1 className="text-[40px] font-extrabold sm:text-5xl md:text-[68px]">
              Ensemble, <span className="text-sati-green">emballons</span>{" "}
              <span className="text-sati-yellow">vos succès.</span>
            </h1>
            <p className="max-w-[540px] text-base leading-relaxed sm:text-lg text-[#D5DBEA]">
              SATI SARL conçoit et fabrique à Douala des emballages en carton ondulé fiables, résistants et optimisés pour
              l&apos;agroalimentaire, l&apos;industrie, la logistique et l&apos;archivage.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="flex items-center gap-2 rounded-full bg-green-ink px-6 py-4 font-semibold text-white hover:bg-white hover:text-navy">
                <Send size={18} aria-hidden="true" /> Demander un devis
              </Link>
              <Link href="/produits" className="flex items-center gap-2 rounded-full border-2 border-white px-6 py-3.5 font-semibold text-white hover:bg-white hover:text-navy">
                <BookOpen size={18} aria-hidden="true" /> Catalogue produits 2026
              </Link>
            </div>
          </div>
          <div className="relative min-w-0 flex-[1_1_520px]">
            <Image
              src="/images/hero-usine.jpg"
              alt="Ligne de production de carton ondulé"
              width={820}
              height={500}
              priority
              className="h-[250px] w-full rounded-[24px] border-4 border-white object-cover sm:h-[360px] sm:rounded-[28px] sm:border-[6px] lg:h-[420px]"
            />
            <div className="absolute -bottom-7 left-3 flex items-center gap-2.5 rounded-[18px] bg-white py-2 pl-2 pr-4 sm:-bottom-8 sm:gap-3 sm:rounded-[20px] sm:py-3 sm:pl-3 sm:pr-5 text-navy shadow-[0_16px_36px_rgba(0,0,0,.22)] md:-left-6">
              <IsoBadge size={64} className="h-12 w-12 sm:h-16 sm:w-16" />
              <div className="flex flex-col">
                <strong className="font-display text-lg sm:text-xl">ISO 9001:2015</strong>
                <span className="text-[13px] text-muted">Certifié par SGS</span>
              </div>
            </div>
            <Image
              src="/images/sati-logo.png"
              alt=""
              width={96}
              height={96}
              className="absolute -top-6 right-2 h-16 w-16 rounded-full sm:-top-8 sm:right-0 sm:h-24 sm:w-24 shadow-[0_12px_30px_rgba(0,0,0,.25)] md:-right-4"
            />
          </div>
        </div>
      </section>

      {/* Raison sociale */}
      <section className="mx-auto max-w-[1240px] px-5 pb-4 pt-12 text-center sm:px-8 sm:pb-6 sm:pt-14">
        <h2 className="text-3xl font-bold md:text-[40px]">
          <span className="text-magenta-ink">S</span>ociété <span className="text-magenta-ink">A</span>fricaine de{" "}
          <span className="text-magenta-ink">T</span>ransformation <span className="text-magenta-ink">I</span>ndustrielle
        </h2>
      </section>

      {/* Produits */}
      <section className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 sm:px-8 pb-14 md:pb-[88px] pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="kicker text-green-ink">Catalogue produits 2026</span>
            <h2 className="text-4xl font-bold md:text-[44px]">Nos solutions d&apos;emballage</h2>
          </div>
          <Link href="/produits" className="flex items-center gap-1.5 font-semibold text-magenta-ink">
            Voir tout le catalogue <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Qui sommes-nous */}
      <section className="bg-mist">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-10 md:gap-14 px-5 sm:px-8 py-14 md:py-[88px]">
          <div className="relative min-w-0 flex-[1_1_460px]">
            <div aria-hidden="true" className="absolute -bottom-2.5 -right-2.5 h-24 w-24 rounded-[22px] sm:-bottom-3.5 sm:-right-3.5 sm:h-36 sm:w-36 sm:rounded-[28px] bg-sati-green" />
            <Image
              src="/images/equipe.jpg"
              alt="Opératrice au contrôle des emballages"
              width={1100}
              height={614}
              className="relative h-[260px] w-full rounded-[24px] object-cover sm:h-[440px] sm:rounded-[28px]"
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4">
            <h2 className="text-4xl font-bold sm:text-5xl">
              Qui sommes <span className="text-magenta-ink">nous ?</span>
            </h2>
            <p className="leading-loose text-ink">
              <strong>SATI SARL</strong> est une entreprise spécialisée dans la conception et la fabrication d&apos;emballages
              en carton ondulé, au service des entreprises exigeantes en matière de protection, de logistique et de
              valorisation de leurs produits.
            </p>
            <p className="leading-loose text-ink">
              Forte de son expertise industrielle et de sa maîtrise des procédés de transformation du carton, SATI accompagne
              de nombreux secteurs :
            </p>
            <div className="flex flex-wrap gap-2.5">
              {sectors.map((s) => (
                <span key={s.name} className="flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-sm font-semibold sm:gap-2.5 sm:py-3 sm:pl-3 sm:pr-5 sm:text-base">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full sm:h-8 sm:w-8 ${s.color === "#FCDB5E" ? "text-navy" : "text-white"}`} style={{ background: s.color }}>
                    <SectorIcon name={s.name} />
                  </span>
                  {s.name}
                </span>
              ))}
            </div>
            <Link href="/a-propos" className="mt-1.5 flex items-center gap-2 self-start rounded-full bg-navy px-6 py-3.5 font-semibold text-white hover:bg-magenta-ink hover:text-white">
              En savoir plus <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission, vision, valeurs */}
      <section className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 sm:px-8 py-14 md:py-[88px]">
        <h2 className="text-center text-4xl font-bold md:text-[44px]">Ce qui nous définit</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col gap-3 rounded-3xl border border-line border-t-8 border-t-sati-red bg-white p-6 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-[28px] font-bold"><Target size={26} className="text-sati-red" aria-hidden="true" />Mission</h3>
            <p className="text-[15px] leading-relaxed text-ink">
              Apporter à chaque client des solutions d&apos;emballage en carton ondulé fiables, résistantes et optimisées,
              avec un excellent rapport qualité-prix.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-line border-t-8 border-t-sati-green bg-white p-6 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-[28px] font-bold"><Eye size={26} className="text-green-ink" aria-hidden="true" />Vision</h3>
            <p className="text-[15px] leading-relaxed text-ink">
              Être une référence dans la mise à disposition des solutions d&apos;emballage carton en Afrique centrale.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-line border-t-8 border-t-sati-blue bg-white p-6 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-[28px] font-bold"><Gem size={26} className="text-blue-ink" aria-hidden="true" />Valeurs</h3>
            <ul className="flex flex-col gap-2 text-[15px] text-ink">
              {values.map((v) => (
                <li key={v} className="flex gap-2">
                  <CircleCheck size={20} className="shrink-0 text-green-ink" aria-hidden="true" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ISO */}
      <section className="mx-auto max-w-[1240px] px-5 sm:px-8 pb-14 md:pb-[88px]">
        <div className="flex flex-wrap overflow-hidden rounded-[32px] bg-navy text-white">
          <div className="flex min-w-0 flex-[1_1_520px] flex-wrap items-center gap-6 sm:gap-8 p-7 sm:p-12">
            <IsoBadge size={170} className="h-[120px] w-[120px] sm:h-[170px] sm:w-[170px]" />
            <div className="flex flex-[1_1_260px] flex-col gap-3.5">
              <span className="kicker flex items-center gap-2 text-sati-yellow"><BadgeCheck size={18} aria-hidden="true" />Qualité certifiée</span>
              <h2 className="text-3xl md:text-[38px] font-bold">Certifiée ISO 9001:2015 par SGS</h2>
              <p className="text-[15px] leading-relaxed text-[#D5DBEA]">
                Des emballages conformes aux standards internationaux, un système qualité audité et amélioré chaque année.
              </p>
              <Link href="/qualite" className="flex items-center gap-2 self-start rounded-full bg-white px-5 py-3 font-semibold text-navy hover:bg-sati-yellow">
                Notre démarche qualité <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[220px] flex-[1_1_380px] sm:min-h-[320px]">
            <Image src="/images/atelier.jpg" alt="Atelier de fabrication SATI" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="mx-auto flex max-w-[1240px] flex-col items-center gap-7 px-5 sm:px-8 pb-14 md:pb-[88px]">
        <h2 className="text-3xl md:text-[40px] font-bold">Nos partenaires</h2>
        {/* Remplacer par les logos des partenaires (public/images/partenaires/...) */}
        <div className="grid w-full grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3.5 lg:grid-cols-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex h-16 sm:h-20 items-center justify-center rounded-[14px] bg-mist text-xs text-muted">
              [LOGO]
            </div>
          ))}
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="bg-green-ink text-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 sm:px-8 py-14">
          <h2 className="max-w-[700px] text-3xl md:text-[40px] font-bold">Un projet d&apos;emballage ? Parlons-en dès aujourd&apos;hui.</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="flex items-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-green-ink hover:bg-navy hover:text-white">
              <Send size={18} aria-hidden="true" /> Demander un devis
            </Link>
            <a href="tel:+237691834286" className="flex items-center gap-2 rounded-full border-2 border-white px-6 py-3.5 font-semibold text-white hover:bg-white hover:text-green-ink">
              <Phone size={18} aria-hidden="true" />
              {contact.phones[1]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
