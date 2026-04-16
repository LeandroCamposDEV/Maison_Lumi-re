"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="sobre" className="w-full py-24 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Image / Visual Column */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none"
        >
          <Image
            src="/images/about_salon_1776302161298.png"
            alt="Interior elegante do salão Maison Lumière"
            fill
            className="object-cover rounded-sm shadow-md"
          />
          {/* Decorative element for luxury feel */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-gold hidden md:block"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-gold hidden md:block"></div>
        </motion.div>

        {/* Text / Content Column */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-semibold mb-4">
            A Experiência Lumière
          </span>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
            Onde cada detalhe foi <br className="hidden lg:block"/> pensado para você.
          </h2>
          <p className="font-inter text-foreground/80 text-lg leading-relaxed max-w-xl mb-8">
            Na Maison Lumière, acreditamos que a verdadeira beleza nasce da personalização. Aqui, não existe fórmula pronta — existe escuta, técnica de ponta e um compromisso inegociável com a excelência. Cada fio carrega a nossa assinatura.
          </p>
          
          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-center lg:items-start">
              <span className="font-playfair text-3xl font-bold text-gold">10+</span>
              <span className="text-sm font-inter text-foreground/70 tracking-wide uppercase mt-1">Anos de Especialização</span>
            </div>
            <div className="w-px h-12 bg-foreground/10"></div>
            <div className="flex flex-col items-center lg:items-start">
              <span className="font-playfair text-3xl font-bold text-gold">5k+</span>
              <span className="text-sm font-inter text-foreground/70 tracking-wide uppercase mt-1">Clientes Satisfeitas</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
