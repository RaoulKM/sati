import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import FooterLegal from "./FooterLegal";
import BrandStripe from "./BrandStripe";
import IsoBadge from "./IsoBadge";
import { addressOf, contact, localize, products } from "@/data/site";
import { href, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export default function Footer({ lang }: { lang: Lang }) {
  const u = ui[lang];
  const addr = addressOf(lang);
  return (
    <footer className="bg-navy text-sm text-[#D5DBEA]">
      <BrandStripe />
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-6 gap-y-8 px-5 pb-9 pt-12 sm:px-8 sm:pt-14 lg:grid-cols-4">
        <div className="col-span-2 flex flex-col gap-3.5 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <Image src="/images/sati-logo.png" alt="" width={52} height={52} />
            <Image src="/images/sati-wordmark.png" alt="S.a.t.i Sarl" width={145} height={30} className="h-[30px] w-auto" />
          </div>
          <p className="leading-relaxed">
            {u.footer.about}
          </p>
          <p className="font-display text-xl text-white">
            {u.sloganLead} <span className="text-sati-magenta">{u.sloganRest}</span>
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-white">{u.footer.products}</span>
          {products.slice(0, 6).map((raw) => localize(raw, lang)).map((p) => (
            <Link key={p.slug} href={`${href(lang, "products")}#${p.slug}`} className="text-[#D5DBEA] hover:text-white">
              {p.title.split(" · ")[0]}
            </Link>
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-2 break-words">
          <span className="font-semibold text-white">{u.footer.contact}</span>
          <span className="flex gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
            {addr.address}
            <br />
            {addr.postal}
            </span>
          </span>
          <span className="flex gap-2">
            <Phone size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
            {contact.phones.slice(0, 2).join(" · ")}
            <br />
            {contact.phones.slice(2).join(" · ")}
            </span>
          </span>
          <a href={`mailto:${contact.emails[0]}`} className="flex items-center gap-2 text-[#D5DBEA] hover:text-white">
            <Mail size={16} className="shrink-0" aria-hidden="true" />
            {contact.emails[0]}
          </a>
        </div>
        <div className="col-span-2 flex flex-wrap items-center gap-3 sm:flex-col sm:items-start lg:col-span-1">
          <IsoBadge size={84} className="h-16 w-16 sm:h-[84px] sm:w-[84px]" />
          <span>{u.footer.certified}</span>
          <span className="flex gap-4">
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="text-white hover:text-sati-blue">
              Facebook
            </a>
            <Link href={href(lang, "contact")} className="text-white hover:text-sati-blue">
              {u.footer.write}
            </Link>
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-2.5 border-t border-navy-line px-5 pb-24 pt-4 sm:px-8 sm:pb-7 text-[13px]">
        <span>© 2026 SATI SARL · {u.footer.rights}</span>
        <FooterLegal lang={lang} />
      </div>
    </footer>
  );
}
