import type { Metadata } from "next";
import PrivacyView, { META } from "@/views/Privacy";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.en,
  alternates: alternates("privacy", "en"),
};

export default function Page() {
  return <PrivacyView lang="en" />;
}
