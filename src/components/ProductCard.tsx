import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/site";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href="/produits"
      className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-white transition hover:-translate-y-1 hover:shadow-lg"
      style={{ borderTop: `6px solid ${product.color}` }}
    >
      <div className="relative h-[200px] bg-white">
        <Image src={product.image} alt={product.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain p-3.5" />
      </div>
      <div className="flex flex-col gap-1 px-5 pb-6 pt-4">
        <h3 className="text-[21px] font-bold text-navy">{product.title.split(" · ")[0]}</h3>
        <span className="text-sm text-muted">{product.short}</span>
      </div>
    </Link>
  );
}
