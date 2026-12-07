"use client";

import Link from "next/link";
import { openCookieSettings } from "@/lib/consent";
import { href, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const cls = "text-[#D5DBEA] hover:text-white";

export default function FooterLegal({ lang }: { lang: Lang }) {
  const f = ui[lang].footer;
  return (
    <nav aria-label={f.legalNav} className="flex flex-wrap gap-x-4 gap-y-1">
      <Link href={href(lang, "legal")} className={cls}>{f.legal}</Link>
      <Link href={href(lang, "privacy")} className={cls}>{f.privacy}</Link>
      <Link href={href(lang, "cookies")} className={cls}>{f.cookies}</Link>
      <button type="button" onClick={openCookieSettings} className={`cursor-pointer underline-offset-2 hover:underline ${cls}`}>
        {f.manageCookies}
      </button>
    </nav>
  );
}
