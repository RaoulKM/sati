import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  CircleCheck,
  ClipboardList,
  Cog,
  Download,
  ExternalLink,
  Globe,
  Mail,
  RefreshCw,
  SearchCheck,
} from "lucide-react";
import IsoBadge from "@/components/IsoBadge";
import PageHero from "@/components/PageHero";
import { commitments, iso } from "@/data/site";

export const metadata: Metadata = {
  title: "Qualité ISO 9001:2015",
  description: "SATI SARL est certifiée ISO 9001:2015 par SGS : notre démarche qualité et nos engagements.",
};

const steps = [
  { n: "01", t: "Planifier", d: "Objectifs qualité et revue de direction annuelle.", cls: "bg-sati-red text-white", icon: ClipboardList },
  { n: "02", t: "Réaliser", d: "Procédures de fabrication et formation des équipes.", cls: "bg-sati-yellow text-navy", icon: Cog },
  { n: "03", t: "Vérifier", d: "Contrôles à chaque lot et audits internes.", cls: "bg-green-ink text-white", icon: SearchCheck },
  { n: "04", t: "Améliorer", d: "Actions correctives et écoute des clients.", cls: "bg-blue-ink text-white", icon: RefreshCw },
];

const certificate = [
  { label: "NORME", value: iso.norme, color: "border-l-sati-red" },
  { label: "ORGANISME", value: iso.organisme, color: "border-l-sati-green" },
  { label: "N° DE CERTIFICAT", value: iso.numero, color: "border-l-sati-blue" },
  { label: "VALIDITÉ", value: iso.validite, color: "border-l-sati-magenta" },
];

export default function QualitePage() {
  return (
    <>
      <PageHero
        crumb="Accueil / Qualité"
        title={
          <>
            Une qualité <span className="text-sati-green">certifiée</span>{" "}
            <span className="text-sati-yellow">ISO 9001:2015</span>
          </>
        }
        intro="Certifiée par SGS, SATI SARL garantit des emballages conformes aux standards internationaux, de la sélection du papier kraft à la livraison."
        aside={
          <div className="flex flex-[0_1_360px] justify-center">
            <IsoBadge size={300} className="h-[200px] w-[200px] sm:h-[260px] sm:w-[260px] lg:h-[300px] lg:w-[300px] drop-shadow-[0_20px_40px_rgba(0,0,0,.35)]" />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          {/* Déposer le certificat dans public/certificat-iso-9001.pdf */}
          <a href="/certificat-iso-9001.pdf" className="flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-navy hover:bg-sati-yellow">
            <Download size={18} aria-hidden="true" /> Télécharger le certificat (PDF)
          </a>
          <Link href="/contact" className="flex items-center gap-2 rounded-full border-2 border-white px-5 py-3 font-semibold text-white hover:bg-white hover:text-navy">
            <Mail size={18} aria-hidden="true" />
            Nous contacter
          </Link>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1240px] px-5 sm:px-8 py-12 md:py-[72px]">
        <div className="flex flex-col gap-5 rounded-[28px] border border-line p-5 sm:p-9">
          <h2 className="flex items-center gap-3 text-[28px] font-bold md:text-[34px]">
            <BadgeCheck size={32} className="text-green-ink" aria-hidden="true" />
            Notre certificat
          </h2>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certificate.map((c) => (
              <div key={c.label} className={`rounded-[18px] border-l-[6px] bg-mist p-4 ${c.color}`}>
                <dt className="text-xs font-semibold text-muted">{c.label}</dt>
                <dd className="mt-1.5 font-display text-xl sm:text-2xl">{c.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[15px] leading-relaxed text-ink">
            <strong>Périmètre :</strong> {iso.perimetre}
          </p>
          <div className="flex flex-col gap-3 border-t border-line pt-5">
            <h3 className="text-xl font-bold">Comprendre la certification</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {iso.sources.map((src) => (
                <a
                  key={src.href}
                  href={src.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-[18px] border border-line bg-white p-4 transition hover:border-navy hover:shadow-[0_10px_24px_rgba(30,46,85,.1)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-blue-ink">
                    <Globe size={22} aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <strong className="text-navy">{src.label}</strong>
                    <span className="text-sm text-muted">{src.by}</span>
                  </span>
                  <ExternalLink size={18} className="shrink-0 text-muted transition group-hover:text-magenta-ink" aria-hidden="true" />
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-muted">
              Sites officiels en anglais. La norme a été révisée en septembre 2026 (ISO 9001:2026) ; les certificats
              ISO 9001:2015 restent valables pendant la période de transition.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-5 sm:px-8 py-14 md:py-20">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4">
            <span className="kicker text-green-ink">Nos engagements qualité</span>
            <h2 className="text-[32px] md:text-[42px] font-bold">Nous nous engageons à :</h2>
            <ul className="flex flex-col gap-3">
              {commitments.map((c) => (
                <li key={c.text} className="flex items-start gap-4 rounded-[18px] border border-line bg-white px-5 py-4">
                  <CircleCheck size={20} className="mt-0.5 shrink-0" style={{ color: c.color === "#FCDB5E" ? "#B38F00" : c.color }} aria-hidden="true" />
                  <span className="leading-normal">{c.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <Image
            src="/images/equipe.jpg"
            alt="Contrôle qualité des emballages"
            width={1100}
            height={614}
            className="h-[280px] sm:h-[420px] lg:h-[520px] min-w-0 max-w-full flex-[1_1_440px] rounded-[28px] object-cover"
          />
        </div>
      </section>

      <section className="mx-auto flex max-w-[1240px] flex-col gap-7 px-5 sm:px-8 py-14 md:py-20">
        <h2 className="text-center text-[32px] md:text-[42px] font-bold">Amélioration continue</h2>
        <ol className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className={`flex flex-col gap-2 rounded-3xl p-4 sm:p-6 ${s.cls}`}>
              <span className="flex items-center justify-between">
                <span className="font-display text-3xl leading-none md:text-[40px]">{s.n}</span>
                <s.icon size={26} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <strong className="text-lg sm:text-xl">{s.t}</strong>
              <span className="text-sm leading-normal">{s.d}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
