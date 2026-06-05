import React from "react";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";

type Props = {
  name: string;
  image: string;
  description: string;
  price: string;
  category: string;
  onSelect: () => void;
  onConsult: (e: React.MouseEvent) => void;
};

export const ProductCard: React.FC<Props> = ({
  name,
  image,
  description,
  price,
  category,
  onSelect,
  onConsult
}) => {
  return (
    <div
      onClick={onSelect}
      className="group relative cursor-pointer rounded-3xl overflow-hidden glass-panel border border-[#c5a85c]/10 bg-white/1 flex flex-col h-full shadow-lg transition-all duration-300 hover:border-[#c5a85c]/35 hover:-translate-y-1 hover:shadow-[#005f4c]/10 hover:shadow-2xl"
    >
      <div className="relative w-full aspect-square overflow-hidden bg-emerald-950/20">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-103"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#020c08]/80 to-transparent" />

        <span className="absolute top-4 left-4 px-3 py-1 rounded bg-[#020c08]/75 backdrop-blur-md text-[9px] font-bold uppercase tracking-widest text-[#ebd18f] border border-white/5">
          {category}
        </span>
      </div>

      <div className="p-6 flex flex-col grow gap-3">
        <h3 className="serif-heading text-lg font-medium text-[#f4f0e6] group-hover:text-[#ebd18f] transition-colors duration-300">
          {name}
        </h3>
        <p className="text-xs text-[#8b9d97] leading-relaxed line-clamp-2">
          {description}
        </p>

        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-[#ebd18f] font-semibold text-sm">{price}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onConsult(e);
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#ebd18f]/20 hover:border-[#ebd18f] text-[10px] font-bold uppercase tracking-wider text-[#ebd18f] transition-all hover:bg-[#ebd18f] hover:text-[#020c08]"
          >
            <FaWhatsapp className="w-3.5 h-3.5 shrink-0" />
            <span>Consultar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
