import type { Metadata } from "next";
import LegalNoticeView, { META } from "@/views/LegalNotice";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.fr,
  alternates: alternates("legal", "fr"),
};

export default function Page() {
  return <LegalNoticeView lang="fr" />;
}
