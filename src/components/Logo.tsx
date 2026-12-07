import Image from "next/image";
import Link from "next/link";
import { href, type Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export default function Logo({ lang }: { lang: Lang }) {
  return (
    <Link href={href(lang, "home")} aria-label={ui[lang].homeAria} className="flex shrink-0 items-center gap-2 sm:gap-3">
      <span className="flex h-11 w-11 items-center sm:h-14 sm:w-14 justify-center rounded-full bg-navy">
        <Image src="/images/sati-logo.png" alt="" width={48} height={48} priority className="h-9 w-9 sm:h-12 sm:w-12" />
      </span>
      <span className="flex rounded-[10px] bg-navy px-2 py-1.5 sm:px-2.5">
        <Image src="/images/sati-wordmark.png" alt="S.a.t.i Sarl" width={145} height={30} className="h-6 w-auto sm:h-[30px]" priority />
      </span>
    </Link>
  );
}
