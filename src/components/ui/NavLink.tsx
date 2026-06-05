import React from "react";
import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
};

export const NavLink: React.FC<Props> = ({ href, children }) => {
  return (
    <Link
      href={href}
      className="text-md font-medium text-[#8b9d97] hover:text-[#f4f0e6] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#c5a85c] hover:after:w-full after:transition-all"
    >
      {children}
    </Link>
  );
};
