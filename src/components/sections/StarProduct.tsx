import React from "react";
import Image from "next/image";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { kitInclusions } from "@/data/kitInclusions";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { KitInclusionCard } from "@/components/ui/KitInclusionCard";

export const StarProduct: React.FC = () => {
  return (
    <Section
      id="kit"
      className="border-y border-white/3 bg-linear-to-b from-[#020c08] to-[#04160f]"
    >
      <SectionHeader
        subtitle="Producto Estrella"
        title="Kit Espiritual Completo"
        description="Nuestro Kit Espiritual reúne elementos cuidadosamente seleccionados para ayudarte a crear un momento de conexión, limpieza energética y manifestación de tus propósitos."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className=" relative flex justify-center">
          <div className="relative w-full max-w-[480px] aspect-4/5 rounded-3xl overflow-hidden border border-[#c5a85c]/25 shadow-2xl">
            <Image
              src="/kit_mockup.png"
              alt="Kit Espiritual Completo"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#020c08]/40 to-transparent" />

            <div className="absolute bottom-6 left-6 p-4 rounded-xl border border-[#c5a85c]/35 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#c5a85c]/20 border border-[#c5a85c]/50 flex items-center justify-center text-[#ebd18f]">
                ✦
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#ebd18f] font-bold">
                  Preparado artesanalmente
                </span>
                <span className="block text-xs text-[#8b9d97]">
                  Con intención y amor
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-8">
          <div className="w-full">
            <h3 className="serif-heading text-xl font-medium text-[#f4f0e6] mb-6 pb-2 border-b border-white/5">
              ¿Qué incluye el kit?
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mb-8">
              {kitInclusions.map((inclusion) => (
                <KitInclusionCard
                  key={inclusion.id}
                  icon={inclusion.icon}
                  title={inclusion.title}
                  description={inclusion.description}
                />
              ))}
            </div>

            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#ebd18f] mb-4">
                Beneficios energéticos
              </h4>

              <div className="flex flex-wrap gap-2.5 mb-4">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#f4f0e6] bg-[#005f4c]/20 border border-[#005f4c]/50 px-3 py-1.5 rounded-full">
                  ✦ Protección energética
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#f4f0e6] bg-[#005f4c]/20 border border-[#005f4c]/50 px-3 py-1.5 rounded-full">
                  ✦ Armonía emocional
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#f4f0e6] bg-[#005f4c]/20 border border-[#005f4c]/50 px-3 py-1.5 rounded-full">
                  ✦ Transformación interior
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#8b9d97] leading-relaxed">
                Cada elemento del kit ha sido seleccionado cuidadosamente y preparado con intenciones positivas. Incluye todo lo necesario para realizar tus rituales de limpieza, protección y atracción de buenas energías desde la comodidad de tu hogar.
              </p>
            </div>
          </div>

          <WhatsAppButton
            text="Reservar Kit por WhatsApp"
            message="Hola, me interesa el Kit Espiritual Completo"
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    </Section>
  );
};
