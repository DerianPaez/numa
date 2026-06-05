import Image from "next/image";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { trustBadges } from "@/data/trustBadges";
import { TrustBadgeCard } from "@/components/ui/TrustBadgeCard";

export const FinalCTA = () => {
  return (
    <section className="relative py-24 px-6 overflow-hidden flex flex-col items-center justify-center border-t border-white/5 bg-[#020c08]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/pack_velas_peq_2.png"
          alt="Armonía total"
          fill
          sizes="100vw"
          className="object-cover blur-[2px] opacity-40"
        />
        <div className="absolute inset-0 bg-[#020c08]/92" />
        <div className="absolute inset-0 bg-linear-to-t from-[#020c08] via-transparent to-[#020c08]/80" />
      </div>

      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center gap-6 mb-16">
        <div className="w-1.5 h-1.5 rounded-full bg-[#c5a85c] mb-2" />

        <h2 className="serif-heading text-4xl sm:text-5xl lg:text-6xl font-light text-[#f4f0e6] leading-tight">
          Tu energía merece <br />
          <span className="cursive-accent font-normal text-5xl sm:text-7xl lg:text-8xl py-1 my-1">
            intención, equilibrio
          </span>
          <br />
          y bienestar
        </h2>

        <p className="text-[#8b9d97] text-sm sm:text-base max-w-xl leading-relaxed">
          Descubre nuestras velas ritualizadas, kits espirituales y productos energéticos. Realizamos envíos a todo el país.
        </p>

        <WhatsAppButton
          text="Reservar por WhatsApp"
          message="Hola, me gustaría agendar un ritual personalizado y conocer los productos"
          className="mt-4"
        />

        <span className="text-[10px] tracking-wider text-[#c5a85c] uppercase font-semibold">
          Respuesta rápida • Asesoría personalizada • Envíos seguros
        </span>
      </div>

      <div className="relative z-10 w-full max-w-5xl mt-4 pt-12 border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 sm:gap-6 justify-center">
          {trustBadges.map((badge, index) => (
            <TrustBadgeCard
              key={index}
              icon={badge.icon}
              text={badge.text}
              className={index === 4 ? "col-span-2 md:col-span-1" : ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
};


