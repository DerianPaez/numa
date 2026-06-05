import React from "react";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonials } from "@/data/testimonials";

export const Testimonials: React.FC = () => {
  return (
    <Section
      id="testimonials"
      className="border-y border-white/3 bg-linear-to-b from-[#020c08] to-[#04160f]"
    >
      <SectionHeader
        subtitle="Testimonios"
        title="Lo que dicen nuestros clientes"
        description="Historias de transformación y bienestar de personas que han confiado en nuestros productos espirituales."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            rating={testimonial.rating}
            text={testimonial.text}
            name={testimonial.name}
            location={testimonial.location}
            product={testimonial.product}
          />
        ))}
      </div>
    </Section>
  );
};
