import React from "react";
import { IconType } from "react-icons";

type Props = {
  icon: IconType;
  title: string;
  description: string;
};

export const KitInclusionCard: React.FC<Props> = ({
  icon,
  title,
  description
}) => {
  const Icon = icon;

  return (
    <div className="flex gap-4 p-4 rounded-2xl border border-white/5 bg-white/0.5">
      <div className="w-10 h-10 rounded-xl bg-[#005f4c]/20 border border-[#005f4c]/40 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-[#ebd18f]" />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-[#f4f0e6]">{title}</h4>
        <p className="text-xs text-[#8b9d97] mt-0.5">{description}</p>
      </div>
    </div>
  );
};
