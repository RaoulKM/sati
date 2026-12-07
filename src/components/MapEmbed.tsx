"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { openCookieSettings, saveConsent, useConsent } from "@/lib/consent";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const MAP_SRC = "https://www.google.com/maps?q=Palais+Dika+Akwa+Douala&output=embed";
const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Palais+Dika+Akwa+Douala";

/** La carte Google Maps ne se charge qu'après accord (elle dépose des cookies). */
export default function MapEmbed({ lang }: { lang: Lang }) {
  const m = ui[lang].map;
  const consent = useConsent();
  const allowed = consent?.categories.externes === true;

  if (allowed) {
    return (
      <iframe
        title={m.title}
        src={MAP_SRC}
        className="h-[280px] w-full rounded-[24px] border-0 sm:h-[360px] sm:rounded-[28px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="flex h-[280px] w-full flex-col items-center justify-center gap-4 rounded-[24px] bg-mist bg-[radial-gradient(#d7dce8_1px,transparent_1px)] p-6 text-center [background-size:18px_18px] sm:h-[360px] sm:rounded-[28px]">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sati-red text-white shadow-lg">
        <MapPin size={28} aria-hidden="true" />
      </span>
      <p className="max-w-[460px] text-sm leading-relaxed text-ink">
        <strong className="text-navy">{m.place}</strong> {m.text}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => saveConsent({ externes: true })}
          className="cursor-pointer rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-green-ink"
        >
          {m.show}
        </button>
        <a
          href={MAP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-full border-2 border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-mist"
        >
          {m.open} <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
      <button type="button" onClick={openCookieSettings} className="cursor-pointer text-xs font-semibold text-muted underline">
        {ui[lang].cookies.settings}
      </button>
    </div>
  );
}
