import Image from "next/image";
import Link from "next/link";
import IsoBadge from "@/components/IsoBadge";
import ProductCard from "@/components/ProductCard";
import { contact, products, sectors } from "@/data/site";

const Check = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2E7D22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const values = ["Qualité", "Responsabilité environnementale", "Intégrité", "Efficacité", "Satisfaction client"];

export default function HomePage() {
  const featured = products.filter((p) => p.slug !== "carton-brun-double");

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white" style={{ borderRadius: "0 0 50% 50% / 0 0 90px 90px" }}>
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-8 pb-32 pt-[72px]">
          <div className="flex min-w-0 flex-[1_1_500px] flex-col gap-5">
            <span className="kicker text-sati-blue">Spécialiste de l&apos;emballage en carton ondulé</span>
            <h1 className="text-5xl font-extrabold md:text-[68px]">
              Ensemble, <span className="text-sati-green">emballons</span>{" "}
              <span className="text-sati-yellow">vos succès.</span>
            </h1>
            <p className="max-w-[540px] text-lg leading-relaxed text-[#D5DBEA]">
              SATI SARL conçoit et fabrique à Douala des emballages en carton ondulé fiables, résistants et optimisés pour
              l&apos;agroalimentaire, l&apos;industrie, la logistique et l&apos;archivage.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-green-ink px-6 py-4 font-semibold text-white hover:bg-white hover:text-navy">
                Demander un devis
              </Link>
              <Link href="/produits" className="rounded-full border-2 border-white px-6 py-3.5 font-semibold text-white hover:bg-white hover:text-navy">
                Catalogue produits 2026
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
              className="h-[420px] w-full rounded-[28px] border-[6px] border-white object-cover"
            />
            <div className="absolute -bottom-8 left-0 flex items-center gap-3 rounded-[20px] bg-white py-3 pl-3 pr-5 text-navy shadow-[0_16px_36px_rgba(0,0,0,.22)] md:-left-6">
              <IsoBadge size={64} />
              <div className="flex flex-col">
                <strong className="font-display text-xl">ISO 9001:2015</strong>
                <span className="text-[13px] text-muted">Certifié par SGS</span>
              </div>
            </div>
            <Image
              src="/images/sati-logo.png"
              alt=""
              width={96}
              height={96}
              className="absolute -top-8 right-0 rounded-full shadow-[0_12px_30px_rgba(0,0,0,.25)] md:-right-4"
            />
          </div>
        </div>
      </section>

      {/* Raison sociale */}
      <section className="mx-auto max-w-[1240px] px-8 pb-6 pt-14 text-center">
        <h2 className="text-3xl font-bold md:text-[40px]">
          <span className="text-magenta-ink">S</span>ociété <span className="text-magenta-ink">A</span>fricaine de{" "}
          <span className="text-magenta-ink">T</span>ransformation <span className="text-magenta-ink">I</span>ndustrielle
        </h2>
      </section>

      {/* Produits */}
      <section className="mx-auto flex max-w-[1240px] flex-col gap-8 px-8 pb-[88px] pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="kicker text-green-ink">Catalogue produits 2026</span>
            <h2 className="text-4xl font-bold md:text-[44px]">Nos solutions d&apos;emballage</h2>
          </div>
          <Link href="/produits" className="font-semibold text-magenta-ink">
            Voir tout le catalogue →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Qui sommes-nous */}
      <section className="bg-mist">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-14 px-8 py-[88px]">
          <div className="relative min-w-0 flex-[1_1_460px]">
            <div aria-hidden="true" className="absolute -bottom-3.5 -right-3.5 h-36 w-36 rounded-[28px] bg-sati-green" />
            <Image
              src="/images/equipe.jpg"
              alt="Opératrice au contrôle des emballages"
              width={1100}
              height={614}
              className="relative h-[440px] w-full rounded-[28px] object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4">
            <h2 className="text-5xl font-bold">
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
                <span key={s.name} className="flex items-center gap-2.5 rounded-full bg-white py-3 pl-3 pr-5 font-semibold">
                  <span className="h-7 w-7 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
              ))}
            </div>
            <Link href="/a-propos" className="mt-1.5 self-start rounded-full bg-navy px-6 py-3.5 font-semibold text-white hover:bg-magenta-ink hover:text-white">
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      {/* Mission, vision, valeurs */}
      <section className="mx-auto flex max-w-[1240px] flex-col gap-8 px-8 py-[88px]">
        <h2 className="text-center text-4xl font-bold md:text-[44px]">Ce qui nous définit</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col gap-3 rounded-3xl border border-line border-t-8 border-t-sati-red bg-white p-8">
            <h3 className="text-[28px] font-bold">Mission</h3>
            <p className="text-[15px] leading-relaxed text-ink">
              Apporter à chaque client des solutions d&apos;emballage en carton ondulé fiables, résistantes et optimisées,
              avec un excellent rapport qualité-prix.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-line border-t-8 border-t-sati-green bg-white p-8">
            <h3 className="text-[28px] font-bold">Vision</h3>
            <p className="text-[15px] leading-relaxed text-ink">
              Être une référence dans la mise à disposition des solutions d&apos;emballage carton en Afrique centrale.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-line border-t-8 border-t-sati-blue bg-white p-8">
            <h3 className="text-[28px] font-bold">Valeurs</h3>
            <ul className="flex flex-col gap-2 text-[15px] text-ink">
              {values.map((v) => (
                <li key={v} className="flex gap-2">
                  <Check />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ISO */}
      <section className="mx-auto max-w-[1240px] px-8 pb-[88px]">
        <div className="flex flex-wrap overflow-hidden rounded-[32px] bg-navy text-white">
          <div className="flex flex-[1_1_520px] flex-wrap items-center gap-8 p-12">
            <IsoBadge size={170} />
            <div className="flex flex-[1_1_260px] flex-col gap-3.5">
              <span className="kicker text-sati-yellow">Qualité certifiée</span>
              <h2 className="text-[38px] font-bold">Certifiée ISO 9001:2015 par SGS</h2>
              <p className="text-[15px] leading-relaxed text-[#D5DBEA]">
                Des emballages conformes aux standards internationaux, un système qualité audité et amélioré chaque année.
              </p>
              <Link href="/qualite" className="self-start rounded-full bg-white px-5 py-3 font-semibold text-navy hover:bg-sati-yellow">
                Notre démarche qualité
              </Link>
            </div>
          </div>
          <div className="relative min-h-[320px] flex-[1_1_380px]">
            <Image src="/images/atelier.jpg" alt="Atelier de fabrication SATI" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="mx-auto flex max-w-[1240px] flex-col items-center gap-7 px-8 pb-[88px]">
        <h2 className="text-[40px] font-bold">Nos partenaires</h2>
        {/* Remplacer par les logos des partenaires (public/images/partenaires/...) */}
        <div className="grid w-full grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex h-20 items-center justify-center rounded-[14px] bg-mist text-xs text-muted">
              [LOGO]
            </div>
          ))}
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="bg-green-ink text-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-8 py-14">
          <h2 className="max-w-[700px] text-[40px] font-bold">Un projet d&apos;emballage ? Parlons-en dès aujourd&apos;hui.</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-white px-6 py-4 font-semibold text-green-ink hover:bg-navy hover:text-white">
              Demander un devis
            </Link>
            <a href="tel:+237691834286" className="rounded-full border-2 border-white px-6 py-3.5 font-semibold text-white hover:bg-white hover:text-green-ink">
              {contact.phones[1]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
