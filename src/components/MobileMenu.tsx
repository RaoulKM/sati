"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from "lucide-react";
import IsoBadge from "./IsoBadge";
import LangSwitch from "./LangSwitch";
import Logo from "./Logo";
import BrandStripe from "./BrandStripe";
import { contact } from "@/data/site";
import { href, type Lang, type RouteKey } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const links: { key: RouteKey; label: keyof (typeof ui)["fr"]["nav"]; dot: string }[] = [
  { key: "home", label: "home", dot: "bg-sati-red" },
  { key: "products", label: "products", dot: "bg-sati-yellow" },
  { key: "quality", label: "quality", dot: "bg-sati-green" },
  { key: "about", label: "about", dot: "bg-sati-blue" },
  { key: "contact", label: "contact", dot: "bg-sati-magenta" },
];

/** Bouton « hamburger » : trois barres de longueurs différentes qui se croisent en X. */
export function Burger({ lang, open, onClick, className = "" }: { lang: Lang; open: boolean; onClick: () => void; className?: string }) {
  const u = ui[lang];
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="menu-mobile"
      aria-label={open ? u.close : u.menu}
      data-open={open}
      className={`burger group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-line bg-white text-navy transition-colors hover:border-navy ${className}`}
    >
      <span aria-hidden="true" className="relative flex h-4 w-6 flex-col items-end justify-between">
        <span className="burger-bar burger-bar-1 w-6" />
        <span className="burger-bar burger-bar-2 w-3.5" />
        <span className="burger-bar burger-bar-3 w-5" />
      </span>
    </button>
  );
}

/** Menu plein écran pour mobile et tablette. */
export default function MobileMenu({
  lang,
  open,
  onClose,
  isActive,
}: {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  isActive: (to: string) => boolean;
}) {
  const u = ui[lang];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label={u.mainNav}
      data-open={open}
      inert={!open}
      className="mobile-menu fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white lg:hidden"
    >
      {/* filigrane du logo */}
      <Image
        src="/images/sati-logo.png"
        alt=""
        width={420}
        height={420}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-28 h-[420px] w-[420px] opacity-[0.06]"
      />

      <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-8 sm:py-3">
        <span onClick={onClose}>
          <Logo lang={lang} />
        </span>
        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} />
          <Burger lang={lang} open={open} onClick={onClose} />
        </div>
      </div>
      <BrandStripe />

      <div className="relative mx-auto flex w-full max-w-[640px] flex-1 flex-col gap-8 px-6 pb-8 pt-8 sm:px-8">
        <nav aria-label={u.mainNav}>
          <ul className="flex flex-col">
            {links.map(({ key, label, dot }, i) => {
              const to = href(lang, key);
              const active = isActive(to);
              return (
                <li key={key} className="menu-item border-b border-line" style={{ "--i": i } as CSSProperties}>
                  <Link
                    href={to}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className="w-6 font-display text-sm font-semibold text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`flex-1 font-display text-[32px] font-bold leading-none transition-colors sm:text-[38px] ${
                        active ? "text-navy" : "text-navy/70 group-hover:text-navy"
                      }`}
                    >
                      {u.nav[label]}
                    </span>
                    <span className={`h-2.5 w-2.5 rounded-full transition-transform ${dot} ${active ? "scale-100" : "scale-0 group-hover:scale-100"}`} />
                    <ArrowUpRight
                      size={24}
                      aria-hidden="true"
                      className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-magenta-ink"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="menu-item mt-auto flex flex-col gap-3" style={{ "--i": links.length } as CSSProperties}>
          <Link
            href={href(lang, "contact")}
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-full bg-green-ink py-4 text-base font-semibold text-white hover:bg-navy hover:text-white"
          >
            <Send size={18} aria-hidden="true" /> {u.quote}
          </Link>
          <div className="grid grid-cols-3 gap-2">
            <a href="tel:+237691834286" className="menu-chip">
              <Phone size={18} aria-hidden="true" />
              <span>{u.form.phone}</span>
            </a>
            <a href={`mailto:${contact.emails[0]}`} className="menu-chip">
              <Mail size={18} aria-hidden="true" />
              <span>{u.form.email}</span>
            </a>
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="menu-chip">
              <MessageCircle size={18} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <IsoBadge size={44} />
            <span className="text-[13px] leading-snug text-muted">
              {u.footer.certified}
              <br />
              <span className="font-display text-sm text-navy">{u.slogan}</span>
            </span>
          </div>
        </div>
      </div>
      <button ref={closeRef} type="button" onClick={onClose} className="sr-only">
        {u.close}
      </button>
    </div>
  );
}
