import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/araak-data";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${COMPANY.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-[var(--whatsapp)] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    >
      <MessageCircle className="w-7 h-7" fill="currentColor" />
    </a>
  );
}