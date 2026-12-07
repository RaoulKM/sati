import type { Metadata } from "next";
import HomeView from "@/views/Home";
import { alternates } from "@/i18n/config";

export const metadata: Metadata = {
  alternates: alternates("home", "fr"),
};

export default function Page() {
  return <HomeView lang="fr" />;
}
