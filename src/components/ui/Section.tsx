import React from "react";

type Props = {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
};

export const Section: React.FC<Props> = ({
  id,
  className = "",
  containerClassName = "",
  children
}) => {
  return (
    <section
      id={id}
      className={`w-full py-24 px-6 md:px-25 ${className}`}
    >
      <div className={`max-w-7xl mx-auto ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
};
