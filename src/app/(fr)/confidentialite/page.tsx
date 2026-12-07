import type { Metadata } from "next";
import PrivacyView, { META } from "@/views/Privacy";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.fr,
  alternates: alternates("privacy", "fr"),
};

export default function Page() {
  return <PrivacyView lang="fr" />;
}
