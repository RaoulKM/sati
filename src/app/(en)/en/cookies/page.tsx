import type { Metadata } from "next";
import CookiesView, { META } from "@/views/Cookies";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.en,
  alternates: alternates("cookies", "en"),
};

export default function Page() {
  return <CookiesView lang="en" />;
}
