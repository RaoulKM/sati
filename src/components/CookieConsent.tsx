"use client";

import Link from "next/link";
import { Cookie, MapPinned, ShieldCheck, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { onOpenCookieSettings, saveConsent, useConsent } from "@/lib/consent";
import { href, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** Bandeau de consentement + fenêtre « Gérer mes cookies ». */
export default function CookieConsent({ lang }: { lang: Lang }) {
  const c = ui[lang].cookies;
  const consent = useConsent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [externes, setExternes] = useState(false);

  const openSettings = () => {
    setExternes(consent?.categories.externes ?? false);
    dialogRef.current?.showModal();
  };

  useEffect(() => onOpenCookieSettings(() => {
    setExternes(consent?.categories.externes ?? false);
    dialogRef.current?.showModal();
  }), [consent]);

  const choose = (value: boolean) => {
    saveConsent({ externes: value });
    dialogRef.current?.close();
  };

  return (
    <>
      {consent === null && (
        <section
          aria-label={c.region}
          className="cookie-banner fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[920px] rounded-3xl border border-line bg-white p-5 shadow-[0_20px_50px_rgba(30,46,85,.25)] sm:inset-x-6 sm:bottom-6 sm:p-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FBF3E7] text-[#A8703A] md:flex">
              <Cookie size={30} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="flex flex-1 flex-col gap-1.5">
              <strong className="flex items-center gap-2 font-display text-xl text-navy">
                <Cookie size={22} className="text-[#A8703A] md:hidden" aria-hidden="true" />
                {c.title}
              </strong>
              <p className="text-sm leading-relaxed text-ink">
                {c.text}{" "}
                <Link href={href(lang, "cookies")} className="font-semibold text-magenta-ink underline-offset-2 hover:underline">
                  {c.more}
                </Link>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:flex-wrap">
              <button type="button" onClick={() => choose(false)} className="btn-cookie border-2 border-navy bg-white text-navy hover:bg-mist">
                {c.refuse}
              </button>
              <button type="button" onClick={() => choose(true)} className="btn-cookie border-2 border-navy bg-navy text-white hover:bg-[#2a3d6e]">
                {c.accept}
              </button>
              <button type="button" onClick={openSettings} className="btn-cookie col-span-2 text-navy underline-offset-2 hover:underline sm:col-span-1">
                {c.customize}
              </button>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-title"
        className="sati-dialog m-auto w-[min(560px,calc(100vw-24px))] rounded-[28px] bg-white p-0 text-navy backdrop:bg-navy/50 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      >
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="cookie-title" className="text-[28px] font-bold">
              {c.settings}
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={c.closeAria}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-mist hover:bg-line"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="flex gap-4 rounded-2xl bg-mist p-4">
            <ShieldCheck size={24} className="mt-0.5 shrink-0 text-green-ink" aria-hidden="true" />
            <div className="flex flex-1 flex-col gap-1">
              <div className="flex items-center justify-between gap-3">
                <strong>{c.necessary}</strong>
                <span className="text-xs font-semibold text-green-ink">{c.alwaysOn}</span>
              </div>
              <p className="text-sm leading-relaxed text-ink">
                {c.necessaryText}
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-line p-4">
            <MapPinned size={24} className="mt-0.5 shrink-0 text-blue-ink" aria-hidden="true" />
            <div className="flex flex-1 flex-col gap-1">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="cookie-externes" className="font-semibold">
                  {c.external}
                </label>
                <button
                  id="cookie-externes"
                  type="button"
                  role="switch"
                  aria-checked={externes}
                  onClick={() => setExternes(!externes)}
                  className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${externes ? "bg-green-ink" : "bg-[#C9CFDD]"}`}
                >
                  <span
                    className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${externes ? "translate-x-5" : ""}`}
                  />
                </button>
              </div>
              <p className="text-sm leading-relaxed text-ink">
                {c.externalText}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row-reverse">
            <button type="button" onClick={() => choose(externes)} className="btn-cookie flex-1 bg-green-ink text-white hover:bg-navy">
              {c.save}
            </button>
            <button type="button" onClick={() => choose(false)} className="btn-cookie flex-1 border-2 border-navy bg-white text-navy hover:bg-mist">
              {c.refuse}
            </button>
          </div>
          <Link href={href(lang, "cookies")} onClick={() => dialogRef.current?.close()} className="text-center text-sm font-semibold text-magenta-ink">
            {c.policy}
          </Link>
        </div>
      </dialog>
    </>
  );
}
