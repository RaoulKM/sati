import { MessageCircle } from "lucide-react";
import { contact } from "@/data/site";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export default function WhatsAppButton({ lang }: { lang: Lang }) {
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui[lang].whatsapp}
      className="fixed bottom-4 right-4 z-30 flex h-14 w-14 sm:bottom-6 sm:right-6 sm:h-[60px] sm:w-[60px] items-center justify-center rounded-full bg-green-ink text-white shadow-[0_10px_26px_rgba(30,46,85,.25)] hover:bg-navy hover:text-white"
    >
      <MessageCircle size={28} aria-hidden="true" />
    </a>
  );
}
