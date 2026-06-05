import React from "react";
import { IconType } from "react-icons";

type Props = {
  icon: IconType;
  title: string;
  description: string;
};

export const EssenceCard: React.FC<Props> = ({ icon, title, description }) => {
  const Icon = icon;

  return (
    <div className="flex items-start gap-4">
      <div className="w-6 h-6 rounded-full bg-[#005f4c]/20 flex items-center justify-center shrink-0 border border-[#005f4c]/50 mt-1">
        <Icon className="w-3.5 h-3.5 text-[#ebd18f]" />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-[#f4f0e6]">{title}</h4>
        <p className="text-sm text-[#8b9d97] mt-1">{description}</p>
      </div>
    </div>
  );
};
