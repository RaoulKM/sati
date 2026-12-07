import { contact } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à SATI sur WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-green-ink text-white shadow-[0_10px_26px_rgba(30,46,85,.25)] hover:bg-navy hover:text-white"
    >
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.3A8.5 8.5 0 1 1 21 11.5z" />
      </svg>
    </a>
  );
}
