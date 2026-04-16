"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-foreground tracking-wide">
          Maison Lumière
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="#sobre" className="text-sm font-medium hover:text-gold transition-colors">
            A Experiência
          </Link>
          <Link href="#servicos" className="text-sm font-medium hover:text-gold transition-colors">
            Serviços
          </Link>
          <Link href="#galeria" className="text-sm font-medium hover:text-gold transition-colors">
            Galeria
          </Link>
          <a
            href="https://wa.me/1234567890" /* Placeholder */
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-gold text-white text-sm font-medium rounded hover:bg-gold-hover transition-colors"
          >
            Agendar Horário
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background shadow-lg md:hidden flex flex-col items-center space-y-6 py-8 border-t border-offwhite">
          <Link
            href="#sobre"
            className="text-lg font-medium hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            A Experiência
          </Link>
          <Link
            href="#servicos"
            className="text-lg font-medium hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Serviços
          </Link>
          <Link
            href="#galeria"
            className="text-lg font-medium hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Galeria
          </Link>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-gold text-white text-base font-medium rounded hover:bg-gold-hover transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Agendar Horário
          </a>
        </div>
      )}
    </header>
  );
}
