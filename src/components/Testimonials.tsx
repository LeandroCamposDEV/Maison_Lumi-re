"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Camila T.",
      text: "Fui em três salões antes de chegar na Maison Lumière. Pela primeira vez, saí com o loiro exatamente como eu imaginava. Não volto mais pra nenhum outro lugar.",
      highlight: "o loiro exatamente como eu imaginava",
    },
    {
      name: "Marina S.",
      text: "O atendimento é outro nível. Você sente que está num espaço feito pra você. E o resultado? Meu cabelo nunca esteve tão saudável depois de uma descoloração.",
      highlight: "nunca esteve tão saudável",
    },
    {
      name: "Renata M.",
      text: "Fiz o meu Dia da Noiva lá e foi tudo impecável. Zero estresse, zero atraso, e eu me senti a mulher mais bonita do mundo. Minhas madrinhas já agendaram também.",
      highlight: "me senti a mulher mais bonita do mundo",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  return (
    <section id="depoimentos" className="w-full py-24 bg-offwhite">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
            Quem Viveu, Recomenda
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              variants={itemVariants}
              key={index}
              className="bg-background p-8 md:p-10 rounded-sm border border-foreground/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <p className="font-inter text-foreground/80 text-sm leading-relaxed italic mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>
              <div className="flex items-center space-x-3 pt-4 border-t border-foreground/5">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <span className="font-playfair text-gold font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <span className="font-inter text-foreground font-medium text-sm">
                  {testimonial.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
