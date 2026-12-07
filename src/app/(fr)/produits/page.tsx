import type { Metadata } from "next";
import ProductsView, { META } from "@/views/Products";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.fr,
  alternates: alternates("products", "fr"),
};

export default function Page() {
  return <ProductsView lang="fr" />;
}
