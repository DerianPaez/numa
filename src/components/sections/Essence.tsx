import React from "react";
import Image from "next/image";
import { essences, collageImages } from "@/data/essences";
import { Section } from "@/components/ui/Section";
import { EssenceCard } from "@/components/ui/EssenceCard";

export const Essence: React.FC = () => {
  return (
    <Section containerClassName="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="flex flex-col items-start gap-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a85c] block mb-2">
            Nuestra Esencia
          </span>
          <h2 className="serif-heading text-4xl sm:text-5xl font-light text-[#f4f0e6] mb-4">
            Una experiencia espiritual auténtica
          </h2>
          <p className="text-[#8b9d97] text-sm sm:text-base leading-relaxed">
            Creemos que el bienestar espiritual debe ser accesible, moderno y con fines reales. Cada producto que creamos está diseñado para ayudarte a conectar con tu energía interior y transformar tu espacio en un santuario de paz.
          </p>
        </div>

        <div className="flex flex-col gap-6 w-full">
          {essences.map((essence) => (
            <EssenceCard
              key={essence.id}
              icon={essence.icon}
              title={essence.title}
              description={essence.description}
            />
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="grid grid-cols-2 gap-4">
          {collageImages.map((img) => (
            <div
              key={img.alt}
              className={`relative aspect-4/5 rounded-3xl overflow-hidden border border-[#c5a85c]/10 shadow-lg group ${img.isStaggered ? "mt-8" : ""
                }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-[#020c08]/10 group-hover:bg-transparent transition-all" />
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full border border-[#ebd18f]/40 flex items-center gap-2 shadow-2xl">
          <span className="text-xs font-bold text-[#ebd18f] uppercase tracking-wider">
            ✦ Hecho con amor
          </span>
        </div>
      </div>
    </Section>
  );
};
