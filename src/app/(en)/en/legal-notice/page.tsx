import type { Metadata } from "next";
import LegalNoticeView, { META } from "@/views/LegalNotice";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.en,
  alternates: alternates("legal", "en"),
};

export default function Page() {
  return <LegalNoticeView lang="en" />;
}
