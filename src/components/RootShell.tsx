import type { ReactNode } from "react";
import { Baloo_2, Poppins } from "next/font/google";
import "@/app/globals.css";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import CookieConsent from "./CookieConsent";
import type { Lang } from "@/i18n/config";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Structure commune aux deux langues (html, en-tête, pied de page, cookies). */
export default function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${baloo.variable} ${poppins.variable} antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header lang={lang} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} />
        <WhatsAppButton lang={lang} />
        <CookieConsent lang={lang} />
      </body>
    </html>
  );
}
