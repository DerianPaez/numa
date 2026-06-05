import React from "react";
import { BenefitCard } from "@/components/ui/BenefitCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { benefits } from "@/data/benefits";

export const Benefits: React.FC = () => {
  return (
    <Section
      id="benefits"
      className="border-y border-white/3 bg-linear-to-b from-[#04160f] to-[#020c08]"
    >
      <SectionHeader
        subtitle="Efecto Armónico"
        title="Beneficios Espirituales"
        description="Descubre cómo nuestros rituales y productos pueden transformar diferentes aspectos de tu vida."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit) => (
          <BenefitCard
            key={benefit.id}
            icon={benefit.icon}
            title={benefit.title}
            description={benefit.description}
          />
        ))}
      </div>
    </Section>
  );
};
