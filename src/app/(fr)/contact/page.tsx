import type { Metadata } from "next";
import ContactView, { META } from "@/views/Contact";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.fr,
  alternates: alternates("contact", "fr"),
};

export default function Page({ searchParams }: PageProps<"/contact">) {
  return <ContactView lang="fr" searchParams={searchParams} />;
}
