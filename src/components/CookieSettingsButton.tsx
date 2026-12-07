"use client";

import { Settings2 } from "lucide-react";
import { openCookieSettings } from "@/lib/consent";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export default function CookieSettingsButton({ lang }: { lang: Lang }) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="flex cursor-pointer items-center gap-2 self-start rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-green-ink"
    >
      <Settings2 size={18} aria-hidden="true" /> {ui[lang].footer.manageCookies}
    </button>
  );
}
