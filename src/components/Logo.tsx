import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="SATI SARL, accueil" className="flex items-center gap-3">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy">
        <Image src="/images/sati-logo.png" alt="" width={48} height={48} priority />
      </span>
      <span className="flex rounded-[10px] bg-navy px-2.5 py-1.5">
        <Image src="/images/sati-wordmark.png" alt="S.a.t.i Sarl" width={145} height={30} className="h-[30px] w-auto" priority />
      </span>
    </Link>
  );
}
