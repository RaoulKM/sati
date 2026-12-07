import type { Metadata } from "next";
import QualityView, { META } from "@/views/Quality";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.fr,
  alternates: alternates("quality", "fr"),
};

export default function Page() {
  return <QualityView lang="fr" />;
}
