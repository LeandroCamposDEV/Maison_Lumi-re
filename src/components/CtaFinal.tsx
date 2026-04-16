"use client";

import { motion } from "framer-motion";

export default function CtaFinal() {
  return (
    <section className="w-full py-24 md:py-32 bg-[#1A1A1A] relative overflow-hidden">
      {/* Subtle gold accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-gold/40"></div>

      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-6 block"
        >
          Agenda Limitada
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto"
        >
          Sua transformação começa com <span className="text-gold italic">um clique.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-inter text-white/60 text-lg max-w-xl mx-auto mb-10"
        >
          Atendemos por hora marcada e com vagas limitadas por semana. Garanta o seu horário antes que a agenda feche.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-10 py-4 bg-gold hover:bg-gold-hover text-white text-lg font-medium rounded-sm transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(212,175,55,0.3)]"
        >
          Quero Agendar Agora
        </motion.a>
      </div>
    </section>
  );
}
