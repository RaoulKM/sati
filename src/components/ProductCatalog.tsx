"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categories, products, type ProductCategory } from "@/data/site";

export default function ProductCatalog() {
  const [filter, setFilter] = useState<ProductCategory | "all">("all");
  const items = filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <section className="mx-auto max-w-[1240px] px-8 pb-6 pt-12">
        <div role="tablist" aria-label="Filtrer les produits" className="flex flex-wrap justify-center gap-2.5">
          {categories.map((c) => {
            const on = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(c.id)}
                className={`cursor-pointer rounded-full border-2 px-5 py-2.5 text-[15px] font-semibold ${
                  on ? "border-navy bg-navy text-white" : "border-[#D7DCE8] bg-white text-navy hover:border-navy"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-6 px-8 pb-[88px] pt-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <article key={p.slug} id={p.slug} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white">
            <div className="relative h-[230px] bg-[#F7F8FB]" style={{ borderBottom: `6px solid ${p.color}` }}>
              <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-contain p-4" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <span className="kicker text-xs text-muted">{p.categoryLabel}</span>
              <h2 className="text-[28px] font-bold">{p.title}</h2>
              <p className="text-[15px] leading-relaxed text-ink">{p.description}</p>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-[14px] bg-mist p-3">
                  <span className="text-xs font-semibold text-green-ink">AVANTAGES</span>
                  <p className="mt-1 text-[13px] leading-normal text-ink">{p.advantages}</p>
                </div>
                <div className="rounded-[14px] bg-mist p-3">
                  <span className="text-xs font-semibold text-blue-ink">APPLICATIONS</span>
                  <p className="mt-1 text-[13px] leading-normal text-ink">{p.applications}</p>
                </div>
              </div>
              <Link
                href={`/contact?produit=${p.slug}`}
                className="mt-auto self-start rounded-full bg-green-ink px-5 py-3 text-sm font-semibold text-white hover:bg-navy hover:text-white"
              >
                Demander un devis
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
