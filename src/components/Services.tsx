"use client";

import { Sparkles, Scissors, Gem, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Loiros Sob Medida",
      description: "Seu tom ideal, desenhado exclusivamente para a sua pele. Balayage, luzes e mechas com a precisão que só a personalização real permite.",
      icon: <Sparkles className="w-8 h-8 text-gold" strokeWidth={1.5} />,
    },
    {
      title: "Corte Visagista",
      description: "Não é um corte. É uma leitura dos seus traços, do seu estilo de vida e do que você quer comunicar ao mundo.",
      icon: <Scissors className="w-8 h-8 text-gold" strokeWidth={1.5} />,
    },
    {
      title: "Rituais Capilares",
      description: "Protocolos de restauração profunda com ativos de alta performance. Cada sessão é um tratamento, nunca um procedimento genérico.",
      icon: <Gem className="w-8 h-8 text-gold" strokeWidth={1.5} />,
    },
    {
      title: "Dia da Noiva",
      description: "Sua única preocupação naquele dia será sorrir. Do ensaio à cerimônia, cuidamos de cada detalhe com exclusividade total.",
      icon: <Heart className="w-8 h-8 text-gold" strokeWidth={1.5} />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="servicos" className="w-full py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4"
        >
          Nossos Serviços
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-16 h-1 bg-gold mx-auto mb-16 origin-center"
        ></motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              variants={itemVariants}
              key={index}
              className="bg-offwhite p-10 flex flex-col items-center text-center rounded-sm transition-shadow hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] group"
            >
              <div className="mb-6 p-4 rounded-full bg-background group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-4 text-foreground">{service.title}</h3>
              <p className="font-inter text-foreground/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
