import React from "react";

type Props = {
  rating: number;
  text: string;
  name: string;
  location: string;
  product: string;
};

export const TestimonialCard: React.FC<Props> = ({
  rating,
  text,
  name,
  location,
  product
}) => {
  return (
    <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between gap-6 shadow-md border border-[#c5a85c]/10 hover:border-[#c5a85c]/30 transition-all duration-300">
      <div>
        <div className="flex gap-1.5 text-[#ebd18f] mb-4">
          {[...Array(rating)].map((_, i) => (
            <span key={i} className="text-lg">★</span>
          ))}
        </div>
        <p className="text-sm sm:text-base italic text-[#f4f0e6] leading-relaxed">
          &ldquo;{text}&rdquo;
        </p>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <div>
          <h4 className="text-sm font-bold text-[#ebd18f]">{name}</h4>
          <span className="text-[10px] text-[#8b9d97] uppercase tracking-wider">{location}</span>
        </div>
        <span className="text-[9px] font-bold uppercase tracking-wider text-[#ebd18f] bg-[#005f4c]/20 border border-[#005f4c]/50 px-2.5 py-1 rounded">
          {product}
        </span>
      </div>
    </div>
  );
};
