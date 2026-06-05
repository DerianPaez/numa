import React from "react";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-16 pb-28 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/varias_velas.png"
          alt="Alma Sagrada Fondo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter blur-[3px] brightness-[0.22] scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#020c08]/80 via-transparent to-[#020c08]" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#020c08]/40 to-[#020c08]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-8 mt-8">
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#ebd18f] px-4 py-1.5 rounded-full border border-[#ebd18f]/20 bg-[#020c08]/75 backdrop-blur-md">
          ✦ Armonía, Intención & Bienestar ✦
        </span>

        <h1 className="text-4xl sm:text-6xl lg:text-8xl font-light leading-[1.2] text-[#f4f0e6] max-w-3xl">
          Transforma tu <br />
          <span className="cursive-accent font-normal text-6xl sm:text-8xl lg:text-9xl">
            energía
          </span>
          <br />
          desde casa
        </h1>

        <p className="text-sm sm:text-lg leading-relaxed text-[#c3cfcb] max-w-xl mx-auto font-light">
          Velas ritualizadas, jabones energéticos y kits espirituales diseñados para ayudarte a atraer amor, protección, prosperidad y bienestar a tu vida.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto pt-4">
          <WhatsAppButton
            text="Reservar por WhatsApp"
            message="Hola, me gustaría reservar un Kit Espiritual"
            className="w-full sm:w-auto"
          />
          <Link
            href="#products"
            className="btn-gold-outline w-full sm:w-auto flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold"
          >
            <span>Descubrir mi ritual</span>
            <span className="text-sm">↓</span>
          </Link>
        </div>

        <div className="mt-8 px-5 py-3 rounded-2xl border border-[#c5a85c]/10 bg-[#020c08]/50 backdrop-blur-md flex items-center gap-3 max-w-md animate-fade-in">
          <div className="w-6 h-6 rounded-full bg-[#c5a85c]/20 border border-[#c5a85c]/40 flex items-center justify-center text-[#ebd18f] text-[10px] shrink-0">
            ✦
          </div>
          <span className="text-[12px] font-medium text-[#ebd18f]/90 tracking-wide text-left">
            Envíos a todo Ecuador, entrega rápida y segura
          </span>
        </div>
      </div>
    </section>
  );
};
