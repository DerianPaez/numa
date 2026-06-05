import React from "react";
import { IconType } from "react-icons";

type Props = {
  icon: IconType;
  title: string;
  description: string;
};

export const BenefitCard: React.FC<Props> = ({ icon, title, description }) => {
  const Icon = icon;

  return (
    <div className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col gap-5 border border-[#c5a85c]/10">
      <div className="w-12 h-12 rounded-xl bg-[#c5a85c]/10 border border-[#c5a85c]/30 flex items-center justify-center text-[#ebd18f]">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h3 className="serif-heading text-lg font-medium text-[#f4f0e6] mb-2">
          {title}
        </h3>
        <p className="text-xs text-[#8b9d97] leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
