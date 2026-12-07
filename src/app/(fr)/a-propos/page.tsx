import type { Metadata } from "next";
import AboutView, { META } from "@/views/About";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.fr,
  alternates: alternates("about", "fr"),
};

export default function Page() {
  return <AboutView lang="fr" />;
}
