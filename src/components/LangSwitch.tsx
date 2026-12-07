"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { switchPath, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** Bouton globe : même page dans l'autre langue. */
export default function LangSwitch({ lang, variant = "header", onNavigate }: { lang: Lang; variant?: "header" | "menu"; onNavigate?: () => void }) {
  const pathname = usePathname();
  const l = ui[lang].langSwitch;
  const target = switchPath(pathname);
  const other = lang === "fr" ? "en" : "fr";

  if (variant === "menu") {
    return (
      <Link
        href={target}
        hrefLang={other}
        lang={other}
        onClick={onNavigate}
        className="flex items-center gap-2 text-[13px] font-semibold text-navy"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white">
          <Globe size={16} aria-hidden="true" />
        </span>
        {l.label}
      </Link>
    );
  }

  return (
    <Link
      href={target}
      hrefLang={other}
      aria-label={l.aria}
      title={l.label}
      className="group flex h-11 items-center gap-1.5 rounded-full border-2 border-line px-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy sm:px-3"
    >
      <Globe size={20} className="transition-transform duration-500 group-hover:rotate-180" aria-hidden="true" />
      <span className="hidden sm:inline">{l.short}</span>
    </Link>
  );
}
