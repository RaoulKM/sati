"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, CircleCheck, Layers, MessageCircle, Printer, Ruler, Send, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { categoryIcons } from "./productIcons";
import { contact, type Product } from "@/data/site";
import { href, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const optionIcons = [Ruler, Layers, Printer];

/** Fiche détaillée d'un produit, dans une fenêtre (tiroir sur mobile). */
export default function ProductModal({
  lang,
  product,
  open,
  onClose,
  onPrev,
  onNext,
}: {
  lang: Lang;
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const m = ui[lang].modal;
  const options = m.options.map((label, i) => ({ label, icon: optionIcons[i] }));

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const CatIcon = product ? categoryIcons[product.category] : null;
  const whatsappText = product
    ? encodeURIComponent(`${m.whatsappMsg} ${product.title}.`)
    : "";

  return (
    <dialog
      ref={ref}
      aria-labelledby="produit-titre"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" && onPrev) onPrev();
        if (e.key === "ArrowRight" && onNext) onNext();
      }}
      className="sati-dialog sati-sheet m-auto max-h-[90dvh] w-[min(980px,calc(100vw-32px))] overflow-y-auto overscroll-contain rounded-[32px] bg-white p-0 text-navy backdrop:bg-navy/55 backdrop:backdrop-blur-sm"
    >
      {product && CatIcon && (
        <div className="grid md:grid-cols-[1fr_1.1fr]">
          {/* Visuel */}
          <div
            className="relative flex min-h-[240px] items-center justify-center bg-[#F7F8FB] p-6 sm:min-h-[320px] md:min-h-full"
            style={{ borderBottom: `6px solid ${product.color}` }}
          >
            <span className="absolute left-1/2 top-2.5 h-1.5 w-12 -translate-x-1/2 rounded-full bg-line sm:hidden" aria-hidden="true" />
            <Image
              key={product.slug}
              src={product.image}
              alt={product.title}
              width={600}
              height={600}
              sizes="(min-width: 768px) 460px, 100vw"
              className="h-[220px] w-auto max-w-full object-contain sm:h-[300px] md:h-[380px]"
            />
            {(onPrev || onNext) && (
              <div className="absolute bottom-4 left-4 flex gap-2">
                <button type="button" onClick={onPrev} disabled={!onPrev} aria-label={m.prev} className="modal-nav">
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" onClick={onNext} disabled={!onNext} aria-label={m.next} className="modal-nav">
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-5 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-muted">
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-white" style={{ background: product.color }}>
                  <CatIcon size={16} aria-hidden="true" />
                </span>
                {product.categoryLabel}
              </span>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                aria-label={m.closeAria}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-mist hover:bg-line"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <h2 id="produit-titre" className="text-[28px] font-bold sm:text-[34px]">
                {product.title}
              </h2>
              <p className="leading-relaxed text-ink">{product.description}</p>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-lg font-bold text-green-ink">{m.advantages}</h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.advantages.split(/,\s*/).map((a) => (
                  <li key={a} className="flex items-start gap-2 text-[15px] text-ink">
                    <CircleCheck size={18} className="mt-0.5 shrink-0 text-green-ink" aria-hidden="true" />
                    <span className="first-letter:uppercase">{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-lg font-bold text-blue-ink">{m.applications}</h3>
              <ul className="flex flex-wrap gap-2">
                {product.applications.split(/,\s*/).map((a) => (
                  <li key={a} className="rounded-full bg-mist px-3.5 py-1.5 text-sm font-medium text-navy first-letter:uppercase">
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-lg font-bold">{m.custom}</h3>
              <ul className="grid grid-cols-3 gap-2">
                {options.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex flex-col items-center gap-1.5 rounded-2xl border border-line p-3 text-center text-xs font-medium leading-snug text-ink">
                    <Icon size={22} className="text-magenta-ink" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-1 flex flex-col gap-2 sm:flex-row">
              <Link
                href={`${href(lang, "contact")}?produit=${product.slug}`}
                className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-green-ink px-5 py-3.5 font-semibold text-white hover:bg-navy hover:text-white"
              >
                <Send size={18} aria-hidden="true" /> {ui[lang].quote}
              </Link>
              <a
                href={`https://wa.me/${contact.whatsapp}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-navy px-5 py-3 font-semibold text-navy hover:bg-mist"
              >
                <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
