import { Phone } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/1234567890" /* Placeholder Link */
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 p-4 bg-gold text-white rounded-full shadow-[0_4px_14px_0_rgba(212,175,55,0.4)] hover:bg-gold-hover hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(212,175,55,0.5)] transition-all duration-300 flex items-center justify-center group"
      aria-label="Contate-nos pelo WhatsApp"
    >
      <Phone size={28} className="animate-pulse group-hover:animate-none" />
    </a>
  );
}
