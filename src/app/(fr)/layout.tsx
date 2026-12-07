import type { Metadata } from "next";
import RootShell from "@/components/RootShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://sati-sarl-demo.vercel.app"),
  title: {
    default: "SATI SARL · Emballages en carton ondulé à Douala",
    template: "%s · SATI SARL",
  },
  description:
    "Société Africaine de Transformation Industrielle : conception et fabrication d'emballages en carton ondulé à Douala, Cameroun. Certifiée ISO 9001:2015.",
  openGraph: { locale: "fr_FR", siteName: "SATI SARL" },
};

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
