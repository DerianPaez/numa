import React from "react";
import Image from "next/image";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Product } from "@/data/products";

type Props = {
  product: Product | null;
  onClose: () => void;
};

export const ProductModal: React.FC<Props> = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-black/85 backdrop-blur-md transition-all duration-300">
      <div className="relative w-full max-w-xl border border-[#c5a85c]/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col bg-linear-to-br from-[#020c08] to-[#04160f] animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[#ebd18f] hover:bg-[#c5a85c] hover:text-[#020c08] transition-all"
        >
          ✕
        </button>

        <div className="relative w-full aspect-video">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 576px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#020c08] via-transparent to-transparent opacity-80" />

          <div className="absolute bottom-4 left-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#ebd18f] px-2 py-0.5 bg-[#020c08]/85 rounded border border-white/5">
              {product.category}
            </span>
            <h3 className="serif-heading text-2xl font-bold text-[#f4f0e6] mt-2">
              {product.name}
            </h3>
          </div>
        </div>

        <div className="p-6 md:p-8 flex flex-col gap-5">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <div>
              <span className="text-[10px] text-[#8b9d97] uppercase tracking-wider block">
                Precio de Intención
              </span>
              <span className="text-xl font-bold text-[#ebd18f]">
                {product.price}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#8b9d97] uppercase tracking-wider block">
                Intención Clave
              </span>
              <span className="text-xs font-semibold text-[#ebd18f] uppercase tracking-wider px-2 py-1 rounded bg-[#005f4c]/30 border border-[#005f4c]/50 mt-1 inline-block">
                {product.intent}
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#ebd18f] mb-2">
              Descripción del Ritual
            </h4>
            <p className="text-xs sm:text-sm text-[#8b9d97] leading-relaxed">
              {product.description}
            </p>
          </div>

          <WhatsAppButton
            text="Reservar por WhatsApp"
            message={`Hola, quiero reservar el producto consagrado: ${product.name}`}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};
