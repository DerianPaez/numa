import Link from "next/link";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";

type Props = {
  text: string;
  message: string;
  className?: string;
  iconSize?: string;
};

export const WhatsAppButton: React.FC<Props> = ({
  text,
  message,
  className,
  iconSize
}) => {
  const whatsappUrl = `https://wa.me/5215512345678?text=${encodeURIComponent(message)}`;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-premium flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-wider uppercase ${className}`}
    >
      <FaWhatsapp className={`w-4 h-4 shrink-0 ${iconSize}`} />
      <span>{text}</span>
    </Link>
  );
};
