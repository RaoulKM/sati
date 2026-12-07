import Image from "next/image";

export default function IsoBadge({ size = 64, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/images/badge-iso-9001.svg"
      alt="Badge ISO 9001:2015, certifié SGS"
      width={size}
      height={size}
      className={className}
    />
  );
}
