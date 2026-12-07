import type { Metadata } from "next";
import ProductsView, { META } from "@/views/Products";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.en,
  alternates: alternates("products", "en"),
};

export default function Page() {
  return <ProductsView lang="en" />;
}
