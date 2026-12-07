import type { Metadata } from "next";
import ContactView, { META } from "@/views/Contact";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.en,
  alternates: alternates("contact", "en"),
};

export default function Page({ searchParams }: PageProps<"/en/contact">) {
  return <ContactView lang="en" searchParams={searchParams} />;
}
