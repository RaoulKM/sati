import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/site";
import { href, type Lang } from "@/i18n/config";

export default function ProductCard({ product, lang }: { product: Product; lang: Lang }) {
  return (
    <Link
      href={`${href(lang, "products")}#${product.slug}`}
      className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-white transition hover:-translate-y-1 hover:shadow-lg"
      style={{ borderTop: `6px solid ${product.color}` }}
    >
      <div className="relative h-[130px] bg-white sm:h-[200px]">
        <Image src={product.image} alt={product.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain p-2.5 sm:p-3.5" />
      </div>
      <div className="flex flex-col gap-1 px-3.5 pb-4 pt-3 sm:px-5 sm:pb-6 sm:pt-4">
        <h3 className="text-base leading-tight font-bold text-navy sm:text-[21px]">{product.title.split(" · ")[0]}</h3>
        <span className="text-xs text-muted sm:text-sm">{product.short}</span>
      </div>
    </Link>
  );
}
