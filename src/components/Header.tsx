"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import BrandStripe from "./BrandStripe";
import IsoBadge from "./IsoBadge";
import Logo from "./Logo";
import { contact, navLinks } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-navy text-[13px] text-[#D5DBEA]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-8 py-2">
          <span>
            {contact.address} · {contact.postal.replace(", Cameroun", "")}
          </span>
          <span className="flex flex-wrap gap-5">
            <a href="tel:+237233420370" className="text-[#D5DBEA] hover:text-white">{contact.phones[0]}</a>
            <a href="tel:+237691834286" className="text-[#D5DBEA] hover:text-white">{contact.phones[1]}</a>
            <a href={`mailto:${contact.emails[0]}`} className="text-[#D5DBEA] hover:text-white">{contact.emails[0]}</a>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-40 bg-white shadow-[0_2px_14px_rgba(30,46,85,.08)]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-8 py-3">
          <Logo />
          <button
            type="button"
            className="rounded-full border-2 border-navy px-4 py-2 font-semibold md:hidden"
            aria-expanded={open}
            aria-controls="menu-principal"
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
          <nav
            id="menu-principal"
            aria-label="Navigation principale"
            className={`${open ? "flex" : "hidden"} w-full flex-col gap-2 md:flex md:w-auto md:flex-row md:items-center md:gap-8`}
          >
            {navLinks.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`border-b-[3px] py-2.5 text-[15px] font-semibold ${
                    active ? "border-sati-green text-navy" : "border-transparent text-ink hover:text-magenta-ink"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Link href="/qualite" aria-label="Certifié ISO 9001:2015">
              <IsoBadge size={52} />
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-green-ink px-5 py-3 text-[15px] font-semibold text-white hover:bg-navy hover:text-white"
            >
              Demander un devis
            </Link>
          </div>
        </div>
        <BrandStripe />
      </header>
    </>
  );
}
