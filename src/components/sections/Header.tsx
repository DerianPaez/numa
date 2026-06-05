import React from "react";
import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { NavLink } from "@/components/ui/NavLink";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#1043494d] border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="#home" className="text-2xl font-bold text-[#f4f0e6] group-hover:text-brand-accent-green transition-colors uppercase">
          Numa
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink href="#home">Inicio</NavLink>
          <NavLink href="#kit">Kit Espiritual</NavLink>
          <NavLink href="#products">Productos</NavLink>
          <NavLink href="#benefits">Beneficios</NavLink>
          <NavLink href="#testimonials">Testimonios</NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <WhatsAppButton
            text="WhatsApp"
            message="Hola, me gustaría reservar un Kit Espiritual Completo"
          />
        </div>
      </div>
    </header>
  );
};
