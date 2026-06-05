import React from "react";
import { IconType } from "react-icons";

type Props = {
  icon: IconType;
  text: string;
  className?: string;
};

export const TrustBadgeCard: React.FC<Props> = ({
  icon,
  text,
  className = ""
}) => {
  const Icon = icon;

  return (
    <div
      className={`flex flex-col items-center text-center gap-3 p-5 rounded-2xl bg-[#04160f]/40 border border-white/3 backdrop-blur-sm transition-all hover:border-[#c5a85c]/25 hover:bg-[#04160f]/60 hover:-translate-y-0.5 duration-300 ${className}`}
    >
      <div className="w-9 h-9 rounded-full bg-[#ebd18f]/10 border border-[#ebd18f]/25 flex items-center justify-center text-[#ebd18f] shrink-0">
        <Icon className="w-4.5 h-4.5" />
      </div>
      <span className="text-xs text-[#c3cfcb] font-light leading-relaxed max-w-[150px] sm:max-w-none">
        {text}
      </span>
    </div>
  );
};
