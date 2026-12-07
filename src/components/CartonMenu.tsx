"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUp,
  BadgeCheck,
  Boxes,
  Building2,
  House,
  Mail,
  Package,
  PackageOpen,
  Phone,
  Recycle,
  Send,
  Umbrella,
  Wine,
} from "lucide-react";
import IsoBadge from "./IsoBadge";
import LangSwitch from "./LangSwitch";
import { contact } from "@/data/site";
import { href, type Lang, type RouteKey } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const links: { key: RouteKey; label: keyof (typeof ui)["fr"]["nav"]; icon: typeof House; tint: string }[] = [
  { key: "home", label: "home", icon: House, tint: "bg-sati-red text-white" },
  { key: "products", label: "products", icon: Boxes, tint: "bg-sati-yellow text-navy" },
  { key: "quality", label: "quality", icon: BadgeCheck, tint: "bg-green-ink text-white" },
  { key: "about", label: "about", icon: Building2, tint: "bg-blue-ink text-white" },
  { key: "contact", label: "contact", icon: Mail, tint: "bg-magenta-ink text-white" },
];

/** Bouton « carton » : l'icône de boîte fermée devient une boîte ouverte. */
export function CartonButton({ lang, open, onToggle }: { lang: Lang; open: boolean; onToggle: () => void }) {
  const u = ui[lang];
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="menu-carton"
      data-open={open}
      className="carton-btn flex h-11 cursor-pointer items-center gap-2 rounded-2xl border border-[#E2C9A4] bg-[#FBF3E7] pl-1.5 pr-3 text-sm font-semibold text-navy shadow-[0_2px_8px_rgba(150,100,50,.12)] transition-colors hover:bg-[#F6E7D0] lg:hidden"
    >
      <span className="carton-btn-icon relative flex h-8 w-8 items-center justify-center rounded-xl bg-[#C98F52] text-white">
        <Package size={19} strokeWidth={2.2} className="icon-closed" aria-hidden="true" />
        <PackageOpen size={19} strokeWidth={2.2} className="icon-open" aria-hidden="true" />
      </span>
      <span>{open ? u.close : u.menu}</span>
    </button>
  );
}

/** Menu mobile : un carton vu de dessus dont les deux rabats s'ouvrent pour révéler les liens. */
export default function CartonMenu({
  lang,
  open,
  onClose,
  isActive,
}: {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
}) {
  const u = ui[lang];
  const marks = lang === "en" ? ["PACKED IN DOUALA", "100% RECYCLABLE"] : ["EMBALLÉ À DOUALA", "100% RECYCLABLE"];

  return (
    <>
      <div
        aria-hidden="true"
        data-open={open}
        onClick={onClose}
        className="carton-backdrop absolute inset-x-0 top-full h-[100dvh] bg-navy/35 backdrop-blur-[2px] lg:hidden"
      />
      <div
        id="menu-carton"
        data-open={open}
        inert={!open}
        className="carton-panel absolute inset-x-3 top-full mt-3 sm:left-auto sm:right-8 sm:w-[420px] lg:hidden"
      >
        <div className="carton-box">
          <div className="carton-inner">
            <div className="flex items-center justify-between gap-3 px-1">
              <span className="flex items-center gap-2 font-display text-2xl font-bold text-navy">
                <PackageOpen size={24} className="text-[#A8703A]" aria-hidden="true" />
                {u.menu}
              </span>
              <span className="text-right font-display text-sm text-[#7A532B]">{u.slogan}</span>
            </div>

            <nav aria-label={u.mainNav} className="mt-3">
              <ul className="flex flex-col gap-2">
                {links.map(({ key, label, icon: Icon, tint }, i) => {
                  const to = href(lang, key);
                  const active = isActive(to);
                  return (
                    <li key={key} className="carton-item" style={{ "--i": i } as CSSProperties}>
                      <Link
                        href={to}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center gap-3 rounded-2xl bg-white py-2.5 pl-2.5 pr-4 text-base font-semibold shadow-[0_2px_0_rgba(122,83,43,.18)] transition hover:-translate-y-0.5 hover:text-navy ${
                          active ? "text-navy ring-2 ring-navy" : "text-ink"
                        }`}
                      >
                        <span className={`carton-label-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tint}`}>
                          <Icon size={19} aria-hidden="true" />
                        </span>
                        <span className="flex-1">{u.nav[label]}</span>
                        <ArrowRight
                          size={18}
                          aria-hidden="true"
                          className="text-muted transition group-hover:translate-x-1 group-hover:text-magenta-ink"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="carton-item mt-4 flex flex-col gap-2.5" style={{ "--i": links.length } as CSSProperties}>
              <Link
                href={href(lang, "contact")}
                onClick={onClose}
                className="flex items-center justify-center gap-2 rounded-full bg-green-ink py-3.5 font-semibold text-white hover:bg-navy hover:text-white"
              >
                <Send size={18} aria-hidden="true" /> {u.quote}
              </Link>
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/70 px-3 py-2">
                <Link href={href(lang, "quality")} onClick={onClose} className="flex items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold text-navy">
                  <IsoBadge size={32} />
                  ISO 9001
                </Link>
                <span className="flex">
                  <LangSwitch lang={lang} variant="menu" onNavigate={onClose} />
                </span>
                <a href="tel:+237691834286" className="flex items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold text-navy">
                  <Phone size={15} aria-hidden="true" />
                  {contact.phones[1]}
                </a>
              </div>
            </div>
          </div>

          {/* Les deux rabats du carton, scotchés au milieu, avec les pictogrammes d'emballage */}
          <div aria-hidden="true" className="carton-flap carton-flap-l">
            <div className="carton-face">
              <span className="carton-print flex">
                <ArrowUp size={30} strokeWidth={2.6} />
                <ArrowUp size={30} strokeWidth={2.6} />
              </span>
              <span className="carton-print text-[40px]">SATI</span>
              <span className="carton-print text-[11px] tracking-[.2em]">{marks[0]}</span>
            </div>
            <div className="carton-back" />
          </div>
          <div aria-hidden="true" className="carton-flap carton-flap-r">
            <div className="carton-face">
              <span className="carton-print flex gap-2.5">
                <Wine size={28} strokeWidth={2.2} />
                <Umbrella size={28} strokeWidth={2.2} />
              </span>
              <Recycle size={44} strokeWidth={2} className="carton-print" />
              <span className="carton-print text-[11px] tracking-[.2em]">{marks[1]}</span>
            </div>
            <div className="carton-back" />
          </div>
        </div>
      </div>
    </>
  );
}
