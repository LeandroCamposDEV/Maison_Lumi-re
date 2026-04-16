import { MapPin, Clock, Phone } from "lucide-react";
import Link from "next/link";

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function Footer() {
  return (
    <footer className="w-full bg-[#1A1A1A] text-white py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        
        {/* Brand */}
        <div className="flex flex-col space-y-6">
          <Link href="/" className="font-playfair text-3xl font-bold tracking-wider">
            Maison Lumière
          </Link>
          <p className="font-inter text-white/60 text-sm leading-loose max-w-xs">
            Referência em coloração de alto padrão e atendimento personalizado. A agenda é limitada porque a excelência exige tempo.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="p-2 border border-white/20 rounded-full hover:bg-gold hover:border-gold transition-colors duration-300">
              <InstagramIcon size={20} />
            </a>
            <a href="#" className="p-2 border border-white/20 rounded-full hover:bg-gold hover:border-gold transition-colors duration-300">
              <FacebookIcon size={20} />
            </a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col space-y-6 md:pl-10">
          <h4 className="font-playfair text-xl text-gold font-medium mb-2">Contato & Local</h4>
          
          <div className="flex items-start space-x-4 text-white/80 group text-sm">
            <MapPin className="text-gold shrink-0 mt-1" size={20} />
            <span className="leading-relaxed group-hover:text-gold transition-colors">
              Av. Paris, 1204 - Jardins<br />
              São Paulo, SP - Edifício Elegance
            </span>
          </div>

          <div className="flex items-center space-x-4 text-white/80 group text-sm">
            <Phone className="text-gold shrink-0" size={20} />
            <span className="group-hover:text-gold transition-colors">(11) 99999-9999</span>
          </div>
        </div>

        {/* Opening Hours */}
        <div className="flex flex-col space-y-6">
          <h4 className="font-playfair text-xl text-gold font-medium mb-2">Horário de Atendimento</h4>
          
          <div className="flex items-start space-x-4 text-white/80 text-sm">
            <Clock className="text-gold shrink-0 mt-1" size={20} />
            <div className="flex flex-col space-y-2">
              <div className="flex justify-between w-48">
                <span>Terça a Sábado</span>
                <span className="font-medium text-white">09h – 20h</span>
              </div>
              <div className="flex justify-between w-48 text-white/50">
                <span>Domingo e Segunda</span>
                <span>Fechado</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/40">
        <p>&copy; {new Date().getFullYear()} Maison Lumière. Todos os direitos reservados.</p>
        <p className="mt-4 md:mt-0">Design & Desenvolvimento por Leandro Campos</p>
      </div>
    </footer>
  );
}
