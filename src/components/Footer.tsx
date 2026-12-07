import Image from "next/image";
import Link from "next/link";
import BrandStripe from "./BrandStripe";
import IsoBadge from "./IsoBadge";
import { contact, products } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-sm text-[#D5DBEA]">
      <BrandStripe />
      <div className="mx-auto grid max-w-[1240px] gap-8 px-8 pb-9 pt-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center gap-2.5">
            <Image src="/images/sati-logo.png" alt="" width={52} height={52} />
            <Image src="/images/sati-wordmark.png" alt="S.a.t.i Sarl" width={145} height={30} className="h-[30px] w-auto" />
          </div>
          <p className="leading-relaxed">
            Société Africaine de Transformation Industrielle. Spécialiste de l&apos;emballage en carton ondulé.
          </p>
          <p className="font-display text-xl text-white">
            Ensemble, <span className="text-sati-magenta">emballons vos succès.</span>
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-white">Produits</span>
          {products.slice(0, 6).map((p) => (
            <Link key={p.slug} href="/produits" className="text-[#D5DBEA] hover:text-white">
              {p.title.split(" · ")[0]}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-white">Contact</span>
          <span>
            {contact.address}
            <br />
            {contact.postal}
          </span>
          <span>
            {contact.phones.slice(0, 2).join(" · ")}
            <br />
            {contact.phones.slice(2).join(" · ")}
          </span>
          <a href={`mailto:${contact.emails[0]}`} className="text-[#D5DBEA] hover:text-white">
            {contact.emails[0]}
          </a>
        </div>
        <div className="flex flex-col gap-3">
          <IsoBadge size={84} />
          <span>Certifié ISO 9001:2015 par SGS</span>
          <span className="flex gap-4">
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="text-white hover:text-sati-blue">
              Facebook
            </a>
            <Link href="/contact" className="text-white hover:text-sati-blue">
              Nous écrire
            </Link>
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-2.5 border-t border-navy-line px-8 pb-7 pt-4 text-[13px]">
        <span>© 2026 SATI SARL · Tous droits réservés</span>
        <span>Mentions légales · Confidentialité</span>
      </div>
    </footer>
  );
}
