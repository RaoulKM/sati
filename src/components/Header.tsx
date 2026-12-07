"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandStripe from "./BrandStripe";
import CartonMenu, { CartonButton } from "./CartonMenu";
import IsoBadge from "./IsoBadge";
import Logo from "./Logo";
import LangSwitch from "./LangSwitch";
import { addressOf, contact } from "@/data/site";
import { href, type Lang, type RouteKey } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const navKeys: RouteKey[] = ["home", "products", "quality", "about"];

export default function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const u = ui[lang];
  const addr = addressOf(lang);
  const [open, setOpen] = useState(false);

  // Échap ferme le carton ; on bloque le défilement de la page tant qu'il est ouvert.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (to: string) => (to === "/" || to === "/en" ? pathname === to : pathname.startsWith(to));

  return (
    <>
      <div className="hidden bg-navy text-[13px] text-[#D5DBEA] md:block">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-8 py-2">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} aria-hidden="true" />
            {addr.address} · {addr.postal.replace(/, Camero(u)?n$/, "")}
          </span>
          <span className="flex flex-wrap gap-5">
            <a href="tel:+237233420370" className="flex items-center gap-1.5 text-[#D5DBEA] hover:text-white"><Phone size={14} aria-hidden="true" />{contact.phones[0]}</a>
            <a href="tel:+237691834286" className="flex items-center gap-1.5 text-[#D5DBEA] hover:text-white"><Phone size={14} aria-hidden="true" />{contact.phones[1]}</a>
            <a href={`mailto:${contact.emails[0]}`} className="flex items-center gap-1.5 text-[#D5DBEA] hover:text-white"><Mail size={14} aria-hidden="true" />{contact.emails[0]}</a>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-40 bg-white/95 shadow-[0_2px_14px_rgba(30,46,85,.08)] backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="relative mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-2.5 sm:px-8 sm:py-3">
          <Logo lang={lang} />
          <nav aria-label={u.mainNav} className="hidden items-center gap-7 lg:flex">
            {navKeys.map((key) => {
              const to = href(lang, key);
              const active = isActive(to);
              return (
                <Link
                  key={key}
                  href={to}
                  aria-current={active ? "page" : undefined}
                  className={`border-b-[3px] py-2.5 text-[15px] font-semibold ${
                    active ? "border-sati-green text-navy" : "border-transparent text-ink hover:text-magenta-ink"
                  }`}
                >
                  {u.nav[key as keyof typeof u.nav]}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href={href(lang, "quality")} aria-label={u.isoAria} className="hidden xl:block">
              <IsoBadge size={52} />
            </Link>
            <LangSwitch lang={lang} />
            <Link
              href={href(lang, "contact")}
              className="hidden items-center gap-2 rounded-full bg-green-ink px-5 py-3 text-[15px] font-semibold text-white hover:bg-navy hover:text-white md:flex"
            >
              <Send size={17} aria-hidden="true" /> {u.quote}
            </Link>
            <CartonButton lang={lang} open={open} onToggle={() => setOpen(!open)} />
          </div>
          <CartonMenu lang={lang} open={open} onClose={() => setOpen(false)} isActive={isActive} />
        </div>
        <BrandStripe />
      </header>
    </>
  );
}
