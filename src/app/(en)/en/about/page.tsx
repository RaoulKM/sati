import type { Metadata } from "next";
import AboutView, { META } from "@/views/About";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  ...META.en,
  alternates: alternates("about", "en"),
};

export default function Page() {
  return <AboutView lang="en" />;
}
