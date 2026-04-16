"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center">
      {/* Background Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero_blonde_1776302144476.jpg"
          alt="Mulher loira deslumbrante no salão"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mt-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight mb-6"
        >
          Seu loiro, nossa <span className="text-gold italic pr-2">assinatura.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="font-inter text-foreground/80 text-lg md:text-xl md:leading-relaxed max-w-2xl mb-10"
        >
          Coloração de alto nível, visagismo sob medida e atendimento por hora marcada — para quem não abre mão do excepcional.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 flex items-center justify-center py-4 bg-gold hover:bg-gold-hover text-white text-lg font-medium rounded-sm transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
        >
          Reservar Meu Horário Exclusivo
        </motion.a>
      </div>
    </section>
  );
}
