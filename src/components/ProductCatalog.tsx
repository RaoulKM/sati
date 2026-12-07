"use client";

import Image from "next/image";
import Link from "next/link";
import { Expand, Send } from "lucide-react";
import { useEffect, useState } from "react";
import ProductModal from "./ProductModal";
import { categoryIcons } from "./productIcons";
import { categories, localize, products as allProducts, type ProductCategory } from "@/data/site";
import { href, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export default function ProductCatalog({ lang }: { lang: Lang }) {
  const c = ui[lang].catalog;
  const products = allProducts.map((p) => localize(p, lang));
  const [filter, setFilter] = useState<ProductCategory | "all">("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const items = filter === "all" ? products : products.filter((p) => p.category === filter);

  const index = items.findIndex((p) => p.slug === selected);
  const product = products.find((p) => p.slug === selected) ?? null;

  const show = (slug: string) => {
    setSelected(slug);
    setOpen(true);
    history.replaceState(null, "", `#${slug}`);
  };
  const close = () => {
    setOpen(false);
    history.replaceState(null, "", location.pathname + location.search);
  };

  // Ouvre directement la fiche quand on arrive depuis l'accueil (/produits#slug).
  useEffect(() => {
    const sync = () => {
      const slug = decodeURIComponent(location.hash.slice(1));
      if (allProducts.some((p) => p.slug === slug)) {
        setSelected(slug);
        setOpen(true);
      }
    };
    const t = setTimeout(sync, 0);
    window.addEventListener("hashchange", sync);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  return (
    <>
      <section className="mx-auto max-w-[1240px] px-5 pb-4 pt-10 sm:px-8 sm:pb-6 sm:pt-12">
        <div
          role="tablist"
          aria-label={c.filterAria}
          className="no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-2.5 sm:px-0"
        >
          {categories.map((cat) => {
            const on = filter === cat.id;
            const Icon = categoryIcons[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(cat.id)}
                className={`flex shrink-0 cursor-pointer snap-start items-center gap-2 whitespace-nowrap rounded-full border-2 px-4 py-2 text-sm font-semibold sm:px-5 sm:py-2.5 sm:text-[15px] ${
                  on ? "border-navy bg-navy text-white" : "border-[#D7DCE8] bg-white text-navy hover:border-navy"
                }`}
              >
                <Icon size={17} aria-hidden="true" />
                {lang === "en" ? cat.en : cat.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-5 px-5 pb-14 pt-4 sm:grid-cols-2 sm:gap-6 sm:px-8 sm:pt-6 md:pb-[88px] lg:grid-cols-3">
        {items.map((p) => {
          const Icon = categoryIcons[p.category];
          return (
            <article
              key={p.slug}
              id={p.slug}
              className="group flex scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(30,46,85,.12)]"
            >
              <button
                type="button"
                onClick={() => show(p.slug)}
                aria-label={`${c.openAria} ${p.title}`}
                className="relative h-[190px] cursor-zoom-in bg-[#F7F8FB] sm:h-[230px]"
                style={{ borderBottom: `6px solid ${p.color}` }}
              >
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy opacity-90 shadow transition group-hover:opacity-100">
                  <Expand size={16} aria-hidden="true" />
                </span>
              </button>
              <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                <span className="kicker flex items-center gap-1.5 text-xs text-muted">
                  <Icon size={14} aria-hidden="true" />
                  {p.categoryLabel}
                </span>
                <h2 className="text-2xl font-bold sm:text-[28px]">{p.title}</h2>
                <p className="text-[15px] leading-relaxed text-ink">{p.description}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => show(p.slug)}
                    className="flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-navy px-4 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
                  >
                    {c.open}
                  </button>
                  <Link
                    href={`${href(lang, "contact")}?produit=${p.slug}`}
                    className="flex items-center gap-1.5 rounded-full bg-green-ink px-4 py-3 text-sm font-semibold text-white hover:bg-navy hover:text-white"
                  >
                    <Send size={15} aria-hidden="true" /> {c.quote}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <ProductModal
        lang={lang}
        product={product}
        open={open}
        onClose={close}
        onPrev={index > 0 ? () => show(items[index - 1].slug) : undefined}
        onNext={index >= 0 && index < items.length - 1 ? () => show(items[index + 1].slug) : undefined}
      />
    </>
  );
}
