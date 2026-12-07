import type { Metadata } from "next";
import RootShell from "@/components/RootShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://sati-sarl-demo.vercel.app"),
  title: {
    default: "SATI SARL · Corrugated cardboard packaging in Douala",
    template: "%s · SATI SARL",
  },
  description:
    "Société Africaine de Transformation Industrielle: design and manufacture of corrugated cardboard packaging in Douala, Cameroon. ISO 9001:2015 certified.",
  openGraph: { locale: "en_GB", siteName: "SATI SARL" },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
