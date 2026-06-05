import React from "react";
import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { productLinks, infoLinks } from "@/data/footerLinks";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020c08] border-t border-white/5 pt-16 px-6 md:px-14">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 flex flex-col gap-6 items-start">
            <div className="flex items-center gap-3">
              <span className="serif-heading text-lg font-bold tracking-widest text-[#f4f0e6] uppercase">
                Numa
              </span>
            </div>

            <p className="text-xs sm:text-sm lg:text-base text-[#8b9d97] max-w-md leading-relaxed">
              Bienestar espiritual moderno. Transformamos tu espacio con kits de intención y productos artesanales preparados con amor.
            </p>

            <WhatsAppButton
              text="Contactar por WhatsApp"
              message="Hola, me gustaría contactar con ustedes"
              className="flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#005f4c] text-[#ebd18f] hover:bg-[#005f4c] hover:text-white text-xs font-semibold tracking-wider transition-all"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="serif-heading text-xs font-bold uppercase tracking-wider text-[#ebd18f]">
              Productos
            </h4>
            <ul className="flex flex-col gap-2.5 text-base text-[#8b9d97]">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-[#ebd18f] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="serif-heading text-xs font-bold uppercase tracking-wider text-[#ebd18f]">
              Información
            </h4>
            <ul className="flex flex-col gap-2.5 text-base text-[#8b9d97]">
              {infoLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-[#ebd18f] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="py-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#8b9d97] uppercase">
          <span>
            &copy; {new Date().getFullYear()} Numa. Todos los derechos
            reservados.
          </span>
          <div className="flex gap-2.5 items-center">
            <span className="text-[12px]">Hecho con ♥ y buena vibra</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
