"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Lightbox } from "@/components/lightbox";
import { SectionHeader } from "@/components/section-header";

const images = [
  {
    src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
    alt: "Bright modern hotel room interior",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    alt: "Elegant hotel exterior at dusk",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    alt: "Deluxe room with crisp white linens",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    alt: "Cozy standard room with warm lighting",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80",
    alt: "Spacious family suite with twin beds",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
    alt: "Clean bedroom with soft natural light",
    aspect: "aspect-[4/3]",
  },
];

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <Section className="bg-background">
      <Container>
        <SectionHeader
          title="Gallery"
          description="A glimpse of the spaces that make Ellora feel like home."
        />

        <div className="mt-14 columns-1 gap-6 space-y-6 sm:columns-2 lg:mt-16 lg:columns-3">
          {images.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              className={`group relative block w-full cursor-pointer overflow-hidden rounded-card ${image.aspect} break-inside-avoid`}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open ${image.alt}`}
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </Container>

      <Lightbox
        images={images}
        selectedIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    </Section>
  );
}
