import React from "react";

type Props = {
  subtitle: string;
  title: string;
  description: string;
  className?: string;
};

export const SectionHeader: React.FC<Props> = ({
  subtitle,
  title,
  description,
  className = ""
}) => {
  return (
    <div className={`grid gap-2 text-center max-w-2xl mx-auto mb-16 ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a85c]">
        {subtitle}
      </span>
      <h2 className="serif-heading text-4xl sm:text-5xl font-light text-[#f4f0e6] mb-2">
        {title}
      </h2>
      <p className="text-[#8b9d97] text-sm sm:text-base">
        {description}
      </p>
    </div>
  );
};
