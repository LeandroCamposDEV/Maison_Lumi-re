"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    {
      src: "/images/gallery_loiro_perola_1776302174621.png",
      alt: "Loiro perolado perfeito",
    },
    {
      src: "/images/gallery_morena_iluminada_1776302188874.png",
      alt: "Morena iluminada",
    },
    {
      src: "/images/gallery_noiva_1776302205205.png",
      alt: "Penteado para noiva",
    },
    {
      src: "/images/gallery_camadas_1776302224014.png",
      alt: "Corte em camadas longo",
    },
    {
      src: "/images/gallery_loiro_ondas_1776302240991.png",
      alt: "Loiro dourado ondas",
    },
    {
      src: "/images/gallery_ruivo_1776302257767.png",
      alt: "Ruivo vibrante",
    },
  ];

  return (
    <section id="galeria" className="w-full py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">Resultados Reais</h2>
            <div className="w-16 h-1 bg-gold"></div>
          </div>
          <p className="font-inter text-foreground/70 mt-6 md:mt-0 max-w-sm text-sm">
            Cada imagem é uma cliente real. Cada tom, uma criação exclusiva da nossa equipe.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              key={index} 
              className="relative aspect-square overflow-hidden group rounded-sm"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 ease-in-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
